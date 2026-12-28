// Everything under the water: stems, light shafts, the project covers, one lotus per story chapter, and the stack's plates.
import {
  AdditiveBlending, CatmullRomCurve3, DoubleSide, Euler, ExtrudeGeometry, Group, Matrix4, Mesh, MeshBasicMaterial, MeshPhysicalMaterial,
  NormalBlending, PlaneGeometry, Quaternion, ShaderMaterial, Shape, TubeGeometry, Vector3, type Texture,
} from "three";
import { col, ss, type Ctx, type V3 } from "./kit";
import { lotuses } from "./lotus";
import type { Words } from "./protocol";
import type { Garland } from "./shapes";
import { bloom, CHAPTERS, HANG } from "./stage";
import { wordMesh } from "./words";

const curve = (points: V3[]) => new CatmullRomCurve3(points.map((p) => new Vector3(...p)));

/** The material every stem shares. */
export const stemMaterial = (dark: boolean) =>
  new MeshPhysicalMaterial({ color: dark ? col("rust", "tan", 0.15) : col("rust"), roughness: 0.5, clearcoat: 0.4, envMapIntensity: 0.9 });

/** A long stem from a flower or pad at the surface into the deep. back: leans away, to pass behind the grains. */
export function stem(mat: MeshPhysicalMaterial, x: number, z: number, radius: number, sway: number, top: number, back = 0) {
  const path = curve([[x, top, z], [x + sway * 0.25, -1.6, z + sway * 0.12 - back * 0.7], [x - sway * 0.3, -3.8, z - back], [x + sway * 0.35, -6.4, z + 0.2 - back], [x, -9, z - back], [x + sway * 0.4, -14, z - back], [x, -21, z - back]]);
  return new Mesh(new TubeGeometry(path, back ? 90 : 40, radius, back ? 9 : 5), mat);
}

/** Light falling through the water. */
export function shafts(dark: boolean, r: () => number) {
  const group = new Group(), t = { value: 0 };
  const mat = new ShaderMaterial({
    transparent: true, depthWrite: false, side: DoubleSide, blending: dark ? AdditiveBlending : NormalBlending,
    uniforms: { c: { value: dark ? col("gold") : col("rose").multiplyScalar(1.25) }, t, k: { value: dark ? 0.2 : 0.42 } },
    vertexShader: "varying vec2 v;varying float s;void main(){v=uv;s=modelMatrix[3].x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `varying vec2 v;varying float s;uniform vec3 c;uniform float t,k;
      void main(){float e=sin(v.x*3.14159);float b=.6+.4*sin(v.x*17.+t*.35+s*3.);gl_FragColor=vec4(c,e*e*b*pow(v.y,1.6)*(.75+.25*sin(t*.5+s))*k);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  for (let i = 0; i < 9; i++) {
    const m = new Mesh(new PlaneGeometry(0.7 + r() * 1.3, 8), mat);
    m.position.set((r() - 0.5) * 9, -4, -1.5 - r() * 5);
    m.rotation.z = -0.24 + r() * 0.08;
    group.add(m);
  }
  return { group, t };
}

/** Selected Work: the project covers, drifting behind Assay's balance. They arrive after the first frame. */
export function covers(ctx: Ctx) {
  const group = new Group();
  const PLACES: V3[] = [[-1.95, -2.3, -4.4], [2, -2.2, -4.8], [-1.75, -4.35, -5], [2.1, -4.5, -5.2], [0.1, -5.9, -5.6]];
  const TURNS = [0.22, -0.3, 0.05, 0.3, -0.35];
  return {
    group,
    add(textures: Texture[]) {
      textures.slice(0, PLACES.length).forEach((map, i) => {
        const m = new Mesh(new PlaneGeometry(2.5, 1.5625, 24, 1), new MeshBasicMaterial({ map, side: DoubleSide })), p = m.geometry.attributes.position;
        for (let j = 0; j < p.count; j++) p.setZ(j, -0.07 * p.getX(j) ** 2); // a gentle curve
        const back = new Mesh(new PlaneGeometry(2.51, 1.62), new MeshBasicMaterial({ color: col("gold") }));
        back.position.z = -0.13;
        m.position.set(...PLACES[i]);
        group.add(m.add(back));
      });
    },
    update(time: number) {
      group.children.forEach((m, i) => {
        m.position.y = PLACES[i][1] + Math.sin(time * 0.5 + i * 2) * 0.035;
        m.rotation.set(Math.sin(time * 0.4 + i) * 0.02, TURNS[i] + ctx.px * 0.08, 0);
      });
    },
  };
}

/** My Story: one lotus per chapter on a single climbing stem, each further open than the last. */
export function story(ctx: Ctx, mat: MeshPhysicalMaterial) {
  const { x, y: dy, size } = bloom(ctx.mobile), OPEN = [0.03, 0.24, 1.05], TILT = [0.12, 0.34, 0.85], SIZE = [1.25, 1.1, 1];
  const flowers = lotuses(CHAPTERS.length, ctx.dark, !ctx.mobile);
  const roots = CHAPTERS.map((y, i) => new Matrix4().compose(new Vector3(x, y + dy, 0), new Quaternion().setFromEuler(new Euler(TILT[i], i, 0)), new Vector3().setScalar(size * SIZE[i])));
  const tube = (path: CatmullRomCurve3, radius: number) => flowers.group.add(new Mesh(new TubeGeometry(path, 80, radius, 10), mat));
  const sx = x + (ctx.mobile ? 0.35 : 0.75);
  const climb = curve([[sx, -22, -1], [sx + 0.2, -18, -0.9], [sx - 0.15, -14.4, -1], [sx + 0.2, -10.6, -0.9], [sx - 0.1, -6, -1.1], [sx, 0, -1.4]]), along = climb.getPoints(300);
  tube(climb, 0.04);
  for (const chapter of CHAPTERS) {
    const y = chapter + dy, joint = (d: number) => along.find((v) => v.y > y - d)!.toArray() as V3; // each branch leaves the climbing stem
    tube(curve([joint(2.7), joint(2.1), [sx - 0.1, y - 1.1, -0.6], [x + 0.08, y - 0.5, -0.12], [x, y + 0.03, 0]]), 0.032);
  }
  flowers.glow.value = 0.9;
  return {
    group: flowers.group,
    update: (t: number, time: number) => roots.forEach((m, i) => Math.abs(t - i - 2) < 1.2 && flowers.set(i, m, OPEN[i] * ss(1.35 + i, 2 + i, t), time * 0.8 + i)),
    reset: () => roots.forEach((m, i) => flowers.set(i, m, 0)),
  };
}

/** Tech Stack: every tool is a plate on its group's garland, under a gold plate with the group's name. */
export function plates(ctx: Ctx, gs: Garland[], words: Words["stack"]) {
  const group = new Group(), W = 0.76, H = 0.155, R = 0.09, all: { m: Mesh; y: number; order: number }[] = [];
  const outline = new Shape();
  outline.moveTo(-W + R, -H).lineTo(W - R, -H).quadraticCurveTo(W, -H, W, -H + R).lineTo(W, H - R).quadraticCurveTo(W, H, W - R, H);
  outline.lineTo(-W + R, H).quadraticCurveTo(-W, H, -W, H - R).lineTo(-W, -H + R).quadraticCurveTo(-W, -H, -W + R, -H);
  const geometry = new ExtrudeGeometry(outline, { depth: 0.045, bevelThickness: 0.014, bevelSize: 0.014, bevelSegments: 3, curveSegments: 8 });
  const face = new MeshBasicMaterial({ color: col(ctx.dark ? "rose" : "maroon"), fog: false }), head = new MeshBasicMaterial({ color: col("gold"), fog: false });
  const side = new MeshPhysicalMaterial({ color: col("gold"), roughness: 0.35, metalness: 0.5, fog: false });
  group.position.y = HANG;
  gs.forEach(({ x, top, plates: ys }, g) => {
    [words[g].label, ...words[g].items].forEach((word, i) => {
      const m = new Mesh(geometry, [i ? face : head, side]), y = i ? ys[i - 1] : top - 0.22;
      const text = wordMesh(word, Math.min((i ? 0.142 : 0.215) / 72, 1.4 / word.width), col(i && !ctx.dark ? "rose" : "maroon")); // the words are drawn at 72px
      text.position.z = 0.064;
      m.position.set(x, y, 0);
      group.add(m.add(text));
      all.push({ m, y, order: g * 0.6 + i });
    });
  });
  return {
    group,
    update(t: number, time: number) {
      for (const { m, y, order } of all) {
        m.position.y = y + (1 - ss(0, 1, (t - 4.35) * 2.4 - order * 0.06)) * 3; // they slide down their strings
        m.rotation.y = Math.sin(time * 0.7 + order * 1.3) * 0.06 + ctx.px * 0.12;
      }
    },
  };
}
