// The page's half of Selected Work in grains: which project is visible, how far one is into the next, where each picture
// stands (for the grains), what text fits, and jumps that don't play the projects in between. Used by host.ts.
import type { Box } from "./protocol";

const SAVED = "team stack short row";
// the last two: "What I built" goes to the case study, and the picture is back at full width if that is enough
const CUTS = ["", "team", "team stack", "team stack short", SAVED, `${SAVED} small`, `${SAVED} nobuilt`, `${SAVED} nobuilt small`];

export function createGallery(signal: AbortSignal) {
  const html = document.documentElement;
  const gw = document.querySelector<HTMLElement>(".gw")!;
  const items = [...gw.querySelectorAll<HTMLElement>(".gw-item")];
  const chips = [...gw.querySelectorAll<HTMLAnchorElement>(".gw-chip")];
  let marks: [number, number][] = [], top = 0, release = 0, active = -1, fitted = "", sized = "";
  // where the reader is inside the track (the mark ahead, and how far towards it; for plain cards, the start of the one on
  // screen), to put them back after a real resize, also when a phone turns between the track and plain cards
  let place: { i: number; f: number } | undefined;
  // 100svh, which a phone's browser bar hiding or showing doesn't change
  const svh = document.body.appendChild(document.createElement("div"));
  svh.style.cssText = "position:fixed;top:0;width:0;height:100svh;visibility:hidden;pointer-events:none";
  const pinned = () => getComputedStyle(gw).display === "grid";
  const pageTop = (el: Element) => el.getBoundingClientRect().top + scrollY;

  /** For a card too tall: tries one more saving at a time (gallery.css says what each does). Text is never shrunk. */
  function fit(item: HTMLElement) {
    const card = item.querySelector<HTMLElement>(".wg-card")!, info = item.querySelector<HTMLElement>(".wg-info")!;
    const fits = () => info.lastElementChild!.getBoundingClientRect().bottom <= item.querySelector(".gw-pin")!.getBoundingClientRect().bottom - 4;
    delete card.dataset.cut;
    return CUTS.some((cut) => {
      if (cut) card.dataset.cut = cut;
      return fits();
    });
  }

  /** Re-reads the layout. Returns each picture's box in the pinned view (canvas pixels), or none if nothing is pinned. */
  function measure(): Box[] {
    // Fitted again only when something that decides it has changed, so nothing moves under a reader when the bar does.
    const size = `${gw.clientWidth} ${svh.offsetHeight}`;
    const key = `${size} ${document.fonts.status} ${matchMedia("(prefers-reduced-motion: reduce)").matches}`;
    let back: typeof place;
    if (key !== fitted) {
      if (sized && sized !== size) back = place; // a font arriving moves nobody
      fitted = key;
      sized = size;
      delete gw.dataset.unpinned;
      // a screen too short for some card even after every cut gets the plain stacked cards: nothing is ever out of reach
      if (pinned() && !items.map(fit).every(Boolean)) gw.dataset.unpinned = "";
    }
    if (!pinned()) {
      active = -1;
      marks = [];
      items.forEach((item) => delete item.dataset.active);
      if (back) items[Math.floor((back.i - (back.f < 0.5 ? 1 : 0)) / 2)].querySelector(".wg-card")!.scrollIntoView({ behavior: "instant" });
      return [];
    }
    top = pageTop(gw);
    marks = items.flatMap((item, i): [number, number][] => [[pageTop(item.querySelector(".gw-from")!) - top, i], [pageTop(item.querySelector(".gw-to")!) - top, i]]);
    release = marks[marks.length - 1]?.[0] ?? 0;
    if (back) scrollTo({ top: top + marks[back.i - 1][0] + back.f * (marks[back.i][0] - marks[back.i - 1][0]), behavior: "instant" });
    return items.map((item) => {
      const img = item.querySelector(".wg-shot")!.getBoundingClientRect(), pin = item.querySelector(".gw-pin")!.getBoundingClientRect();
      return { x: img.left - pin.left, y: img.top - pin.top, w: img.width, h: img.height };
    });
  }

  /** The plain card across the middle of the screen, as a place in the track. */
  function onScreen() {
    const cards = items.map((item) => item.querySelector(".wg-card")!.getBoundingClientRect()), mid = innerHeight / 2;
    const k = cards[0].top < mid ? cards.findIndex((r) => r.bottom > mid) : -1;
    return k < 0 ? undefined : { i: k * 2 + 1, f: 0 };
  }

  /** s: which project, in between while one turns into the next. lift: how far the pinned view has left the screen. */
  function at(y: number) {
    if (!marks.length) {
      if (!pinned()) place = onScreen();
      return { s: 0, lift: 0 };
    }
    const d = y - top, i = marks.findIndex(([m]) => m > d), ahead = i < 0 ? marks.length - 1 : Math.max(1, i);
    place = d >= -1 && d <= release && ahead > 0 ? { i: ahead, f: (d - marks[ahead - 1][0]) / (marks[ahead][0] - marks[ahead - 1][0]) } : undefined;
    let s = items.length - 1;
    if (i === 0) s = 0;
    else if (i > 0) {
      const [[y0, a], [y1, b]] = [marks[i - 1], marks[i]];
      s = a + ((b - a) * (d - y0)) / (y1 - y0);
    }
    const now = Math.round(s);
    if (now !== active) {
      active = now;
      items.forEach((item, k) => item.toggleAttribute("data-active", k === now));
    }
    // past the track the plain cards are on screen: their number is lit by nothing
    chips.forEach((c, k) => (k === now && d < release + innerHeight ? c.setAttribute("aria-current", "true") : c.removeAttribute("aria-current")));
    return { s, lift: Math.max(0, d - release) };
  }

  /** ready: pictures the grains can draw. formed: the one they have finished drawing, or -1. */
  function shot(ready: number[], formed: number) {
    items.forEach((item, i) => {
      item.toggleAttribute("data-grains", ready.includes(i));
      item.toggleAttribute("data-formed", formed === i);
    });
  }

  // A jump across the gallery is instant: a smooth scroll would play every project on the way.
  document.addEventListener("click", (e) => {
    const link = (e.target as Element).closest?.('a[href^="#"]');
    const target = link && document.getElementById(link.getAttribute("href")!.slice(1));
    if (!target || !pinned()) return;
    const to = pageTop(target), [lo, hi] = [Math.min(to, scrollY), Math.max(to, scrollY)];
    if (Math.min(hi, top + release) - Math.max(lo, top) < innerHeight * 0.5) return;
    html.style.scrollBehavior = "auto";
    setTimeout(() => (html.style.scrollBehavior = ""), 100);
  }, { signal });

  // A keyboard user is never on a link that can't be seen.
  gw.addEventListener("focusin", (e) => {
    const i = items.indexOf((e.target as Element).closest<HTMLElement>(".gw-item")!);
    if (i < 0 || !marks.length || i === active) return;
    scrollTo({ top: top + marks[i * 2][0], behavior: "instant" });
  }, { signal });

  signal.addEventListener("abort", () => {
    svh.remove();
    items.forEach((item) => {
      for (const a of ["data-active", "data-grains", "data-formed"]) item.removeAttribute(a);
      delete item.querySelector<HTMLElement>(".wg-card")!.dataset.cut;
    });
    chips.forEach((c) => c.removeAttribute("aria-current"));
    delete gw.dataset.unpinned;
  });

  return { measure, at, shot, el: gw, /** page offset where the pinned view starts to leave */ end: () => top + release, pinned };
}
