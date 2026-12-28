// The only file that starts three. It runs in a Web Worker on an OffscreenCanvas (started by host.ts), so loading three,
// building the scene, compiling shaders and drawing never block the page.
import { CustomToneMapping, PCFShadowMap, SRGBColorSpace, Texture, Vector2, WebGLRenderer, type WebGLRenderTarget } from "three";
import { clamp, col, setPalette, studio, type Ctx } from "./kit";
import type { FromWorker, ToWorker, Words } from "./protocol";
import { createPond } from "./scene";

const POUR = 3.6; // seconds for the first pour
const SLOW = 0.026; // average seconds per frame; above it, or when frames are often skipped, the resolution drops, twice at most
const SCALES = [1, 0.8, 0.6];

const scope = self as unknown as Worker;
const send = (msg: FromWorker) => scope.postMessage(msg);

let ctx: Ctx, pond: ReturnType<typeof createPond> | undefined, words: Words, light: WebGLRenderTarget | undefined;
let covers: Texture[] = [], coverUrls: string[] = [];
let dprWanted = 1, scale = 0, still = false, run = true, looping = false, poured = false, job = 0;
let goal = 0, at = 0, born = 0, last = 0, uneven = 0;
const times: number[] = [];

function init(canvas: OffscreenCanvas) {
  // asked for here, not by three, which fills the console with errors when there is none
  const gl = canvas.getContext("webgl2", { antialias: true, powerPreference: "high-performance" });
  if (!gl) throw new Error("no WebGL 2");
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const gpu = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(gpu)) throw new Error("no graphics hardware");
  const renderer = new WebGLRenderer({ canvas, context: gl });
  canvas.addEventListener("webglcontextlost", () => send({ type: "fail", why: "context lost" }));
  renderer.toneMapping = CustomToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.shadowMap.autoUpdate = false; // the scene asks when the flower opens
  ctx = { renderer, ndc: new Vector2(9, 9), px: 0, py: 0, hover: false, moved: false, dark: false, w: 1, h: 1, dpr: 1, mobile: false };
}

function resize() {
  ctx.dpr = dprWanted * SCALES[scale];
  ctx.renderer.setPixelRatio(ctx.dpr);
  ctx.renderer.setSize(ctx.w, ctx.h, false);
  pond?.resize();
}

/** Builds the scene for the current theme, words and size, then draws its first frame. */
async function build() {
  const me = ++job;
  pond?.dispose();
  pond = undefined; // nothing draws until the next scene is ready, so its clock starts at zero
  light?.dispose();
  light = studio(ctx.renderer, ctx.dark);
  ctx.renderer.setClearColor(col(ctx.dark ? "maroon" : "rose"), 1);
  const next = createPond(ctx, words, light.texture);
  at = goal;
  await ctx.renderer.compileAsync(next.scene, next.cam);
  if (me !== job) return next.dispose(); // a newer build is on its way
  pond = next;
  pond.addCovers(covers);
  resize();
  born = performance.now() - (poured ? POUR * 1000 : 0); // the pour plays once, not after every theme change
  poured = true;
  last = 0;
  draw(performance.now());
  send({ type: "painted" });
  loop();
}

/** Selected Work's covers come after the first frame: nothing above needs them. */
async function loadCovers(urls: string[]) {
  covers = await Promise.all(urls.map(async (url) => {
    const image = await createImageBitmap(await (await fetch(url)).blob(), { imageOrientation: "flipY", resizeWidth: 1024, resizeQuality: "high" });
    const t = new Texture(image);
    t.flipY = false;
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = 8;
    t.needsUpdate = true;
    return t;
  }));
  pond?.addCovers(covers);
}

function draw(now: number) {
  if (!pond) return;
  const dt = last ? Math.min(0.1, (now - last) / 1000) : 0, time = (now - born) / 1000;
  last = now;
  if (still) return pond.draw(Math.round(goal), 2, 1);
  at += (goal - at) * (1 - Math.exp(-dt * 7));
  const ease = 1 - Math.exp(-dt * 3);
  ctx.px += ((ctx.hover ? ctx.ndc.x : 0) - ctx.px) * ease;
  ctx.py += ((ctx.hover ? ctx.ndc.y : 0) - ctx.py) * ease;
  pond.draw(at, time, clamp(time / POUR));
  if (time < POUR + 1 || scale === SCALES.length - 1 || !dt) return;
  if (times.push(dt) < 90) return;
  const mean = times.reduce((a, b) => a + b) / times.length, refresh = times.sort((a, b) => a - b)[9]; // the screen's own pace
  times.length = 0;
  uneven = mean > SLOW || mean > 1.15 * refresh ? uneven + 1 : 0;
  if (uneven === 2) {
    uneven = 0;
    scale++;
    resize();
    pond.draw(at, time, 1);
  }
}

function loop() {
  if (looping || still) return;
  looping = true;
  last = 0;
  requestAnimationFrame(function frame(now) {
    looping = run && !still && !!pond;
    if (!looping) return;
    draw(now);
    requestAnimationFrame(frame);
  });
}

function handle(msg: ToWorker) {
  switch (msg.type) {
    case "init":
      init(msg.canvas);
      still = msg.still;
      coverUrls = msg.covers;
      break;
    case "scene":
      setPalette(msg.theme.colours);
      if (msg.words) words = msg.words;
      if (!words) break; // the theme changed before the words came: the scene that brings them has the new theme
      Object.assign(ctx, msg.view, { dark: msg.theme.dark });
      dprWanted = msg.view.dpr;
      return build().then(() => {
        const urls = coverUrls;
        coverUrls = [];
        if (urls.length) loadCovers(urls).catch(() => {}); // without them the balance stands alone
      });
    case "view":
      Object.assign(ctx, msg.view);
      dprWanted = msg.view.dpr;
      resize();
      if (pond && (still || !run)) draw(performance.now());
      break;
    case "at":
      goal = msg.t;
      if (still && pond) {
        draw(performance.now());
        send({ type: "painted" });
      }
      break;
    case "still":
      still = msg.still;
      draw(performance.now());
      loop();
      break;
    case "pointer":
      ctx.ndc.set(msg.x, msg.y);
      ctx.hover = ctx.moved = msg.on;
      break;
    case "run":
      run = msg.run;
      if (run) {
        at = goal; // it was hidden: no need to show the way
        loop();
      }
  }
}

const fail = (e: unknown) => send({ type: "fail", why: String(e) });
scope.onmessage = async ({ data }: MessageEvent<ToWorker>) => {
  try {
    await handle(data);
  } catch (e) {
    fail(e);
  }
};
