// The only file that imports three. It runs in a Web Worker on an OffscreenCanvas (started by
// lotus-host.ts), so three's evaluation, shader compiles and rendering never block the main thread.
// Timeline (seconds from "ready", same as the SVG lotus in app/globals.css): bloom 0-2.5, fill 2.5-5.5,
// then rest. On request, the burst (1s): petals fly onto their own elliptical orbits around a glowing
// pearl. The orbit angle then follows the landing stage's scroll progress ("progress"), plus a slow drift.
import {
  CanvasTexture,
  Color,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  Euler,
  Group,
  HemisphereLight,
  InstancedMesh,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  Scene,
  SphereGeometry,
  Sprite,
  SpriteMaterial,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from "three";

export type ToWorker =
  | { type: "init"; canvas: OffscreenCanvas; size: number; zoom: number; room: number; dpr: number; colours: Record<string, string> }
  | { type: "size"; size: number; zoom: number; room: number }
  | { type: "progress"; p: number }
  | { type: "colours"; colours: Record<string, string> }
  | { type: "pointer"; x: number; y: number; r: number; active: boolean; hold: boolean } // canvas NDC; r: clamp radius
  | { type: "run"; run: boolean }
  | { type: "burst" }
  | { type: "dispose" };
export type FromWorker = { type: "ready" } | { type: "fail" } | { type: "pearl"; x: number; y: number; d: number }; // pearl: its screen centre and core diameter, canvas CSS px

const scope = self as unknown as Worker & { close(): void };
const send = (msg: FromWorker) => scope.postMessage(msg);

const CHECK_FRAMES = 12; // drawn invisibly behind the pulsing ring
const SLOW_FRAME_MS = 24; // median frame interval above this (~42fps) counts as a low-power device
const OUT_S = 1.0; // burst
const TURNS = 1.25; // orbit turns across the landing stage
const CENTRE = new Vector3(0, 0.45, 0); // the pearl; the petals orbit it
const Y = new Vector3(0, 1, 0);

// Outside in, like the pink reference lotus: broad base petals lying nearly flat, large cupped,
// mid upright, tall inner nearly closed, centre bud. Tilts are radians away from upright (bud -> bloom);
// bend > 0 curls the tip out, < 0 curves it in. Each layer is offset half a step (turn).
const LAYERS = [
  { n: 4, len: 1.0, width: 0.8, cup: 0.32, bend: 0.14, bud: 0.3, bloom: 1.36, turn: Math.PI / 4 },
  { n: 6, len: 1.05, width: 0.74, cup: 0.5, bend: 0.06, bud: 0.22, bloom: 0.98, turn: 0 },
  { n: 6, len: 0.92, width: 0.68, cup: 0.6, bend: -0.04, bud: 0.15, bloom: 0.6, turn: Math.PI / 6 },
  { n: 5, len: 0.78, width: 0.62, cup: 0.66, bend: -0.1, bud: 0.08, bloom: 0.3, turn: 0 },
  { n: 3, len: 0.42, width: 0.46, cup: 0.6, bend: -0.12, bud: 0.03, bloom: 0.1, turn: Math.PI / 3 },
] as const;

// Superellipse half-width (0 to 1): widest at 40% of the length, a narrow rounded base and a rounded,
// softly pointed tip (exponent under 2 points it a little; 2 would be a plain ellipse).
const WIDEST = 0.4;
function halfWidth(v: number) {
  const [y, n] = v < WIDEST ? [(WIDEST - v) / WIDEST, 1.5] : [(v - WIDEST) / (1 - WIDEST), 1.9];
  return Math.pow(Math.max(0, 1 - Math.pow(y, n)), 1 / n);
}

// A smooth ovate petal in its own space: base at the origin, length along +Y, the cup's hollow facing
// -Z (the centre), the lengthwise bend along Z. uv.x runs across, uv.y base to tip (the fill shader).
// 24 segments along, 12 across; smooth vertex normals.
function petalPoint({ len, width, cup, bend }: (typeof LAYERS)[number], u: number, v: number): [number, number, number] {
  const w = halfWidth(v) * width * 0.5;
  const cross = -(1 - Math.sqrt(Math.max(0, 1 - u * u * 0.85))) * w * cup * 1.6 * (1 - 0.35 * v); // round cup, flatter at the tip
  return [u * w, v * len, cross + bend * len * v * v];
}

function petalGeometry(layer: (typeof LAYERS)[number]) {
  const g = new PlaneGeometry(1, 1, 12, 24);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setXYZ(i, ...petalPoint(layer, p.getX(i) * 2, p.getY(i) + 0.5));
  g.computeVertexNormals();
  return g;
}

const ease = (t: number) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3);
const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(Math.max((x - a) / (b - a), 0), 1);
  return t * t * (3 - 2 * t);
};
const bloomOf = (t: number, layer: number) => ease((t - layer * 0.2) / 1.7);
const fillOf = (t: number, layer: number) => ease((t - 2.5 - layer * 0.45) / 1.2);
const rnd = (a: number, b: number) => a + Math.random() * (b - a);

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

function createLotus({ canvas, size, zoom, room, dpr, colours }: Extract<ToWorker, { type: "init" }>) {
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

  const keep = <T extends { dispose(): void }>(d: T) => (disposables.push(d), d);

  // The canvas is a viewport-sized square (room for the orbit); zoom keeps the lotus the size of its box.
  const scene = new Scene();
  const camera = new PerspectiveCamera(34, 1, 0.1, 40);
  camera.position.set(0, 3.7, 6.2);
  camera.lookAt(0, 0.12, 0);
  const setZoom = (z: number) => {
    camera.zoom = z;
    camera.updateProjectionMatrix();
  };
  setZoom(zoom);
  let cssSize = size;
  // Soft light: no hard speculars (satin roughness), a gentle rim from behind. Colours: paint() below.
  const hemi = new HemisphereLight(0, 0, 1.15);
  const key = new DirectionalLight(0, 1.9);
  key.position.set(1.2, 3.5, 5); // frontal enough to reach the undersides of the near petals
  const rim = new DirectionalLight(0, 1.0);
  rim.position.set(-2.5, 2, -4);
  const glow = new PointLight(0, 0, 1.8, 2); // warm centre: grows with the fill, then the pearl
  glow.position.copy(CENTRE);
  scene.add(hemi, key, rim, glow);

  const spin = new Group();
  scene.add(spin);

  // Petals: opaque (depth write on: no sorting seams between overlapping petals). One material per layer
  // (its own fill progress), one mesh per petal with its own orbit.
  // centre: this petal's own lagging copy of the pearl position; follow: its lag rate (per second)
  type Petal = { mesh: Mesh; arm: number; layer: number; a: number; b: number; tilt: Euler; phase: number; speed: number; sx: number; sy: number; sz: number; centre: Vector3; follow: number };
  const petals: Petal[] = [];
  const pearlAt = CENTRE.clone(); // where the pearl is drawn (it follows the pointer)
  const rimShared = { uTipFrom: { value: 0.6 }, uRimAmt: { value: 0 } };
  const layerMats = LAYERS.map((layer, li) => {
    const geo = keep(petalGeometry(layer));
    const mat = keep(new MeshStandardMaterial({ roughness: 0.6, metalness: 0, side: DoubleSide }));
    // bud colour before the fill; then base → body → tip (theme --lotus-*); a gold rim near the pearl in orbit
    const uniforms = { uFill: { value: 0 }, uTipFrom: rimShared.uTipFrom, uRimAmt: rimShared.uRimAmt, uCentre: { value: pearlAt }, uRim: { value: new Color() }, uBud: { value: new Color() }, uSheen: { value: new Color() }, uBase: { value: new Color() }, uBody: { value: new Color() }, uTip: { value: new Color() } };
    // Fill: a colour front rises from base (uv.y 0) to tip; base-to-tip pink with a soft midrib streak.
    // Softness on opaque petals: fresnel brightening toward the sheen colour at grazing angles; nearer = brighter.
    mat.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms);
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nvarying vec2 vPetal;\nvarying vec3 vWorld;")
        .replace("#include <uv_vertex>", "#include <uv_vertex>\nvPetal = uv;")
        .replace("#include <project_vertex>", "#include <project_vertex>\nvWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;");
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying vec2 vPetal;\nuniform float uFill, uTipFrom, uRimAmt;\nuniform vec3 uCentre, uRim, uBud, uSheen, uBase, uBody, uTip;\nvarying vec3 vWorld;")
        .replace(
          "vec4 diffuseColor = vec4( diffuse, opacity );",
          `float unfilled = smoothstep(uFill * 1.15 - 0.15, uFill * 1.15, vPetal.y);
          vec3 pink = mix(uBase, uBody, smoothstep(0.0, uTipFrom * 0.75, vPetal.y));
          pink = mix(pink, uTip, smoothstep(uTipFrom * 0.8, 1.0, vPetal.y));
          float vein = 1.0 - smoothstep(0.0, 0.09, abs(vPetal.x - 0.5));
          pink = mix(pink, uBase * 0.85, 0.5 * vein * (1.0 - vPetal.y * 0.75));
          vec4 diffuseColor = vec4(mix(pink, uBud, unfilled), opacity);`,
        )
        .replace(
          "#include <normal_fragment_maps>",
          `#include <normal_fragment_maps>
          float fresnel = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 2.0);
          diffuseColor.rgb = mix(diffuseColor.rgb, uSheen, 0.18 * fresnel);
          diffuseColor.rgb *= 0.86 + 0.22 * smoothstep(10.0, 5.0, vViewPosition.z);
          // gold light on the grazing edges of petals passing the pearl (a light, not an outline)
          float rimK = uRimAmt * fresnel * (1.0 - smoothstep(0.3, 1.0, distance(vWorld, uCentre)));`,
        )
        // translucency: petals pass some light through, so no side goes dark
        .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * 0.22 + uRim * rimK * 0.9;");
    };
    for (let i = 0; i < layer.n; i++) {
      const arm = new Group();
      const angle = layer.turn + (i / layer.n) * Math.PI * 2;
      arm.rotation.y = angle;
      const mesh = new Mesh(geo, mat);
      mesh.position.z = 0.08 - li * 0.015;
      arm.add(mesh);
      spin.add(arm);
      // Its own ellipse around the pearl, starting on the petal's own side so the burst flies outward.
      const a = rnd(1.3, 2.3) - li * 0.08;
      const b = a * rnd(0.35, 0.7);
      const phase = Math.atan2(Math.cos(angle) / b, Math.sin(angle) / a) + rnd(-0.3, 0.3);
      petals.push({ mesh, arm: angle, layer: li, a, b, tilt: new Euler(rnd(-0.45, 0.45), 0, rnd(-0.35, 0.35)), phase, speed: rnd(0.85, 1.15), sx: rnd(-1.2, 1.2), sy: rnd(-1, 1), sz: rnd(-1.2, 1.2), centre: CENTRE.clone(), follow: rnd(1.5, 5) });
    }
    return { uniforms };
  });

  // Stamen crown: a ring of thin filaments with small anthers around the bud; grows as it opens.
  // Not metallic: without an environment map, metal renders near black.
  const crownMat = keep(new MeshStandardMaterial({ roughness: 0.45, transparent: true })); // the seed pod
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

  // The pearl, the anchor the petals orbit: a smooth sphere inside a soft radial glow sprite, drawn in code.
  const css = (c: Color, a: number) => {
    const o = { r: 0, g: 0, b: 0 };
    c.getRGB(o, SRGBColorSpace);
    return `rgba(${Math.round(o.r * 255)},${Math.round(o.g * 255)},${Math.round(o.b * 255)},${a})`;
  };
  const tex = new OffscreenCanvas(128, 128);
  const g2 = tex.getContext("2d")!;
  const pearlTex = keep(new CanvasTexture(tex));
  pearlTex.colorSpace = SRGBColorSpace;
  const pearlMat = keep(new SpriteMaterial({ map: pearlTex, transparent: true, depthWrite: false, opacity: 0 }));
  const pearlSprite = new Sprite(pearlMat);
  pearlSprite.position.copy(CENTRE);
  const orbMat = keep(new MeshStandardMaterial({ emissiveIntensity: 0.55, roughness: 0.35, transparent: true, opacity: 0 }));
  const orb = new Mesh(keep(new SphereGeometry(0.11, 32, 24)), orbMat);
  orb.position.copy(CENTRE);
  scene.add(pearlSprite, orb);

  // All colours come from the theme (--lotus-* in app/globals.css); repainted live when the theme changes.
  const paint = (c: Record<string, string>) => {
    const col = (name: string) => new Color(c[name]);
    const lift = parseFloat(c.lift) || 1; // dark theme: brighter key and rim so the dark petals don't sink
    hemi.color.copy(col("light"));
    hemi.groundColor.copy(col("light"));
    key.color.copy(col("light"));
    key.intensity = 1.9 * lift;
    rim.color.copy(col("sheen"));
    rim.intensity = 1.0 * lift;
    glow.color.copy(col("pearl"));
    rimShared.uTipFrom.value = parseFloat(c["tip-from"]) || 0.6;
    layerMats.forEach(({ uniforms }) => {
      uniforms.uBud.value.copy(col("bud"));
      uniforms.uSheen.value.copy(col("sheen"));
      uniforms.uBase.value.copy(col("base"));
      uniforms.uBody.value.copy(col("body"));
      uniforms.uTip.value.copy(col("tip"));
      uniforms.uRim.value.copy(col("rim"));
    });
    crownMat.color.copy(col("pod"));
    orbMat.color.copy(col("pearl"));
    orbMat.emissive.copy(col("glow"));
    g2.clearRect(0, 0, 128, 128);
    const grad = g2.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, css(col("pearl"), 1));
    grad.addColorStop(0.25, css(col("glow"), 0.8));
    grad.addColorStop(0.6, css(col("glow"), 0.3));
    grad.addColorStop(1, css(col("glow"), 0));
    g2.fillStyle = grad;
    g2.fillRect(0, 0, 128, 128);
    pearlTex.needsUpdate = true;
  };
  paint(colours);

  // Clock: real time since "ready" (rendering may pause; the timeline doesn't). Before that, the bud.
  let readyAt = -1;
  let burstAt = -1;
  let progress = 0; // landing stage scroll progress, 0 to 1
  let orbitScale = room; // smaller orbits on narrow screens
  const frameMs: number[] = [];
  let last = -1;
  const rest = new Vector3();
  const orbit = new Vector3();

  // Interactive pearl (docs/Motion.md): a damped spring toward the pointer projected onto the plane
  // through the pearl's rest point, facing the camera; glow grows near the pointer; a hold tightens the orbits.
  let ptr: Extract<ToWorker, { type: "pointer" }> = { type: "pointer", x: 0, y: 0, r: 0, active: false, hold: false };
  const pearlPos = CENTRE.clone();
  const pearlVel = new Vector3();
  const target = new Vector3();
  const aim = new Vector3();
  const look = new Vector3();
  const home = new Vector3();
  const frozen = CENTRE.clone(); // the follow target, frozen at 0.48
  const centreSpin = new Vector3();
  let near = 0;
  let held = 0;
  let prev = -1;
  const toPlane = (x: number, y: number, out: Vector3) => {
    out.set(x, y, 0.5).unproject(camera).sub(camera.position).normalize();
    camera.getWorldDirection(look);
    return out.multiplyScalar(look.dot(aim.copy(CENTRE).sub(camera.position)) / look.dot(out)).add(camera.position);
  };

  const frame = (time: number) => {
    try {
      draw(time);
    } catch {
      fail();
    }
  };
  const draw = (time: number) => {
    if (readyAt < 0 && last >= 0) {
      frameMs.push(time - last);
      if (frameMs.length === CHECK_FRAMES) {
        const median = [...frameMs].sort((a, b) => a - b)[CHECK_FRAMES >> 1];
        if (median > SLOW_FRAME_MS) return fail();
        readyAt = time;
        send({ type: "ready" }); // the canvas fades in and the sequence starts
      }
    }
    last = time;
    const t = readyAt < 0 ? 0 : (time - readyAt) / 1000;
    const bt = burstAt < 0 ? -1 : t - burstAt;
    const burst = bt < 0 ? 0 : ease(bt / OUT_S);

    const settle = ease((t - 5.5) / 1.5); // breathing fades in after the fill
    const breathe = Math.sin((t - 5.5) * ((Math.PI * 2) / 6)) * 0.035 * settle * (1 - burst);
    let fillSum = 0;
    layerMats.forEach(({ uniforms }, li) => {
      // a burst before the fill has ended completes it in 0.4s (the prompt comes at 2.5s, mid-fill)
      uniforms.uFill.value = Math.max(fillOf(t, li), bt < 0 ? 0 : ease(bt / 0.4));
      fillSum += uniforms.uFill.value;
    });
    crownMat.opacity = 1 - ease(Math.max(bt, 0) / 0.5);
    crown.visible = crownMat.opacity > 0;
    crown.scale.setScalar(Math.max(0.001, bloomOf(t, 3)));
    // in with the burst (0.6s); out 0.5 to 0.56 while the DOM pearl takes over on the same spot (pearl-burst.ts)
    const pearlIn = bt < 0 ? 0 : ease(bt / 0.6) * (1 - smooth(0.5, 0.56, progress));
    const pulse = 1 + 0.06 * Math.sin((t * Math.PI * 2) / 4); // very slow, 4s

    // follow: live from the burst until 0.48 of the stage; then the target freezes where the cursor left it
    const dt = prev < 0 ? 0 : Math.min(0.05, (time - prev) / 1000);
    prev = time;
    const live = bt >= 0 && progress < 0.48 ? 1 : 0;
    const on = ptr.active && live > 0;
    if (live) target.copy(CENTRE);
    else target.copy(frozen);
    if (on) {
      home.copy(CENTRE).project(camera); // the rest point in NDC
      let dx = ptr.x - home.x;
      let dy = ptr.y - home.y;
      const k = Math.min(1, ptr.r / Math.max(1e-6, Math.hypot(dx, dy)));
      [dx, dy] = [dx * k, dy * k];
      toPlane(home.x + dx, home.y + dy, target);
    }
    if (live) frozen.copy(target);
    // damped spring, about 0.7 critical: smooth, slightly springy
    pearlVel.addScaledVector(target.sub(pearlPos), 60 * dt).multiplyScalar(Math.max(0, 1 - 11 * dt));
    pearlPos.addScaledVector(pearlVel, dt);
    pearlAt.copy(pearlPos);
    const nearTo = on ? live * (1 - smooth(0.15, 1.2, toPlane(ptr.x, ptr.y, aim).distanceTo(pearlAt))) : 0;
    near += (nearTo - near) * (1 - Math.exp(-6 * dt));
    held += ((on && ptr.hold ? live : 0) - held) * (1 - Math.exp(-7 * dt));

    pearlMat.opacity = orbMat.opacity = pearlIn;
    rimShared.uRimAmt.value = pearlIn;
    pearlSprite.visible = orb.visible = pearlIn > 0;
    pearlSprite.position.copy(pearlAt);
    orb.position.copy(pearlAt);
    glow.position.copy(pearlAt);
    pearlSprite.scale.setScalar(0.85 * pulse * (1 + 0.35 * near + 0.12 * held));
    orb.scale.setScalar(0.97 + 0.03 * pulse);
    orbMat.emissiveIntensity = 0.55 * (1 + 0.6 * near + 0.5 * held);
    glow.intensity = (fillSum / LAYERS.length) * 1.1 * (1 - burst) + (0.9 + 0.6 * near + 0.4 * held) * pearlIn;

    const widen = orbitScale * (1 + 1.3 * smooth(0.5, 1, progress)) * (1 - 0.15 * held); // second half: orbits widen; a hold tightens them
    const spinA = t * 0.1; // slow turn
    const drift = Math.max(bt, 0) * 0.05; // idle: alive when scrolling stops
    for (const p of petals) {
      const { bud, bloom } = LAYERS[p.layer];
      const k = bt < 0 ? 0 : ease((bt - Math.min(p.layer, 3) * 0.05) / OUT_S);
      const tilt = bud + (bloom - bud) * bloomOf(t, p.layer) + breathe * (1 - p.layer * 0.2);
      rest.set(0, 0, 0.08 - p.layer * 0.015);
      // this petal's own lagging pearl (the swirl), into spin space
      p.centre.lerp(pearlPos, 1 - Math.exp(-p.follow * dt));
      centreSpin.copy(p.centre).applyAxisAngle(Y, -spinA);
      if (k > 0) {
        // the ellipse in spin space, around the pearl, then into this petal's arm space
        const theta = p.phase + p.speed * (progress * TURNS * Math.PI * 2 + drift);
        orbit.set(p.a * widen * Math.cos(theta), 0, p.b * widen * Math.sin(theta)).applyEuler(p.tilt).add(centreSpin).applyAxisAngle(Y, -p.arm);
        rest.lerp(orbit, k);
      }
      p.mesh.position.copy(rest);
      const tumble = k + drift * 2 + progress * 3; // slow tumble while orbiting
      p.mesh.rotation.set(tilt + p.sx * tumble, p.sy * tumble, p.sz * tumble);
      p.mesh.scale.setScalar(1 - 0.25 * k);
    }
    spin.rotation.y = spinA;
    r.render(scene, camera);
    if (bt >= 0 && progress < 0.75) {
      // where the pearl is on screen, for the DOM pearl that descends to the portrait
      home.copy(pearlAt).project(camera);
      aim.copy(pearlAt).setX(pearlAt.x + 0.11).project(camera); // the sphere's radius, to the right
      send({ type: "pearl", x: ((home.x + 1) / 2) * cssSize, y: ((1 - home.y) / 2) * cssSize, d: Math.abs(aim.x - home.x) * cssSize });
    }
  };
  r.setAnimationLoop(frame);

  const handle = (msg: ToWorker) => {
    if (disposed) return;
    if (msg.type === "run") {
      last = prev = -1;
      r.setAnimationLoop(msg.run ? frame : null); // one loop; stopped while hidden or faded out
    } else if (msg.type === "size") {
      r.setSize(msg.size, msg.size, false);
      setZoom(msg.zoom);
      cssSize = msg.size;
      orbitScale = msg.room;
    } else if (msg.type === "progress") progress = msg.p;
    else if (msg.type === "colours") paint(msg.colours);
    else if (msg.type === "pointer") ptr = msg;
    else if (msg.type === "burst" && readyAt >= 0 && burstAt < 0) burstAt = (performance.now() - readyAt) / 1000;
  };

  return { dispose, handle };
}
