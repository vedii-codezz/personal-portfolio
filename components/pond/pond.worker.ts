// The only file that starts three. It runs in a Web Worker on an OffscreenCanvas (started by host.ts), so loading three,
// building the scene, compiling shaders and drawing never block the page.
import { CustomToneMapping, PCFShadowMap, PerspectiveCamera, Plane, Scene, SRGBColorSpace, Texture, Vector2, Vector3, WebGLRenderer, type WebGLRenderTarget } from "three";
import { createClock, END } from "./flight";
import { col, setPalette, ss, studio, type Ctx } from "./kit";
import type { FromWorker, Name, ToWorker, Words } from "./protocol";
import { createPond, frame, task } from "./scene";

const SLOW = 0.026; // average seconds per frame; above it, or when frames are often skipped, the resolution drops, twice at most
const SCALES = [1, 0.8, 0.6];

const scope = self as unknown as Worker;
const send = (msg: FromWorker) => scope.postMessage(msg);
const say = (step: string) => send({ type: "step", step });
say("loaded");

let ctx: Ctx, pond: ReturnType<typeof createPond> | undefined, latest: typeof pond, light: WebGLRenderTarget | undefined;
let covers: Texture[] = [], coverUrls: string[] = [], name: Name | undefined, named = false;
let words: Promise<Words>, bring: ((w: Words) => void) | undefined;
let dprWanted = 1, scale = 0, still = false, run = true, looping = false, job = 0;
let goal = 0, at = 0, born = 0, last = 0, uneven = 0, settled = 0;
const times: number[] = [], clock = createClock();
const awaitWords = () => (words = new Promise<Words>((r) => (bring = r)));
awaitWords();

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
  // One plane that cuts nothing: the water's mirror swaps in its own, so both passes use the same shader programs.
  renderer.clippingPlanes = [new Plane(new Vector3(0, 1, 0), 1000)];
  renderer.render(new Scene(), new PerspectiveCamera());
  ctx = { renderer, ndc: new Vector2(9, 9), px: 0, py: 0, hover: false, moved: false, dark: false, w: 1, h: 1, dpr: 1, screen: 1, mobile: false };
}

function resize() {
  ctx.dpr = dprWanted * SCALES[scale];
  ctx.renderer.setPixelRatio(ctx.dpr);
  ctx.renderer.setSize(ctx.w, ctx.h, false);
  pond?.resize();
}

/** Builds the scene for the current theme and size. While the opening is still to play, it starts as soon as the lotus is ready. */
async function build() {
  const me = ++job;
  pond?.dispose();
  pond = undefined;
  light?.dispose();
  say("light");
  light = studio(ctx.renderer, ctx.dark);
  ctx.renderer.setClearColor(col(ctx.dark ? "maroon" : "rose"), 1);
  const next = (latest = createPond(ctx, light.texture)); // the name may arrive while it is still being built
  if (name) next.setName(name);
  at = goal;
  const show = () => {
    pond = next;
    resize();
    last = 0;
    draw(performance.now());
    send({ type: "painted" });
    loop();
  };
  say("lotus");
  await next.open();
  if (me !== job) return next.dispose(); // a newer build is on its way
  if (!still && clock.p < END) {
    born = performance.now();
    show();
  }
  say("words");
  const w = await words;
  if (me !== job) return;
  await next.grow(w, say, pond ? frame : task); // paced only while the bud is on screen
  if (me !== job) return;
  next.addCovers(covers).catch(() => {});
  if (!pond) show();
  else if (still) draw(performance.now());
  send({ type: "ready" });
  settled = performance.now();
}

/** Selected Work's covers come after the first frame: nothing above needs them. */
async function loadCovers(urls: string[]) {
  covers = await Promise.all(urls.map(async (url) => {
    const image = await createImageBitmap(await (await fetch(url, { signal: AbortSignal.timeout(20000) })).blob(), { imageOrientation: "flipY", resizeWidth: 1024, resizeQuality: "high" });
    const t = new Texture(image);
    t.flipY = false;
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = 8;
    t.needsUpdate = true;
    return t;
  }));
  await pond?.addCovers(covers);
}

/** The name is handed to the canvas only when the canvas is as sharp as the page. */
const nameOn = () => !!pond?.named && pond.grown && clock.p >= END && ctx.dpr >= ctx.screen - 0.01;

function draw(now: number) {
  if (!pond) return;
  const dt = last ? Math.min(0.1, (now - last) / 1000) : 0, time = (now - born) / 1000;
  last = now;
  if (still) {
    clock.skip();
    pond.draw(Math.round(goal), 2, clock.p, nameOn());
    return tell();
  }
  // Scrolling hurries the opening; the camera leaves for the dive as the opening arrives.
  if (goal > 0.02) clock.rush = true;
  clock.step(Math.min(dt, 0.05), pond.grown);
  at += (goal - at) * (1 - Math.exp(-dt * 7));
  const ease = 1 - Math.exp(-dt * 3);
  ctx.px += ((ctx.hover ? ctx.ndc.x : 0) - ctx.px) * ease;
  ctx.py += ((ctx.hover ? ctx.ndc.y : 0) - ctx.py) * ease;
  pond.draw(at * ss(END - 1.2, END, clock.p), time, clock.p, nameOn());
  tell();
  if (clock.p < END || now - settled < 1000 || scale === SCALES.length - 1 || !dt) return;
  if (times.push(dt) < 90) return;
  const mean = times.reduce((a, b) => a + b) / times.length, refresh = times.sort((a, b) => a - b)[9]; // the screen's own pace
  times.length = 0;
  uneven = mean > SLOW || mean > 1.15 * refresh ? uneven + 1 : 0;
  if (uneven === 2) {
    uneven = 0;
    scale++;
    resize();
    pond.draw(at, time, clock.p, nameOn());
    tell();
  }
}

/** Tells the page when the canvas starts or stops drawing the name. */
function tell() {
  if (named !== nameOn()) send({ type: "name", on: (named = nameOn()) });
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
      if (msg.skip || still) clock.skip();
      break;
    case "scene": {
      setPalette(msg.theme.colours);
      Object.assign(ctx, msg.view, { dark: msg.theme.dark });
      dprWanted = msg.view.dpr;
      if (msg.fresh && !bring) awaitWords();
      if (job && clock.p > 0) clock.skip(); // a theme or layout change never replays the opening
      named = false;
      return build().then(() => {
        const urls = coverUrls;
        coverUrls = [];
        if (urls.length) loadCovers(urls).catch(() => {}); // without them the balance stands alone
      });
    }
    case "words":
      bring?.(msg.words);
      bring = undefined;
      break;
    case "name":
      name = msg.name;
      latest?.setName(name);
      if (pond && (still || !run)) draw(performance.now());
      break;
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
      } else if (msg.covered) clock.skip(); // the opening has been scrolled past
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
