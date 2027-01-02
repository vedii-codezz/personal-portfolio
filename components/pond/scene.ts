// One continuous take: an alpona settles on dark water, sinks, rebuilds itself below, and resurfaces.
import {
  AdditiveBlending, BufferAttribute, BufferGeometry, DirectionalLight, Euler, Fog, Group, LinearFilter, Matrix4,
  NormalBlending, PerspectiveCamera, Plane, PlaneGeometry, Points, PointsMaterial, Quaternion, Raycaster, Scene, Sprite, SpriteMaterial, Vector3,
  type Object3D, type Texture,
} from "three";
import { AROUND, createPads, LEAVES, TALL } from "./around";
import { plates, shafts, stem, stemMaterial, story } from "./depths";
import { gold, nameShown } from "./fade";
import { createSpill, createVeil, flight, opening } from "./flight";
import { createGrains, placeGrains } from "./grains";
import { col, free, glowTexture, rail, rng, ss, type Ctx } from "./kit";
import { lotuses } from "./lotus";
import type { createPictures, Picture } from "./picture";
import type { Name, Words } from "./protocol";
import { alpona, garlands, toran, writing } from "./shapes";
import { cameraStops, grainSpots, heart } from "./stage";
import { createWater } from "./water";
import { wordMesh } from "./words";

const COMPILE = 12000; // ms: a shader that isn't ready by then is not coming
/** Between two pieces of work: `frame` waits for the next frame to be drawn (a plain timer doesn't let one in). */
export const task = () => new Promise<void>((r) => setTimeout(r));
export const frame = () =>
  new Promise<void>((r) => {
    requestAnimationFrame(() => setTimeout(r));
    setTimeout(r, 100); // no frames in a hidden tab
  });

/** The scene comes in two stages: the main lotus with its light and camera at once, everything else from grow(). */
export function createPond(ctx: Ctx, environment: Texture, pictures: ReturnType<typeof createPictures>) {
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

  // The main lotus, fine and shadowed, with its own pad and stem.
  const main = lotuses(1, dark, !mobile, true), green = stemMaterial(dark), pad = createPads(ctx, cam, [[home.x, home.z, 0.75]]);
  main.group.traverse((o) => (o.castShadow = o.receiveShadow = !mobile));
  // the bud stands nearly upright, and tips towards the lens as it opens
  const root = new Matrix4(), seat = new Vector3(home.x, 0.08, home.z), tip = new Quaternion(), big = new Vector3().setScalar(home.size), euler = new Euler();
  const tipped = (bloom: number, time = 0) => { // the bud sways gently; the open flower sits still on its pad
    const loose = 1 - bloom;
    return root.compose(seat, tip.setFromEuler(euler.set(0.1 + 0.3 * bloom + Math.sin(time * 0.7) * 0.025 * loose, 0, Math.sin(time * 0.9) * 0.045 * loose)), big);
  };
  const spot = glowTexture(), blending = dark ? AdditiveBlending : NormalBlending;
  const spill = createSpill(ctx, spot), veil = createVeil(), water = createWater(ctx, cam);
  const core = [main.group, pad.mesh, stem(green, home.x, home.z, 0.045, 0.9, 0.12, 3), spill.sprite, veil.mesh];
  main.set(0, tipped(0), 0.02, 0, 0);
  pad.update(0);

  /** Compiles for the screen and for the water's mirror, which needs its own programs, so no frame stalls on a shader. */
  async function warm(object: Object3D, what: string, mirrored = true) {
    const screen = renderer.compileAsync(object, cam, scene);
    renderer.setRenderTarget(water.target);
    const mirror = mirrored ? renderer.compileAsync(object, cam, scene) : undefined;
    renderer.setRenderTarget(null);
    let timer = 0;
    const late = new Promise((_, no) => (timer = setTimeout(() => no(new Error(`stalled: compiling ${what}`)), COMPILE) as unknown as number));
    await Promise.race([Promise.all([screen, mirror]), late]).finally(() => clearTimeout(timer));
  }

  /** The other lotuses, the pads and stems, what stands under the water, and the grains. */
  async function build(words: Words, say: (step: string) => void, breathe: () => Promise<void>) {
    const pause = async (step: string) => (say(step), await breathe());
    await pause("lotuses");
    const tall = mobile ? [] : TALL, others = lotuses(AROUND.length + tall.length, dark, false);
    const pose = (x: number, y: number, z: number, s: number, turn: number, lean: number) =>
      new Matrix4().compose(new Vector3(x, y, z), new Quaternion().setFromEuler(new Euler(0.3, turn, lean)), new Vector3().setScalar(s));
    AROUND.forEach(([x, z, s], i) => others.set(i, pose(x, 0.05, z, s, (i + 1) * 1.3, 0), 0.4 + r() * 0.5));
    tall.forEach(([x, y, z, s, open], i) => others.set(AROUND.length + i, pose(x, y, z, s, 0, x < 0 ? -0.3 : 0.3), open));
    await pause("pads");
    const pads = createPads(ctx, cam, [
      ...(mobile ? [] : LEAVES),
      ...Array.from({ length: mobile ? 9 : 26 }, () => { const a = r() * 6.28, d = 3.5 + r() * 8; return [Math.cos(a) * d, -Math.abs(Math.sin(a) * d) - 3.2, 0.4 + r() * 0.6]; }),
    ]);

    // Haze on the horizon, drifting pollen above and below.
    const haze = new Sprite(new SpriteMaterial({ map: spot, color: col("gold"), opacity: 0.45, transparent: true, depthWrite: false, fog: false, blending }));
    haze.scale.set(17, 7, 1);
    haze.position.set(0, 0, -9);
    const specks = new Float32Array((mobile ? 90 : 220) * 3);
    for (let i = 0; i < specks.length; i += 3) specks.set([(r() - 0.5) * 11, r() * 3.6 - (i % 2 ? 6.6 : 0), (r() - 0.6) * 9], i);
    const pollen = new Points(new BufferGeometry().setAttribute("position", new BufferAttribute(specks, 3)), new PointsMaterial({ map: spot, color: col(dark ? "gold" : "rust"), size: 0.07, transparent: true, depthWrite: false, opacity: dark ? 0.9 : 0.55, blending }));

    await pause("stems");
    const stems = new Group().add(...AROUND.map(([x, z, s]) => stem(green, x, z, 0.045 * s + 0.01, (r() - 0.5) * 2, 0.07)));
    tall.forEach(([x, y, z, s]) => stems.add(stem(green, x, z, 0.045 * s + 0.01, (r() - 0.5) * 2, y + 0.02)));
    if (!mobile) LEAVES.forEach(([x, z, , up]) => stems.add(stem(green, x, z, 0.017, (r() - 0.5) * 2.4, up + 0.015)));
    await pause("chapters");
    const light = shafts(dark, r), blooms = story(ctx, green);
    blooms.reset();
    await pause("garlands");
    const hung = garlands(words.stack.map((g) => g.items.length), mobile), tools = plates(ctx, hung, words.stack);

    await pause("grains");
    const spots = grainSpots(mobile);
    const poses = [{ shape: alpona(), at: spots[0], swing: 0.08 }, { shape: alpona(), at: spots[1], turn: 0.5, swing: 0.08 }];
    for (const [i, d] of words.dates.entries()) {
      poses.push({ shape: mobile ? writing(d, 2.45, d.height > 420 ? 1.62 : 1) : writing(d, 4.2, 1.25), at: spots[2 + i], swing: 0.03 });
      await breathe();
    }
    poses.push({ shape: toran(hung), at: spots[5], swing: 0 }, { shape: alpona(), at: spots[6], turn: 0.6, swing: 0.08 });
    const grains = createGrains(ctx, poses, await placeGrains(ctx, poses, words, breathe));

    await pause("the lotus in the water");
    for (const part of [main.group, pad.mesh, core[2]]) await warm(part, "the lotus in the water");
    await warm(veil.mesh, "the gold", false);
    const parts = [water.mesh, others.group, pads.mesh, haze, pollen, stems, light.group, blooms.group, tools.group, grains.group];
    for (const [i, part] of parts.entries()) {
      await pause(`shaders ${i}`);
      await warm(part, `part ${i}`, part !== grains.group); // the mirror never draws the grains
    }
    await pause("textures");
    renderer.initTexture(grains.texture);
    return { parts, others, pads, stems, haze, pollen, light, blooms, tools, grains };
  }
  let rest: Awaited<ReturnType<typeof build>> | undefined, disposed = false;

  let go = rail(cam, cameraStops(ctx), ctx), bend = flight(ctx), named: Name | undefined, name: ReturnType<typeof wordMesh> | undefined;
  const ray = new Raycaster(), surface = new Plane(new Vector3(0, 1, 0), 0);
  const hit = new Vector3(), last = { x: 0, z: 0, at: -9 }, at = new Vector3(), lean = [0, 0];
  let drawnOpen = -9, drawnLean = 0, drawnAt = 0, drawnPour = 0, share = 1;

  /** The name, parallel to the lens and exactly over the <h1>: it rides on the camera. Petals nearer than the flower may touch it. */
  function placeName() {
    if (!name || !named) return;
    const deep = cam.position.distanceTo(at.set(home.x, 0.3, home.z)), unit = (2 * deep * Math.tan((cam.fov * Math.PI) / 360)) / ctx.h;
    // the view offset (kit.ts) moves the picture, not the camera, so take it back out
    const o = cam.view!;
    name.position.set((named.x + named.w / 2 - ctx.w / 2 + o.offsetX) * unit, (ctx.h / 2 - named.y - named.h / 2 - o.offsetY) * unit, -deep);
    name.scale.set(named.w * unit, named.h * unit, 1);
  }

  /** Rings: where the first grains land, under the pointer, and one from the lotus now and then. Returns the pointer's place. */
  function ripple(time: number, intro: number) {
    ray.setFromCamera(ctx.ndc, cam);
    const point = ctx.hover && ray.ray.intersectPlane(surface, hit) && hit.length() < 9 ? hit : null, since = time - last.at;
    const ring = (x: number, z: number) => { water.ring(x, z, time); last.at = time; };
    if (point && ctx.moved && since > 0.13 && Math.hypot(point.x - last.x, point.z - last.z) > 0.16) {
      ring(point.x, point.z);
      Object.assign(last, { x: point.x, z: point.z });
    } else if (intro > 0.12 && intro < 1 && Math.abs(intro - drawnPour) > 0.001) { // only while the grains are moving
      if (since > 0.3) ring(home.x + Math.cos(time * 7) * (1.2 + 1.5 * intro), home.z + Math.sin(time * 7) * (1.2 + 1.5 * intro));
    } else if (since > 3.6) ring(home.x, home.z);
    return point;
  }

  /** The petals lean towards the pointer and ease back. */
  function leaning(dt: number) {
    at.set(home.x, 0.3, home.z).project(cam);
    const dx = (ctx.ndc.x - at.x) * cam.aspect, dy = ctx.ndc.y - at.y, far = Math.hypot(dx, dy) || 1;
    const k = ctx.hover ? (0.17 * Math.min(1, far * 1.6)) / far : 0, ease = 1 - Math.exp(-dt * 4);
    lean[0] += (dx * k - lean[0]) * ease;
    lean[1] += (-dy * k - lean[1]) * ease;
  }

  /** No stem crosses the picture or its frame while the gallery holds stop 1. By the stop and the box alone, so it reverses. */
  function clearStems(t: number, picture?: Picture) {
    const { uClear, uBox, uSoft } = green.clear;
    uClear.value = picture ? picture.keep * ss(0.7, 0.95, t) * (1 - ss(1.05, 1.3, t)) : 0;
    if (!picture) return;
    const { x, y, w, h } = picture.box, edge = 28, d = ctx.dpr; // edge: the frame's reach outside the picture (CSS px)
    uBox.value.set((x - edge) * d, (ctx.h - y - h - edge) * d, (x + w + edge) * d, (ctx.h - y + edge) * d);
    uSoft.value = 40 * d;
  }

  return {
    scene, cam,
    /** Stage one: what the bud needs. */
    async open() {
      // only what the bud is drawn with, all at once; the mirror and the veil can wait for stage two
      await Promise.all(core.filter((part) => part !== veil.mesh).map((part) => warm(part, "the lotus", false)));
      if (!disposed) scene.add(...core);
    },
    /** Stage two: everything else, built in small steps while the bud opens. */
    async grow(words: Words, say: (step: string) => void, breathe: () => Promise<void>) {
      const built = await build(words, say, breathe);
      if (disposed) return;
      scene.add(...built.parts);
      rest = built;
      rest.grains.share(share);
    },
    get named() {
      return !!name;
    },
    get grown() {
      return !!rest;
    },
    thin(part: number) {
      share = part;
      rest?.grains.share(part);
    },
    setName(next: Name) {
      if (name) {
        name.material.map!.dispose();
        cam.remove(name);
      }
      named = next;
      name = wordMesh(next.mask, 1, col(dark ? "rose" : "maroon"));
      name.geometry.dispose();
      name.geometry = new PlaneGeometry(1, 1);
      name.material.toneMapped = false;
      name.material.map!.minFilter = LinearFilter; // no mipmaps: it is drawn at its own size
      name.material.map!.generateMipmaps = false;
      name.renderOrder = 1;
      cam.add(name);
      renderer.initTexture(name.material.map!);
    },
    resize() {
      cam.aspect = ctx.w / ctx.h;
      go = rail(cam, cameraStops(ctx), ctx);
      bend = flight(ctx);
      water.resize();
    },
    /** t: the stop, in between while travelling. p: how far through the opening (0 to 1). named: draw the name too. */
    draw(t: number, time: number, p: number, withName: boolean) {
      const dt = Math.min(0.1, Math.max(0, time - drawnAt)), o = opening(p);
      drawnAt = time;
      if (!cam.parent) scene.add(cam); // so the name, its child, is drawn
      const target = go(t, ctx.px, ctx.py, bend(t, o.pull)), above = cam.position.y > 0;
      // the lotus breathes while it waits for the rest, opens wider for the dive, and again at Contact
      const open = 0.74 + 0.7 * ss(0, 0.42, t) + 0.55 * ss(5.2, 6, t) + 0.015 * (1 - o.pull) * Math.sin(time * 2);
      main.group.visible = above;
      main.glow.value = 0.7 + 0.5 * o.bloom + 0.9 * o.light + 0.08 * Math.sin(time * 1.1);
      leaning(dt);
      if (above) main.set(0, tipped(o.bloom, time), open, time * 0.8, o.bloom, lean);
      const moved = lean[0] + lean[1];
      if (Math.abs(open * o.bloom - drawnOpen) > 0.004 || Math.abs(moved - drawnLean) > 0.03) {
        renderer.shadowMap.needsUpdate = true; // only when it opens or leans: its sway is too small to show in the shadow
        drawnOpen = open * o.bloom;
        drawnLean = moved;
      }
      pad.mesh.visible = above || t < 1.8 || t > 5.4;
      if (pad.mesh.visible) pad.update(time);
      spill.set(t > 0.3 ? 0 : o.light);
      veil.set(gold(t), t, ctx.w / ctx.h);
      if (name) name.visible = withName && above && t < 0.35;
      if (name?.visible) {
        name.material.opacity = nameShown(t);
        placeName();
      }
      const far = cam.position.distanceTo(target);
      fog.near = above ? 8 : Math.max(mobile ? 8 : 5, t > 1.5 ? far + 0.8 : 0);
      fog.far = above ? 22 : fog.near + (mobile ? 13 : 10);
      if (o.pull < 1) {
        // close in, the light reaches no further than the flower; the pull back lets it out over the water
        const k = o.pull * o.pull;
        fog.near = far + 0.7 + (fog.near - far - 0.7) * k;
        fog.far = far + 2 + (fog.far - far - 2) * k;
      }
      if (rest) {
        const { others, pads, stems, haze, pollen, light, blooms, tools, grains } = rest;
        // behind the close-up's fog while the bud is shut, or they float beside it with no water; they drift in with the pull back
        for (const g of [others.group, pads.mesh, stems]) g.position.z = -9 * (1 - ss(0, 0.6, o.pull));
        others.group.visible = above;
        others.glow.value = main.glow.value;
        blooms.group.visible = !above && t > 1.3 && t < 4.8;
        if (blooms.group.visible) blooms.update(t, time);
        tools.group.visible = !above && t > 4.3;
        if (tools.group.visible) tools.update(t, time);
        pads.mesh.visible = above || t < 1.8 || t > 5.4; // not behind the stack's heading
        if (pads.mesh.visible) pads.update(time);
        haze.visible = above && !mobile;
        haze.material.opacity = 0.45 * o.pull;
        light.group.visible = !above;
        light.group.position.y = (cam.position.y + 3) * 0.92;
        light.t.value = time;
        pollen.position.y = Math.sin(time * 0.2) * 0.12 + (above ? 0 : (cam.position.y + 4.8) * 0.85);
        pollen.rotation.y = time * 0.012;
        const picture = pictures.frame(cam, ctx.w, ctx.h);
        clearStems(t, picture);
        grains.update(t, time, o.pour, above ? ripple(time, o.pour) : null, fog, picture);
        water.mesh.visible = above || cam.position.y > -9;
        water.update(time, !above, o.pull);
        if (above && water.mesh.visible) water.reflect(scene, [cam, grains.group, veil.mesh, spill.sprite]);
      }
      ctx.moved = false;
      drawnPour = o.pour;
      renderer.render(scene, cam);
    },
    dispose() {
      disposed = true;
      free(scene);
      rest?.grains.dispose();
      water.dispose();
    },
  };
}
