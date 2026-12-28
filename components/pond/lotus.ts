// Every lotus of the pond: one InstancedMesh per petal layer, plus stamens, seed pod and dew.
import {
  CapsuleGeometry, Color, CylinderGeometry, DoubleSide, Euler, Group, InstancedMesh, LatheGeometry, Matrix4,
  MeshPhysicalMaterial, PlaneGeometry, Quaternion, SphereGeometry, Vector2, Vector3,
} from "three";
import { clamp, col, rng, ss } from "./kit";

// Outer petals first. bend below zero lifts the tip, so each petal is a spoon. bud and bloom: tilt from upright.
const LAYERS = [
  { n: 8, len: 1.24, w: 0.8, cup: 0.62, bend: -0.16, bud: 0.2, bloom: 1.5, turn: 0.39, warm: 0 },
  { n: 8, len: 1.2, w: 0.82, cup: 0.72, bend: -0.24, bud: 0.17, bloom: 1.34, turn: 0, warm: 0.05 },
  { n: 8, len: 1.08, w: 0.76, cup: 0.8, bend: -0.28, bud: 0.14, bloom: 1.16, turn: 0.39, warm: 0.15 },
  { n: 7, len: 0.84, w: 0.6, cup: 0.86, bend: -0.28, bud: 0.1, bloom: 1.0, turn: 0.2, warm: 0.35 },
  { n: 5, len: 0.54, w: 0.4, cup: 0.86, bend: -0.24, bud: 0.05, bloom: 0.86, turn: 0, warm: 0.6 },
];
type Layer = (typeof LAYERS)[number];
const STAMENS = 120, SEEDS = 13, DEW = 12;

/** Half the outline's width, 0 to 1, base to tip. The open petal ends broad and round; the bud keeps a gentle point. */
const outline = (v: number, n: number, e: number) => {
  const [y, m, f] = v < 0.42 ? [(0.42 - v) / 0.42, 1.7, 0.57] : [(v - 0.42) / 0.58, n, e];
  return Math.pow(Math.max(0, 1 - Math.pow(y, m)), f);
};
const half = (v: number) => outline(v, 2.4, 0.5), pointed = (v: number) => outline(v, 1.6, 0.72);
function petalPoint(L: Layer, u: number, v: number): [number, number, number] {
  const w = half(v) * L.w * 0.5;
  // towards the tip the cup and the fold both ease off, or the petal looks sharp from the side
  const cross = -(1 - Math.sqrt(Math.max(0, 1 - u * u * 0.9))) * w * L.cup * 1.8 * (1 - 0.65 * ss(0.55, 1, v));
  const fold = v * v - 0.9 * Math.pow(Math.max(0, v - 0.55), 2);
  const ruffle = 0.012 * Math.sin(v * 17 + u * 2) * u * u * L.len;
  const rib = -0.006 * Math.cos(u * 26) * (1 - v) * half(v);
  return [u * w, v * L.len, cross + L.bend * L.len * fold + ruffle + rib + 0.012 * Math.pow(v, 9)];
}
/* The closed bud: every petal of a layer wrapped on one smooth, pointed shell, the layers nested and reaching higher
   inwards. Given in the petal's own space, so that the pose set() gives a closed petal puts it on the shell. */
const BUD = { width: 0.64, height: 1.22, reach: [0.8, 0.94, 1.02, 0.9, 0.7], inset: [1, 0.95, 0.9, 0.84, 0.76] };
function budPoint(L: Layer, li: number, u: number, v: number): [number, number, number] {
  const h = v * BUD.reach[li] * BUD.height, t = Math.min(1, h / BUD.height), off = 0.1 - li * 0.012;
  const wide = BUD.width * Math.pow(t + 0.03, 0.55) * Math.pow(1 - t, 0.85) * BUD.inset[li];
  const a = u * pointed(v) * (Math.PI / L.n) * 1.5; // wider than its share: neighbours overlap
  const r = wide * (1 + 0.05 * u + 0.07 * v * v * v * v); // one edge over the next, and the tip just free of the petals above
  const x = r * Math.sin(a), y = h, z = r * Math.cos(a) - off, cos = Math.cos(L.bud), sin = Math.sin(L.bud);
  return [x, y * cos + z * sin, -y * sin + z * cos];
}
function petalGeometry(L: Layer, across: number, along: number, li = -1) {
  const g = new PlaneGeometry(1, 1, across, along), p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const v = 0.5 - 0.5 * Math.cos((p.getY(i) + 0.5) * Math.PI); // rows bunch up at base and tip, where the outline turns fastest
    p.setXYZ(i, ...petalPoint(L, p.getX(i) * 2, v));
    uv.setY(i, v);
  }
  g.computeVertexNormals();
  if (li >= 0) {
    const shut = g.clone();
    const q = shut.attributes.position;
    for (let i = 0; i < p.count; i++) q.setXYZ(i, ...budPoint(L, li, (i % (across + 1)) / across * 2 - 1, uv.getY(i)));
    shut.computeVertexNormals();
    g.morphAttributes.position = [q];
    g.morphAttributes.normal = [shut.attributes.normal];
  }
  return g;
}

/** Cream at the heart, rose through the body, pink at the tip, with veins and a glow from the centre. */
function petalMaterial(dark: boolean, glow: { value: number }) {
  const mat = new MeshPhysicalMaterial({ side: DoubleSide, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.35, envMapIntensity: dark ? 0.95 : 0.85 });
  const uniforms = {
    uGlow: glow,
    uBase: { value: col("rose", "gold", 0.3).multiplyScalar(1.6) },
    uBody: { value: col("rose", "blush", dark ? 0.12 : 0.3).multiplyScalar(dark ? 1.4 : 1.35) },
    uTip: { value: dark ? col("blush", "rose", 0.15).multiplyScalar(1.25) : col("blush", "wine", 0.12) },
    uVein: { value: col("blush", "wine", 0.25) },
    uGold: { value: col("gold") },
  };
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec2 vP;varying float vShut;")
      .replace("#include <uv_vertex>", "#include <uv_vertex>\nvP = uv; vShut = 0.0;\n#ifdef USE_MORPHTARGETS\nvShut = morphTargetInfluences[0];\n#endif");
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec2 vP;varying float vShut;uniform vec3 uBase,uBody,uTip,uVein,uGold;uniform float uGlow;")
      .replace("vec4 diffuseColor = vec4( diffuse, opacity );", `
        float a = abs(vP.x - 0.5) * 2.0;
        vec3 pc = mix(uBase, uBody, smoothstep(0.1, 0.6, vP.y)); pc = mix(pc, uTip, smoothstep(0.55, 1.02, vP.y + a * a * 0.14));
        float vein = pow(0.5 + 0.5 * cos((vP.x - 0.5) * 95.0 / (0.55 + 0.45 * sin(vP.y * 3.14159))), 7.0) * (1.0 - smoothstep(0.5, 0.95, vP.y));
        pc = mix(pc, uVein, vein * 0.34 * (1.0 - vShut)); // squeezed into the bud they turn to hatching
        if (!gl_FrontFacing) pc = mix(pc, uTip, 0.45);
        vec4 diffuseColor = vec4(pc, opacity);`)
      .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
        float thin = pow(max(0.0, 1.0 - abs(dot(normal, normalize(vViewPosition)))), 3.0);
        totalEmissiveRadiance += pc * pc * 0.55 + pc * (0.07 + 0.35 * thin) + uGold * uGlow * (0.75 * pow(max(0.0, 1.0 - vP.y), 3.5) + 0.06 * thin);`);
  };
  return mat;
}

/** `count` lotuses. fine: petals smooth enough for a close view. budding: it starts as a closed bud (one lotus only). */
export function lotuses(count: number, dark: boolean, fine: boolean, budding = false) {
  const group = new Group(), glow = { value: 1 }, mat = petalMaterial(dark, glow);
  const add = <M extends InstancedMesh>(m: M) => {
    m.frustumCulled = false; // three culls by the first pose, and these move
    group.add(m);
    return m;
  };
  const layers = LAYERS.map((L, li) => {
    const m = add(new InstancedMesh(petalGeometry(L, fine ? 22 : 10, fine ? 40 : 16, budding ? li : -1), mat, L.n * count));
    if (budding) m.morphTargetInfluences = [0]; // InstancedMesh leaves this to us: one value for all its petals
    const r = rng(5), warm = new Color(1.12, 0.86, 0.5), c = new Color();
    for (let i = 0; i < L.n * count; i++) m.setColorAt(i, c.setScalar(0.92 + r() * 0.16).lerp(warm, L.warm));
    return m;
  });
  const gold = new MeshPhysicalMaterial({ color: col("gold"), roughness: 0.3, metalness: 0.55, emissive: col("gold"), emissiveIntensity: dark ? 0.5 : 0.25 });
  const water = new MeshPhysicalMaterial({ color: col("rose", "blush", 0.3), roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.02, transparent: true, opacity: 0.5, envMapIntensity: 1.8 });
  const profile = [[0, 0], [0.05, 0], [0.1, 0.1], [0.155, 0.21], [0.15, 0.235], [0.12, 0.24], [0, 0.235]].map(([x, y]) => new Vector2(x, y));
  const dew = add(new InstancedMesh(new SphereGeometry(1, 12, 8), water, DEW * count));
  const filaments = add(new InstancedMesh(new CylinderGeometry(0.006, 0.008, 0.36, fine ? 5 : 3).translate(0, 0.18, 0), gold, STAMENS * count));
  const anthers = add(new InstancedMesh(new CapsuleGeometry(0.015, 0.045, fine ? 3 : 1, fine ? 7 : 4).translate(0, 0.37, 0), gold, STAMENS * count));
  const pod = add(new InstancedMesh(new LatheGeometry(profile, fine ? 40 : 14), gold, count));
  const seeds = add(new InstancedMesh(new SphereGeometry(0.017, fine ? 10 : 5, fine ? 8 : 4), gold, SEEDS * count));

  const M = new Matrix4(), A = new Matrix4(), q = new Quaternion(), e = new Euler(0, 0, 0, "YXZ"), S = new Vector3(), P = new Vector3();
  /** Poses lotus k. open: 0 bud, 1 bloom, above 1 wider still. bloom under 1: still opening, petal by petal. lean: [x, z] towards. */
  function set(k: number, root: Matrix4, open: number, sway = 0, bloom = 1, lean = [0, 0]) {
    const r = rng(11 + k * 7);
    LAYERS.forEach((L, li) => {
      // outer layers first, each layer all round at once
      const open1 = bloom < 1 ? open * ss(li * 0.09, li * 0.09 + 0.52, bloom) : open;
      const o = clamp(open1 * 1.7 - li * 0.14 * Math.max(0, 1 - open1 * 0.4), 0, 1.7), k1 = o < 1 ? 1 - Math.pow(1 - o, 3) : o, k2 = Math.min(k1, 1);
      const shut = budding ? 1 - ss(0, 0.45, o) : 0, free = 1 - shut; // a closed petal keeps to the bud's shell
      if (budding) layers[li].morphTargetInfluences![0] = shut;
      for (let i = 0; i < L.n; i++) {
        let tilt = L.bud + (L.bloom - L.bud) * k2 + Math.max(0, k1 - 1) * 0.35 * (li / 4) + (r() - 0.5) * 0.14 * k2 + Math.sin(sway + i * 1.7 + li) * 0.012 * free;
        const yaw = L.turn + (i / L.n) * Math.PI * 2 + (r() - 0.5) * 0.12, size = 0.94 + r() * 0.12, off = 0.1 - li * 0.012;
        tilt += (Math.sin(yaw) * lean[0] + Math.cos(yaw) * lean[1]) * free;
        q.setFromEuler(e.set(tilt, yaw, (r() - 0.5) * 0.12 * free));
        M.compose(P.set(Math.sin(yaw) * off, 0, Math.cos(yaw) * off), q, S.setScalar(1 + (size - 1) * free)).premultiply(root);
        layers[li].setMatrixAt(k * L.n + i, M);
        if (li > 2 || i % 2 === 0) continue;
        const j = li * 4 + (i >> 1), d = 0.014 + ((j * 0.013) % 0.02); // a drop on every other outer petal
        const [x, y, z] = petalPoint(L, (((j * 0.61) % 1) - 0.5) * 0.9, 0.35 + ((j * 0.37) % 0.4));
        dew.setMatrixAt(k * DEW + j, M.multiply(A.makeScale(d * free, d * free, d * 0.6 * free).setPosition(x, y, z - d * 0.3)));
      }
    });
    const g = Math.max(0.01, ss(0.15, 0.7, open * ss(0, 0.6, bloom))); // nothing full-grown inside a closed bud
    for (let i = 0; i < STAMENS; i++) {
      const yaw = i * 2.39996, t = 0.22 + (i % 4) * 0.2 + (r() - 0.5) * 0.16;
      q.setFromEuler(e.set(t * (0.5 + 0.5 * g) + Math.sin(sway * 1.3 + i) * 0.02, yaw, 0));
      M.compose(P.set(Math.sin(yaw) * 0.08, 0.02, Math.cos(yaw) * 0.08), q, S.setScalar(g * (0.85 + r() * 0.35))).premultiply(root);
      filaments.setMatrixAt(k * STAMENS + i, M);
      anthers.setMatrixAt(k * STAMENS + i, M);
    }
    pod.setMatrixAt(k, A.makeScale(g, g, g).premultiply(root));
    for (let i = 0; i < SEEDS; i++) {
      const d = i ? (i < 5 ? 0.05 : 0.105) : 0, a = i < 5 ? i * 1.571 : (i - 5) * 0.785 + 0.3;
      seeds.setMatrixAt(k * SEEDS + i, M.makeTranslation(Math.cos(a) * d, 0.238, Math.sin(a) * d).premultiply(A));
    }
    [...layers, dew, filaments, anthers, pod, seeds].forEach((m) => (m.instanceMatrix.needsUpdate = true));
  }
  return { group, set, glow };
}
