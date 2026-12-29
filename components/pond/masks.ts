// The words the 3D draws, pictured on the main thread with the page's own fonts (a worker can't see them).
import type { Group, Name, Words } from "./protocol";

/** Lines of text as a white mask, their capitals centred. */
function mask(lines: string[], px: number, font: string, leading: number) {
  const g = new OffscreenCanvas(1, 1).getContext("2d")!;
  g.font = font;
  const w = Math.ceil(Math.max(...lines.map((l) => g.measureText(l).width))) + 12, h = Math.ceil(px * (0.4 + leading * lines.length));
  const c = new OffscreenCanvas(w, h), d = c.getContext("2d")!;
  d.font = font;
  d.textAlign = "center";
  d.fillStyle = "white";
  lines.forEach((l, i) => d.fillText(l, w / 2, h / 2 + px * (0.34 + (i - (lines.length - 1) / 2) * leading)));
  return c.transferToImageBitmap();
}

const within = <T>(ms: number, job: Promise<T>) => Promise.race([job, new Promise<void>((r) => setTimeout(r, ms))]);

/** The family behind a font token, without next/font's local fallback: where that is missing, load() fails before the real font is in. */
export function family(token: string) {
  const probe = document.createElement("span");
  probe.style.fontFamily = `var(${token})`;
  document.querySelector(".pond")!.append(probe);
  const name = getComputedStyle(probe).fontFamily.split(",")[0];
  probe.remove();
  return name;
}
export const loadFont = (font: string) => within(3000, document.fonts.load(font).catch(() => {})); // a late or missing font falls back to Georgia

export async function drawWords(dates: string[], stack: Group[], mobile: boolean): Promise<Words> {
  const heading = family("--font-instrument"), body = family("--font-lora");
  await Promise.all([loadFont(`400 72px ${heading}`), loadFont(`600 72px ${body}`)]);
  // One word per task, so drawing them never holds up the page.
  const next = async (...word: Parameters<typeof mask>) => {
    await new Promise((r) => setTimeout(r));
    return mask(...word);
  };
  const words: Words = { dates: [], stack: [] };
  for (const d of dates) words.dates.push(await next(mobile ? d.split(" ") : [d], 300, `400 300px ${heading}`, 0.8));
  for (const g of stack) {
    const label = await next([g.label], 72, `400 72px ${heading}`, 1), items: ImageBitmap[] = [];
    for (const t of g.items) items.push(await next([t], 72, `600 72px ${body}`, 1));
    words.stack.push({ label, items });
  }
  return words;
}

/** The <h1> as the page has set it, line for line, at the screen's own resolution; its box is in pixels of the pinned view. */
export function drawName(h1: HTMLElement): Name | undefined {
  const text = h1.firstChild as Text, style = getComputedStyle(h1), pin = h1.parentElement!.getBoundingClientRect(), size = parseFloat(style.fontSize);
  const font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily.split(",")[0]}`; // the very face the <h1> is set in
  if (!size || !document.fonts.check(font)) return;
  // the words the browser set on one line are drawn as one run
  const lines: { from: number; to: number; rect: DOMRect }[] = [], range = document.createRange();
  for (const word of text.data.matchAll(/\S+/g)) {
    range.setStart(text, word.index);
    range.setEnd(text, word.index + word[0].length);
    const rect = range.getBoundingClientRect(), line = lines.find((l) => Math.abs(l.rect.top - rect.top) < size / 3);
    if (!line) lines.push({ from: word.index, to: word.index + word[0].length, rect });
    else {
      line.to = word.index + word[0].length;
      range.setStart(text, line.from);
      line.rect = range.getBoundingClientRect();
    }
  }
  const pad = Math.ceil(size * 0.2), rects = lines.map((l) => l.rect), dpr = devicePixelRatio || 1;
  // on whole screen pixels, one to one with the canvas, or the 3D's copy comes out soft
  const snap = (v: number) => Math.floor(v * dpr) / dpr;
  const x = snap(Math.min(...rects.map((r) => r.left)) - pad), y = snap(Math.min(...rects.map((r) => r.top)) - pad);
  const canvas = new OffscreenCanvas(Math.ceil((Math.max(...rects.map((r) => r.right)) + pad - x) * dpr), Math.ceil((Math.max(...rects.map((r) => r.bottom)) + pad - y) * dpr));
  const w = canvas.width / dpr, h = canvas.height / dpr, g = canvas.getContext("2d")!;
  g.scale(dpr, dpr);
  g.font = font;
  g.fillStyle = "white";
  // the browser puts each baseline on a whole pixel
  for (const l of lines) g.fillText(text.data.slice(l.from, l.to), l.rect.left - x, Math.round((l.rect.top + g.measureText("x").fontBoundingBoxAscent) * dpr) / dpr - y);
  return { mask: canvas.transferToImageBitmap(), x: x - pin.left, y: y - pin.top, w, h };
}
