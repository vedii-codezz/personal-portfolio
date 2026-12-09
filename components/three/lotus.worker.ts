// The only file that imports three. It runs in a Web Worker on an OffscreenCanvas (started by
// lotus-host.ts), so three's evaluation, shader compiles and rendering never block the main thread.
// Timeline (seconds, same as the SVG lotus in app/globals.css): bloom 0-2.5, fill 2.5-5.5, then rest;
// burst on request, then "done".
import {
  Color,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  EdgesGeometry,
  Group,
  HemisphereLight,
  InstancedMesh,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  Scene,
  SphereGeometry,
  WebGLRenderer,
} from "three";

export type ToWorker =
  | { type: "init"; canvas: OffscreenCanvas; size: number; dpr: number; colours: Record<string, string>; t: number }
  | { type: "size"; size: number }
  | { type: "run"; run: boolean; t: number }
  | { type: "burst" }
  | { type: "dispose" };
export type FromWorker = { type: "ready" } | { type: "fail" } | { type: "done" };

const scope = self as unknown as Worker & { close(): void };
const send = (msg: FromWorker) => scope.postMessage(msg);

const CHECK_FRAMES = 30;
const SLOW_FRAME_MS = 24; // median frame interval above this (~42fps) counts as a low-power device
const BURST_S = 1.05;

// Outside in, as in the brief: flat base, large cupped, mid upright, tall inner, centre bud.
// Tilts are radians away from upright: bud -> bloom. Each layer is offset half a step (turn).
const LAYERS = [
  { n: 4, len: 1.05, width: 0.72, cup: 0.35, curl: 0.2, bud: 0.26, bloom: 1.3, turn: Math.PI / 4 },
  { n: 6, len: 1.08, width: 0.64, cup: 0.75, curl: 0.16, bud: 0.2, bloom: 0.86, turn: 0 },
  { n: 6, len: 0.92, width: 0.62, cup: 0.8, curl: 0.08, bud: 0.14, bloom: 0.52, turn: Math.PI / 6 },
  { n: 5, len: 0.78, width: 0.52, cup: 0.75, curl: 0.03, bud: 0.08, bloom: 0.24, turn: 0 },
  { n: 3, len: 0.38, width: 0.36, cup: 0.6, curl: 0, bud: 0.04, bloom: 0.08, turn: Math.PI / 3 },
] as const;

// A petal in its own space: base at the origin, length along +Y, cupped toward -Z (the centre), tip
// curling out (+Z). uv.x runs across, uv.y from base to tip (used by the fill shader).
function petalGeometry({ len, width, cup, curl }: (typeof LAYERS)[number]) {
  const g = new PlaneGeometry(1, 1, 8, 16);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) * 2; // -1..1
    const v = p.getY(i) + 0.5; // 0..1
    const w = Math.sin(Math.PI * Math.pow(v, 0.62)) * width * 0.5; // teardrop: widest low, sharp tip
    p.setXYZ(i, u * w, v * len, -u * u * w * cup + curl * len * v * v * v);
  }
  g.computeVertexNormals();
  return g;
}

const ease = (t: number) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3);
const bloomOf = (t: number, layer: number) => ease((t - layer * 0.2) / 1.7);
const fillOf = (t: number, layer: number) => ease((t - 2.5 - layer * 0.45) / 1.2);
const burstDelay = (layer: number) => Math.min(layer, 3) * 0.05;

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

function createLotus({ canvas, size, dpr, colours, t: startMs }: Extract<ToWorker, { type: "init" }>) {
  // Throws without WebGL; onmessage turns that into "fail".
  const r = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  const disposables: { dispose(): void }[] = [];
  let disposed = false;
  const dispose = () => {
    if (disposed) return;
    disposed = true;
    r.setAnimationLoop(null);
    disposables.forEach((d) => d.dispose());
    r.dispose();
  };
  const end = (type: "fail" | "done") => {
    dispose();
    send({ type });
  };
  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    end("fail");
  });

  // Software WebGL (no usable GPU) counts as a low-power device.
  const gl = r.getContext();
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER))) {
    end("fail");
    return { dispose, handle: () => {} };
  }

  r.setClearColor(0x000000, 0);
  r.setPixelRatio(Math.min(dpr, 2));
  r.setSize(size, size, false);

  const colour = (name: string) => new Color(colours[name]); // theme CSS variables, converted to linear
  const keep = <T extends { dispose(): void }>(d: T) => (disposables.push(d), d);

  // The canvas is 1.8x the lotus box, so the camera frames the lotus in its middle 55%.
  const scene = new Scene();
  const camera = new PerspectiveCamera(34, 1, 0.1, 30);
  camera.position.set(0, 3.7, 6.2);
  camera.lookAt(0, 0.12, 0);
  scene.add(new HemisphereLight(colour("ivory-bloom"), colour("ivory-bloom"), 1.6));
  const key = new DirectionalLight(colour("ivory-bloom"), 2.4);
  key.position.set(1.2, 3.5, 5); // frontal enough to reach the undersides of the near petals
  const rim = new DirectionalLight(colour("powder-rose"), 1.4);
  rim.position.set(-2.5, 2, -4);
  const glow = new PointLight(colour("honey-oatmilk"), 0, 1.6, 2); // warm centre, grows with the fill
  glow.position.set(0, 0.35, 0);
  scene.add(key, rim, glow);

  const spin = new Group();
  scene.add(spin);

  // Petals: one material per layer (its own fill progress and burst opacity), one mesh per petal.
  const pearl = colour("ivory-bloom");
  const petals: { mesh: Mesh; layer: number; out: number; up: number; sx: number; sy: number; sz: number }[] = [];
  const layerMats = LAYERS.map((layer, li) => {
    const geo = keep(petalGeometry(layer));
    const edges = keep(new EdgesGeometry(geo, 80)); // boundary only: the gold rim
    const mat = keep(new MeshStandardMaterial({ roughness: 0.32, metalness: 0, transparent: true, opacity: 0.92, side: DoubleSide }));
    const rimMat = keep(new LineBasicMaterial({ color: colour("pomelo-olive"), transparent: true }));
    const uniforms = {
      uFill: { value: 0 },
      uPearl: { value: pearl },
      uBase: { value: colour("petal-dust") },
      uTip: { value: li > 2 ? colour("powder-rose").lerp(pearl, 0.45) : colour("powder-rose") },
    };
    // Fill: a colour front rises from base (uv.y 0) to tip; pink gradient with fine veins below it.
    mat.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms);
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nvarying vec2 vPetal;")
        .replace("#include <uv_vertex>", "#include <uv_vertex>\nvPetal = uv;");
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying vec2 vPetal;\nuniform float uFill;\nuniform vec3 uPearl, uBase, uTip;")
        .replace(
          "vec4 diffuseColor = vec4( diffuse, opacity );",
          `float unfilled = smoothstep(uFill * 1.15 - 0.15, uFill * 1.15, vPetal.y);
          vec3 pink = mix(uBase, uTip, smoothstep(0.0, 0.95, vPetal.y));
          float vein = 1.0 - smoothstep(0.0, 0.05, abs(fract(vPetal.x * 7.0) - 0.5));
          pink *= 1.0 - 0.16 * vein * (1.0 - vPetal.y * 0.7);
          vec4 diffuseColor = vec4(mix(pink, uPearl, unfilled), opacity);`,
        )
        // translucency: petals pass some light through, so no side goes dark
        .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * 0.28;");
    };
    for (let i = 0; i < layer.n; i++) {
      const arm = new Group();
      arm.rotation.y = layer.turn + (i / layer.n) * Math.PI * 2;
      const mesh = new Mesh(geo, mat);
      mesh.position.z = 0.08 - li * 0.015;
      mesh.add(new LineSegments(edges, rimMat));
      arm.add(mesh);
      spin.add(arm);
      // Stored burst motion: outward (+Z of the arm), up, and a spin of its own.
      const rnd = (a: number, b: number) => a + Math.random() * (b - a);
      petals.push({ mesh, layer: li, out: rnd(0.9, 1.4) - li * 0.12, up: rnd(0.2, 0.5) + li * 0.15, sx: rnd(-3, 3), sy: rnd(-2.5, 2.5), sz: rnd(-3, 3) });
    }
    return { mat, rimMat, uniforms };
  });

  // Stamen crown: a ring of thin filaments with small anthers around the bud; grows as it opens.
  // Not metallic: without an environment map, metal renders near black.
  const crownMat = keep(new MeshStandardMaterial({ color: colour("pomelo-olive"), roughness: 0.45, transparent: true }));
  const crown = new Group();
  spin.add(crown);
  const filament = keep(new CylinderGeometry(0.006, 0.01, 0.17, 5).translate(0, 0.085, 0));
  const anther = keep(new SphereGeometry(0.022, 8, 6).translate(0, 0.17, 0));
  const COUNT = 18;
  const dummy = new Object3D();
  for (const geo of [filament, anther]) {
    const ring = new InstancedMesh(geo, crownMat, COUNT);
    for (let i = 0; i < COUNT; i++) {
      dummy.rotation.set(0.45, (i / COUNT) * Math.PI * 2, 0, "YXZ");
      dummy.position.set(0, 0.04, 0);
      dummy.updateMatrix();
      ring.setMatrixAt(i, dummy.matrix);
    }
    crown.add(ring);
  }

  let t = startMs / 1000; // seconds on the loading page's CSS clock
  let burstAt = -1;
  let checking = true;
  const frameMs: number[] = [];
  let last = -1;

  const frame = (time: number) => {
    try {
      draw(time);
    } catch {
      end("fail");
    }
  };
  const draw = (time: number) => {
    const dt = last < 0 ? 0 : Math.min((time - last) / 1000, 0.05);
    if (checking && last >= 0) {
      frameMs.push(time - last);
      if (frameMs.length === CHECK_FRAMES) {
        const median = [...frameMs].sort((a, b) => a - b)[CHECK_FRAMES >> 1];
        if (median > SLOW_FRAME_MS) return end("fail");
        checking = false;
        send({ type: "ready" }); // the canvas cross-fades over the SVG
      }
    }
    last = time;
    t += dt;

    const rest = ease((t - 5.5) / 1.5); // breathing fades in after the fill
    const breathe = Math.sin((t - 5.5) * ((Math.PI * 2) / 6)) * 0.035 * rest;
    const bt = burstAt < 0 ? -1 : t - burstAt;
    let fillSum = 0;
    layerMats.forEach(({ mat, rimMat, uniforms }, li) => {
      uniforms.uFill.value = fillOf(t, li);
      fillSum += uniforms.uFill.value;
      const fade = bt < 0 ? 1 : 1 - ease((bt - burstDelay(li)) / BURST_S);
      mat.opacity = 0.92 * fade;
      rimMat.opacity = fade;
    });
    glow.intensity = (fillSum / LAYERS.length) * 2.2 * (bt < 0 ? 1 : 1 - ease(bt / 0.6));
    crownMat.opacity = bt < 0 ? 1 : 1 - ease(bt / 0.6);
    crown.scale.setScalar(Math.max(0.001, bloomOf(t, 3)));

    for (const p of petals) {
      const { bud, bloom } = LAYERS[p.layer];
      p.mesh.rotation.x = bud + (bloom - bud) * bloomOf(t, p.layer) + breathe * (1 - p.layer * 0.2);
      const f = bt < 0 ? 0 : Math.max(0, bt - burstDelay(p.layer));
      if (f > 0) {
        const k = ease(f / BURST_S) * BURST_S; // fast start, slowing as it fades
        p.mesh.position.set(0, p.up * k, 0.08 - p.layer * 0.015 + p.out * k);
        p.mesh.rotation.y = p.sy * k;
        p.mesh.rotation.z = p.sz * k;
        p.mesh.rotation.x += p.sx * k;
        p.mesh.scale.setScalar(1 - 0.35 * ease(f / BURST_S));
      }
    }
    spin.rotation.y = t * 0.1; // slow turn
    r.render(scene, camera);
    if (bt > BURST_S + burstDelay(4) + 0.05) end("done");
  };
  r.setAnimationLoop(frame);

  const handle = (msg: ToWorker) => {
    if (disposed) return;
    if (msg.type === "run") {
      last = -1;
      t = msg.t / 1000;
      r.setAnimationLoop(msg.run ? frame : null); // one loop; stopped while the tab is hidden
    } else if (msg.type === "size") r.setSize(msg.size, msg.size, false);
    else if (msg.type === "burst") {
      if (checking) end("done"); // not shown yet: the SVG bursts alone
      else burstAt = t;
    }
  };

  return { dispose, handle };
}
