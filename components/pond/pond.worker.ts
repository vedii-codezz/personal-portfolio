// The only file that starts three. It runs in a Web Worker on an OffscreenCanvas (started by host.ts), so loading three,
// building the scene, compiling shaders and drawing never block the page.
import { CustomToneMapping, PCFShadowMap, PerspectiveCamera, Plane, Scene, Vector2, Vector3, WebGLRenderer, type WebGLRenderTarget } from "three";
import { HOLD } from "./flight";
import { gridFor } from "./grains";
import { clamp, col, setPalette, studio, type Ctx } from "./kit";
import { createPictures, loadPicture } from "./picture";
import type { FromWorker, Name, ToWorker, Words } from "./protocol";
import { createPond, frame, task } from "./scene";

const SLOW = 0.026; // average seconds per frame; above it, or when frames are often skipped, a step down, three at most
const STEPS = [[1, 1], [0.6, 1], [0.6, 0.8], [0.6, 0.6]]; // [share of the grains, resolution]: grains go first

const scope = self as unknown as Worker;
const send = (msg: FromWorker) => scope.postMessage(msg);
const say = (step: string) => send({ type: "step", step });
say("loaded");

let ctx: Ctx, pond: ReturnType<typeof createPond> | undefined, latest: typeof pond, light: WebGLRenderTarget | undefined;
const pictures = createPictures();
let coverUrls: string[] = [], name: Name | undefined, named = false;
let words: Promise<Words>, bring: ((w: Words) => void) | undefined;
let dprWanted = 1, scale = 0, still = false, run = true, looping = false, job = 0;
// Stops: -1 the closed bud, 0 the finished landing, then on. goal: where the page is. at: where the scene is. cap: as far
// as it may go; it holds at HOLD until the rest is built, then lets the scene catch up at a steady pace.
let goal = 0, at = 0, cap = 7, born = 0, last = 0, uneven = 0, settled = 0;
const times: number[] = [];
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
  const [grains, sharp] = STEPS[scale];
  ctx.dpr = dprWanted * sharp;
  pond?.thin(grains);
  ctx.renderer.setPixelRatio(ctx.dpr);
  ctx.renderer.setSize(ctx.w, ctx.h, false);
  pond?.resize();
}

/** Builds the scene for the current theme and size. On the landing it shows as soon as the lotus is ready. */
async function build() {
  const me = ++job;
  pond?.dispose();
  pond = undefined;
  light?.dispose();
  say("light");
  light = studio(ctx.renderer, ctx.dark);
  ctx.renderer.setClearColor(col(ctx.dark ? "maroon" : "rose"), 1);
  const next = (latest = createPond(ctx, light.texture, pictures)); // the name may arrive while it is still being built
  if (name) next.setName(name);
  const show = () => {
    pond = next;
    cap = next.grown ? 7 : HOLD;
    at = Math.min(goal, cap);
    resize();
    last = 0;
    draw(performance.now());
    send({ type: "painted" });
    loop();
  };
  say("lotus");
  await next.open();
  if (me !== job) return next.dispose(); // a newer build is on its way
  // after the first build, only before the hold point: past it, showing early would replay the pull back
  if (!still && goal < (me === 1 ? 0 : HOLD)) {
    born = performance.now();
    show();
  }
  say("words");
  const w = await words;
  if (me !== job) return;
  await next.grow(w, say, pond ? frame : task); // paced only while the bud is on screen
  if (me !== job) return;
  if (!pond) show();
  else if (still) draw(performance.now());
  send({ type: "ready" });
  tell();
  settled = performance.now();
}

/** Selected Work's covers come after the pond is built, one at a time: nothing above needs them, and a failed one only
    means that project shows its HTML image without grains. */
async function loadCovers(urls: string[]) {
  for (const [i, url] of urls.entries()) {
    try {
      const picture = await loadPicture(url, ...gridFor(ctx));
      ctx.renderer.initTexture(picture);
      pictures.textures[i] = picture;
      if (pond && (still || !run)) draw(performance.now());
    } catch (e) {
      console.warn(`pond: cover ${url}: ${e}`);
    }
  }
}

/** The name is handed to the canvas on the finished view, and only when the canvas is as sharp as the page. */
const nameOn = () => !!pond?.named && pond.grown && (still || at > -0.1) && ctx.dpr >= ctx.screen - 0.01;

function draw(now: number) {
  if (!pond) return;
  const dt = last ? Math.min(0.1, (now - last) / 1000) : 0, time = (now - born) / 1000;
  last = now;
  pictures.step(dt, at);
  if (still) {
    pond.draw(Math.max(0, Math.round(goal)), 2, 1, nameOn());
    return tell();
  }
  // the steady pace is only for catching up through the opening and the dive; a jump further down goes straight there
  if (pond.grown && goal > 1 && cap < 1) at = goal;
  cap = !pond.grown ? HOLD : cap >= 1 || goal > 1 ? 7 : cap + Math.min(dt, 0.05) * 1.2;
  at += (Math.min(goal, cap) - at) * (1 - Math.exp(-dt * 7)); // smooths a mouse wheel's steps
  const ease = 1 - Math.exp(-dt * 3);
  ctx.px += ((ctx.hover ? ctx.ndc.x : 0) - ctx.px) * ease;
  ctx.py += ((ctx.hover ? ctx.ndc.y : 0) - ctx.py) * ease;
  const paint = () => pond!.draw(Math.max(0, at), time, clamp(at + 1), nameOn());
  paint();
  tell();
  if (!pond.grown || now - settled < 1000 || scale === STEPS.length - 1 || !dt) return;
  if (times.push(dt) < 90) return;
  const mean = times.reduce((a, b) => a + b) / times.length, refresh = times.sort((a, b) => a - b)[9]; // the screen's own pace
  times.length = 0;
  uneven = mean > SLOW || mean > 1.15 * refresh ? uneven + 1 : 0;
  if (uneven === 2) {
    uneven = 0;
    scale++;
    resize();
    paint();
    tell();
  }
}

/** Tells the page when the canvas starts or stops drawing the name, or what of the projects' pictures. */
function tell() {
  const news = pictures.news(at, !still && !!pond?.grown);
  if (news) send({ type: "shot", ...news });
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
      break;
    case "scene": {
      setPalette(msg.theme.colours);
      Object.assign(ctx, msg.view, { dark: msg.theme.dark });
      dprWanted = msg.view.dpr;
      if (msg.fresh && !bring) awaitWords();
      named = false;
      pictures.forget();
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
      // a phone's address bar fires resize mid-scroll: don't reallocate the canvas for nothing
      if (msg.view.w === ctx.w && msg.view.h === ctx.h && msg.view.screen === ctx.screen && msg.view.mobile === ctx.mobile) break;
      Object.assign(ctx, msg.view);
      dprWanted = msg.view.dpr;
      resize();
      if (pond && (still || !run)) draw(performance.now());
      break;
    case "boxes":
      pictures.set(msg.boxes);
      break;
    case "at":
      goal = msg.t;
      pictures.goal(msg.s, msg.lift);
      if (!pond) at = goal;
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
        if (pond?.grown) cap = 7;
        at = Math.min(goal, cap); // it was hidden: no need to show the way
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
