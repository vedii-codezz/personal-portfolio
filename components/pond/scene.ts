// One continuous take: an alpona settles on dark water, sinks, rebuilds itself below, and resurfaces.
import {
  AdditiveBlending, BufferAttribute, BufferGeometry, DirectionalLight, DoubleSide, Euler, Fog, InstancedMesh, Matrix4, MeshPhysicalMaterial,
  NormalBlending, PerspectiveCamera, Plane, Points, PointsMaterial, Quaternion, Raycaster, RingGeometry, Scene, Sprite, SpriteMaterial, Vector3,
  type Mesh, type Texture,
} from "three";
import { covers, plates, shafts, stem, stemMaterial, story } from "./depths";
import { createGrains } from "./grains";
import { clamp, col, free, glowTexture, rail, rng, ss, type Ctx } from "./kit";
import { lotuses } from "./lotus";
import type { Words } from "./protocol";
import { alpona, balance, garlands, toran, writing } from "./shapes";
import { cameraStops, grainSpots, heart } from "./stage";
import { createWater } from "./water";
import { wordMesh } from "./words";

/** The other lotuses: [x, z, size] on the water, and tall ones at the edges, [x, height, z, size, open]. */
const AROUND = [[-4.2, -3.8, 0.55], [4.6, -4.2, 0.62], [-1.9, -6.2, 0.6], [5.6, -6.8, 0.7], [-6.2, -6.4, 0.75], [2.1, -8.4, 0.6], [-7.4, -3.2, 0.6]];
const TALL = [[-4.15, 1.15, -1.9, 0.5, 0.42], [-3.75, 0.62, -1.2, 0.42, 0], [-4.7, 1.75, -2.6, 0.46, 0.02], [4.5, 1.5, -1.9, 0.6, 0.5], [3.95, 1.85, -2.5, 0.42, 0], [4.75, 0.75, -1.1, 0.55, 0.75]];
/** Leaves that stand up out of the water: [x, z, size, height, lean]. */
const LEAVES = [[-4.9, -2.2, 0.75, 0.95, 0.5], [-4.4, -1.0, 0.55, 0.3, 0.35], [5.0, -2.4, 0.85, 1.05, -0.5], [4.5, -0.7, 0.5, 0.35, -0.4]];

/** Pads: discs with a notch, slightly dished, with radial veins. */
function createPads(ctx: Ctx, cam: PerspectiveCamera, list: number[][]) {
  const geometry = new RingGeometry(0.02, 1, 90, 10, 0.13, Math.PI * 2 - 0.26).rotateX(-Math.PI / 2), p = geometry.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), d = Math.hypot(x, z), a = Math.atan2(z, x);
    p.setY(i, 0.09 * Math.pow(d, 5) + 0.012 * Math.sin(a * 5) * d * d - 0.007 * Math.pow(Math.abs(Math.cos(a * 9)), 14) * d);
  }
  geometry.computeVertexNormals();
  const color = ctx.dark ? col("rust", "maroon", 0.25) : col("rust", "tan", 0.35);
  const mesh = new InstancedMesh(geometry, new MeshPhysicalMaterial({ color, roughness: 0.38, clearcoat: 0.6, clearcoatRoughness: 0.25, side: DoubleSide, envMapIntensity: 0.7 }), list.length);
  mesh.receiveShadow = !ctx.mobile;
  mesh.frustumCulled = false;
  const M = new Matrix4(), q = new Quaternion(), e = new Euler(), P = new Vector3(), S = new Vector3();
  const update = (time: number) => {
    list.forEach(([x, z, s, up = 0, lean = 0], i) => {
      e.set(Math.sin(time * 0.5 + i) * 0.012 + up * 0.35, up ? 0 : i * 2.1, Math.cos(time * 0.4 + i * 2) * 0.012 + lean);
      const y = up || cam.position.y > 0 ? up + 0.022 + (i % 5) * 0.004 : -0.03; // seen from below, they hang under the surface
      mesh.setMatrixAt(i, M.compose(P.set(x, y, z), q.setFromEuler(e), S.setScalar(s)));
    });
    mesh.instanceMatrix.needsUpdate = true;
  };
  return { mesh, update };
}

export function createPond(ctx: Ctx, words: Words, environment: Texture) {
  const { renderer, dark, mobile } = ctx, r = rng(4), scene = new Scene(), cam = new PerspectiveCamera(36, 1, 0.05, 60), home = heart(mobile);
  const bg = col(dark ? "maroon" : "rose"), fog = new Fog(bg, 7, 21);
  scene.background = bg;
  scene.fog = fog;
  scene.environment = environment;
  const key = new DirectionalLight(col("rose"), dark ? 2.6 : 2.4), rim = new DirectionalLight(col("gold"), dark ? 3.4 : 1.6);
  key.position.set(-3, 5, 2.5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 12 });
  key.shadow.bias = -0.0008;
  key.shadow.normalBias = 0.02;
  rim.position.set(3, 2.2, -5);
  scene.add(key, rim);

  // The main lotus, fine and shadowed, then the others. Narrow screens have no room for the tall ones beside the name.
  const main = lotuses(1, dark, !mobile), tall = mobile ? [] : TALL;
  main.group.traverse((o) => (o.castShadow = o.receiveShadow = !mobile));
  const root = new Matrix4().compose(new Vector3(home.x, 0.08, home.z), new Quaternion().setFromEuler(new Euler(0.4, 0, 0)), new Vector3().setScalar(home.size));
  const others = lotuses(AROUND.length + tall.length, dark, false);
  const pose = (x: number, y: number, z: number, s: number, turn: number, lean: number) =>
    new Matrix4().compose(new Vector3(x, y, z), new Quaternion().setFromEuler(new Euler(0.3, turn, lean)), new Vector3().setScalar(s));
  AROUND.forEach(([x, z, s], i) => others.set(i, pose(x, 0.05, z, s, (i + 1) * 1.3, 0), 0.4 + r() * 0.5));
  tall.forEach(([x, y, z, s, open], i) => others.set(AROUND.length + i, pose(x, y, z, s, 0, x < 0 ? -0.3 : 0.3), open));
  const pads = createPads(ctx, cam, [
    [home.x, home.z, 0.75],
    ...(mobile ? [] : LEAVES),
    ...Array.from({ length: mobile ? 9 : 26 }, () => { const a = r() * 6.28, d = 3.5 + r() * 8; return [Math.cos(a) * d, -Math.abs(Math.sin(a) * d) - 3.2, 0.4 + r() * 0.6]; }),
  ]);
  scene.add(main.group, others.group, pads.mesh);

  // The name, standing on the water behind the lotus. The real <h1> stays in the page for readers.
  const width = mobile ? 2.5 : 6.7, name = wordMesh(words.name, width / words.name.width, col(dark ? "rose" : "maroon"));
  name.position.set(0, mobile ? 1.35 : 1.46, -1.9);
  name.renderOrder = 1;

  // Haze behind the name, drifting pollen above and below.
  const spot = glowTexture(), blending = dark ? AdditiveBlending : NormalBlending;
  const haze = new Sprite(new SpriteMaterial({ map: spot, color: col("gold"), opacity: 0.45, transparent: true, depthWrite: false, fog: false, blending }));
  haze.scale.set(17, 7, 1);
  haze.position.set(0, 0, -9);
  const specks = new Float32Array((mobile ? 90 : 220) * 3);
  for (let i = 0; i < specks.length; i += 3) specks.set([(r() - 0.5) * 11, r() * 3.6 - (i % 2 ? 6.6 : 0), (r() - 0.6) * 9], i);
  const pollen = new Points(new BufferGeometry().setAttribute("position", new BufferAttribute(specks, 3)), new PointsMaterial({ map: spot, color: col(dark ? "gold" : "rust"), size: 0.07, transparent: true, depthWrite: false, opacity: dark ? 0.9 : 0.55, blending }));
  scene.add(name, haze, pollen);

  const green = stemMaterial(dark), stems = [stem(green, home.x, home.z, 0.045, 0.9, 0.12, 3)];
  AROUND.forEach(([x, z, s]) => stems.push(stem(green, x, z, 0.045 * s + 0.01, (r() - 0.5) * 2, 0.07)));
  tall.forEach(([x, y, z, s]) => stems.push(stem(green, x, z, 0.045 * s + 0.01, (r() - 0.5) * 2, y + 0.02)));
  if (!mobile) LEAVES.forEach(([x, z, , up]) => stems.push(stem(green, x, z, 0.017, (r() - 0.5) * 2.4, up + 0.015)));
  const light = shafts(dark, r), shots = covers(ctx), blooms = story(ctx, green);
  const hung = garlands(words.stack.map((g) => g.items.length), mobile), tools = plates(ctx, hung, words.stack);
  blooms.reset();
  scene.add(...stems, light.group, shots.group, blooms.group, tools.group);

  const spots = grainSpots(mobile);
  const grains = createGrains(ctx, [
    { shape: alpona(), at: spots[0], swing: 0.08 },
    { shape: balance(), at: spots[1], turn: 0.5, swing: 0.08 },
    ...words.dates.map((d, i) => ({ shape: mobile ? writing(d, 2.45, d.height > 420 ? 1.62 : 1) : writing(d, 4.2, 1.25), at: spots[2 + i], swing: 0.03 })),
    { shape: toran(hung), at: spots[5] },
    { shape: alpona(), at: spots[6], turn: 0.6, swing: 0.08 },
  ], words);
  const water = createWater(ctx, cam);
  scene.add(grains.group, water.mesh);

  let go = rail(cam, cameraStops(ctx), ctx);
  const ray = new Raycaster(), surface = new Plane(new Vector3(0, 1, 0), 0);
  const hit = new Vector3(), last = { x: 0, z: 0, at: -9 };
  let drawnOpen = -9;

  /** Rings: where the first grains land, under the pointer, and one from the lotus now and then. Returns the pointer's place. */
  function ripple(time: number, intro: number) {
    ray.setFromCamera(ctx.ndc, cam);
    const at = ctx.hover && ray.ray.intersectPlane(surface, hit) && hit.length() < 9 ? hit : null, since = time - last.at;
    const ring = (x: number, z: number) => { water.ring(x, z, time); last.at = time; };
    if (at && ctx.moved && since > 0.13 && Math.hypot(at.x - last.x, at.z - last.z) > 0.16) {
      ring(at.x, at.z);
      Object.assign(last, { x: at.x, z: at.z });
    } else if (intro > 0.12 && intro < 1) {
      if (since > 0.3) ring(home.x + Math.cos(time * 7) * (1.2 + 1.5 * intro), home.z + Math.sin(time * 7) * (1.2 + 1.5 * intro));
    } else if (since > 3.6) ring(home.x, home.z);
    return at;
  }

  return {
    scene, cam,
    addCovers: shots.add,
    resize() {
      cam.aspect = ctx.w / ctx.h;
      go = rail(cam, cameraStops(ctx), ctx);
      name.scale.setScalar(mobile ? 0.9 * clamp(cam.aspect / 0.46, 0.9, 1.25) : Math.min(1, cam.aspect / 1.55));
      water.resize();
    },
    /** t: the stop, in between while travelling. intro: 0 to 1, the first pour. */
    draw(t: number, time: number, intro: number) {
      const target = go(t, ctx.px, ctx.py), above = cam.position.y > 0;
      const open = 0.12 + 0.62 * ss(0, 1, intro) + 0.55 * ss(5.2, 6, t); // the lotus opens with the pour, and wider at Contact
      main.group.visible = others.group.visible = above;
      main.glow.value = others.glow.value = 0.7 + 0.5 * ss(0.3, 1, intro) + 0.08 * Math.sin(time * 1.1);
      if (above) main.set(0, root, open, time * 0.8);
      if (Math.abs(open - drawnOpen) > 0.004) {
        renderer.shadowMap.needsUpdate = true; // only when it opens: its sway is too small to show in the shadow
        drawnOpen = open;
      }
      blooms.group.visible = !above && t > 1.3 && t < 4.8;
      if (blooms.group.visible) blooms.update(t, time);
      tools.group.visible = !above && t > 4.3;
      if (tools.group.visible) tools.update(t, time);
      shots.group.visible = !above && t < 1.8;
      shots.update(time);
      pads.mesh.visible = above || t < 1.8 || t > 5.4; // not behind the stack's heading
      if (pads.mesh.visible) pads.update(time);
      haze.visible = above && !mobile;
      name.visible = above && t < 0.9;
      name.material.opacity = ss(0.25, 0.8, intro) * (1 - ss(0.25, 0.5, t));
      const far = cam.position.distanceTo(target);
      fog.near = above ? 8 : Math.max(mobile ? 8 : 5, t > 1.5 ? far + 0.8 : 0);
      fog.far = above ? 22 : fog.near + (mobile ? 13 : 10);
      light.group.visible = !above;
      light.group.position.y = (cam.position.y + 3) * 0.92;
      light.t.value = time;
      pollen.position.y = Math.sin(time * 0.2) * 0.12 + (above ? 0 : (cam.position.y + 4.8) * 0.85);
      pollen.rotation.y = time * 0.012;
      grains.update(t, time, intro, above ? ripple(time, intro) : null, fog);
      ctx.moved = false;
      water.mesh.visible = above || cam.position.y > -9;
      water.update(time, !above);
      if (above) water.reflect(scene, [name, grains.group]);
      renderer.render(scene, cam);
    },
    dispose() {
      shots.group.children.forEach((m) => (((m as Mesh).material as SpriteMaterial).map = null)); // the covers outlive the scene (theme change)
      free(scene);
      grains.dispose();
      water.dispose();
    },
  };
}
