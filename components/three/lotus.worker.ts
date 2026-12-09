// The only file that imports three. It runs in a Web Worker on an OffscreenCanvas (started by
// lotus-host.ts), so three's evaluation, shader compiles and rendering never block the main thread.
import {
  Color,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  Group,
  HemisphereLight,
  Mesh,
  MeshLambertMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  WebGLRenderer,
} from "three";

export type ToWorker =
  | { type: "init"; canvas: OffscreenCanvas; size: number; dpr: number; colours: Record<string, string> }
  | { type: "size"; size: number }
  | { type: "run"; run: boolean }
  | { type: "bloom" }
  | { type: "tilt"; x: number; y: number }
  | { type: "dispose" };
export type FromWorker = { type: "ready" } | { type: "fail" };

const scope = self as unknown as Worker & { close(): void };
const send = (msg: FromWorker) => scope.postMessage(msg);

const BLOOM_S = 2;
const CHECK_FRAMES = 30;
const SLOW_FRAME_MS = 24; // median frame interval above this (~42fps) counts as a low-power device

// Outer to inner ring. Angles are the petal's tilt away from the axis, in radians: bud -> bloom.
const RINGS = [
  { n: 8, len: 1, width: 0.52, bud: 0.3, bloom: 1.0, turn: 0, colour: "petal-dust" },
  { n: 8, len: 0.86, width: 0.46, bud: 0.18, bloom: 0.66, turn: Math.PI / 8, colour: "powder-rose" },
  { n: 6, len: 0.64, width: 0.38, bud: 0.06, bloom: 0.34, turn: Math.PI / 6, colour: "ivory-bloom" },
] as const;

// A petal in its own space: base at the origin, length along +Y, cupped toward -Z (the flower's centre).
function petalGeometry(len: number, width: number) {
  const g = new PlaneGeometry(1, 1, 6, 12);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) * 2; // -1..1 across
    const v = p.getY(i) + 0.5; // 0..1 along
    const w = Math.sin(Math.PI * Math.pow(v, 0.8)) * width * 0.5; // narrow base, widest near 40%, pointed tip
    p.setXYZ(i, u * w, v * len, -u * u * w * 0.55 + 0.12 * len * v * v);
  }
  g.computeVertexNormals();
  return g;
}

const ease = (t: number) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3);

let lotus: ReturnType<typeof createLotus> | undefined;

scope.onmessage = (e: MessageEvent<ToWorker>) => {
  const msg = e.data;
  try {
    if (msg.type === "init") lotus = createLotus(msg);
    else if (msg.type === "dispose") {
      lotus?.dispose();
      scope.close();
    } else lotus?.handle(msg);
  } catch {
    lotus?.dispose();
    send({ type: "fail" });
  }
};

function createLotus({ canvas, size, dpr, colours }: Extract<ToWorker, { type: "init" }>) {
  // Throws without WebGL; onmessage turns that into "fail".
  const r = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  const geometries: { dispose(): void }[] = [];
  const materials: { dispose(): void }[] = [];
  let disposed = false;
  const dispose = () => {
    if (disposed) return;
    disposed = true;
    r.setAnimationLoop(null);
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    r.dispose();
  };
  const fail = () => {
    dispose();
    send({ type: "fail" });
  };
  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    fail();
  });

  // Software WebGL (no usable GPU) counts as a low-power device.
  const gl = r.getContext();
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER))) {
    fail();
    return { dispose, handle: () => {} };
  }

  r.setClearColor(0x000000, 0);
  r.setPixelRatio(Math.min(dpr, 2));
  r.setSize(size, size, false);

  // Scene: tilt (pointer) > spin (slow turn) > flower. Palette colours come from the theme's CSS variables.
  const colour = (name: string) => new Color(colours[name]);
  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.1, 20);
  camera.position.set(0, 1.9, 4.3);
  camera.lookAt(0, 0.35, 0);
  scene.add(new HemisphereLight(colour("ivory-bloom"), colour("chalk"), 2.2));
  const key = new DirectionalLight(colour("honey-oatmilk"), 1.8);
  key.position.set(2, 4, 3);
  scene.add(key);

  const tilt = new Group();
  const spin = new Group();
  tilt.position.y = -0.15;
  tilt.add(spin);
  scene.add(tilt);

  const petals: { mesh: Mesh; ring: number }[] = [];
  RINGS.forEach((ring, ri) => {
    const geo = petalGeometry(ring.len, ring.width);
    const mat = new MeshLambertMaterial({ color: colour(ring.colour), side: DoubleSide });
    geometries.push(geo);
    materials.push(mat);
    for (let i = 0; i < ring.n; i++) {
      const arm = new Group();
      arm.rotation.y = ring.turn + (i / ring.n) * Math.PI * 2;
      const mesh = new Mesh(geo, mat);
      mesh.position.z = 0.06 + ri * -0.015;
      arm.add(mesh);
      spin.add(arm);
      petals.push({ mesh, ring: ri });
    }
  });

  // Seed pod: a short, flat-topped cone, as on a real lotus.
  const podMat = new MeshLambertMaterial({ color: colour("olive-grove") });
  const podGeo = new CylinderGeometry(0.17, 0.11, 0.16, 20);
  geometries.push(podGeo);
  materials.push(podMat);
  const pod = new Mesh(podGeo, podMat);
  pod.position.y = 0.12;
  spin.add(pod);

  // Phases: "check" renders the hidden bud and times frames; "wait" holds the bud until the host
  // says the preloader has gone; "bloom" opens and then breathes.
  let phase: "check" | "wait" | "bloom" = "check";
  let bloomAsked = false;
  const frameMs: number[] = [];
  const target = { x: 0, y: 0 };
  let last = -1;
  let clock = 0; // seconds of rendered time since bloom started (pauses while hidden)

  const frame = (time: number) => {
    try {
      draw(time);
    } catch {
      fail();
    }
  };
  const draw = (time: number) => {
    const dt = last < 0 ? 0 : Math.min((time - last) / 1000, 0.05);
    if (phase === "check" && last >= 0) {
      frameMs.push(time - last);
      if (frameMs.length === CHECK_FRAMES) {
        const median = [...frameMs].sort((a, b) => a - b)[CHECK_FRAMES >> 1];
        if (median > SLOW_FRAME_MS) return fail();
        phase = bloomAsked ? "bloom" : "wait";
        send({ type: "ready" });
      }
    }
    last = time;

    if (phase === "bloom") clock += dt;
    const settled = ease((clock - BLOOM_S) / 1.5); // breathing fades in after the bloom
    const breathe = Math.sin(clock * ((Math.PI * 2) / 6)) * 0.06 * settled;
    for (const { mesh, ring } of petals) {
      const { bud, bloom } = RINGS[ring];
      const open = phase === "bloom" ? ease((clock - ring * 0.15) / (BLOOM_S - 0.3)) : 0;
      mesh.rotation.x = bud + (bloom - bud) * open + breathe * (1 - ring * 0.3);
    }
    spin.rotation.y += dt * 0.12;
    const k = Math.min(1, dt * 3);
    tilt.rotation.x += (target.x - tilt.rotation.x) * k;
    tilt.rotation.z += (-target.y - tilt.rotation.z) * k;
    r.render(scene, camera);
  };

  const handle = (msg: ToWorker) => {
    if (disposed) return;
    if (msg.type === "run") {
      last = -1;
      r.setAnimationLoop(msg.run ? frame : null); // one loop, toggled by visibility
    } else if (msg.type === "size") r.setSize(msg.size, msg.size, false);
    else if (msg.type === "tilt") {
      target.x = msg.x;
      target.y = msg.y;
    }
    else if (msg.type === "bloom") {
      bloomAsked = true;
      if (phase === "wait") phase = "bloom";
    }
  };

  return { dispose, handle };
}
