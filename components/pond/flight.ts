// The landing's two camera moves and their light: the opening (bud, bloom, pull back; runs on a clock) and the dive
// through the lotus's gold centre (follows the scroll). Both are pure functions of the clock and the stop.
import { AdditiveBlending, Mesh, NormalBlending, PlaneGeometry, ShaderMaterial, Sprite, SpriteMaterial, Vector3, type Texture } from "three";
import { clamp, col, ss, type Ctx } from "./kit";
import { heart } from "./stage";

/** Seconds. HOLD: the clock waits here until the rest of the scene is built. */
export const END = 4.2, HOLD = 1.8, RUSH = 4;

/** The opening's clock. It eases into a wait and out of it, and runs faster once the visitor scrolls. */
export function createClock() {
  let v = 0;
  const clock = {
    p: 0,
    rush: false,
    skip: () => void (clock.p = END),
    step(dt: number, ready: boolean) {
      let to = clock.rush ? RUSH : 1;
      if (!ready) to = Math.min(to, Math.max(0, HOLD - clock.p) * 3);
      v += (to - v) * (1 - Math.exp(-dt * 8));
      clock.p = Math.min(END, clock.p + v * dt);
    },
  };
  return clock;
}

/** What the clock drives: petals, the camera's way back, the grains' pour and the light from the centre (each 0 to 1). */
export const opening = (p: number) => ({
  bloom: ss(0.3, 2.3, p),
  pull: ss(HOLD, 3.7, p),
  pour: clamp((p - 2.5) / (END - 2.5)),
  light: ss(0.5, 1.6, p) * (1 - ss(2.6, END, p)),
});

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

/** Bends the path's pose (kit.ts, rail): close on the bud during the opening, down through the flower between stops 0 and 1. */
export function flight(ctx: Ctx) {
  const { x, z, size } = heart(ctx.mobile), half = Math.tan((36 * Math.PI) / 360);
  const close = new Vector3(x, 0.08 + size * 0.45, z), from = new Vector3(), down = new Vector3();
  const over = new Vector3(x, 2.5, z + 1.9), inside = new Vector3(x, 0.7, z + 0.12), heartAt = new Vector3(x, 0.25, z);
  const under = new Vector3(x, -0.7, z + 1.6), deep = new Vector3(x * 0.5, -2.4, 0.6);
  return (t: number, pull: number) => (pos: Vector3, look: Vector3, at: [number, number]) => {
    if (t > 0 && t < 0.5) {
      const u = ss(0, 0.46, t), v = 1 - u;
      pos.multiplyScalar(v * v).addScaledVector(over, 2 * u * v).addScaledVector(inside, u * u);
      look.lerp(heartAt, ss(0, 0.25, t));
      at[0] *= v;
      at[1] *= v;
    } else if (t >= 0.5 && t < 1) {
      // inside the gold (veil), the camera has changed places: from just under the water on to stop 1
      const u = ss(0.5, 0.97, t);
      pos.lerpVectors(under, down.copy(pos), u);
      look.lerpVectors(deep, from.copy(look), u);
      at[0] *= u;
      at[1] *= u;
    }
    if (pull < 1) {
      // far enough that the flower fits under the name, whatever the screen's shape
      const d = Math.max(5.3, (size * 1.25) / (half * (ctx.w / ctx.h)));
      from.set(close.x, close.y + d * 0.42, close.z + d * 0.91);
      pos.lerpVectors(from, down.copy(pos), pull);
      look.lerpVectors(close, down.copy(look), pull);
      at[0] = lerp(0, at[0], pull);
      at[1] = lerp(ctx.mobile ? 0.04 : -0.17, at[1], pull); // where the glow is (pond.css, .pond-bud)
    }
    return t < 1 ? 1 - ss(0, 0.3, t) + ss(0.7, 1, t) : 1;
  };
}

/** The gold that fills the view: one quad over everything, brightest in the middle. */
export function createVeil() {
  const a = { value: 0 };
  const mesh = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({
    transparent: true, depthTest: false, depthWrite: false,
    uniforms: { a, c: { value: col("gold") }, hot: { value: col("gold", "rose", 0.6).multiplyScalar(1.25) } },
    vertexShader: "varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: `varying vec2 v;uniform float a;uniform vec3 c,hot;
      void main(){float r=length(v);gl_FragColor=vec4(mix(hot,c,smoothstep(0.,1.2,r)),clamp(a*(1.+(1.-a)*(1.6-r*1.3)),0.,1.));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  mesh.frustumCulled = false;
  mesh.renderOrder = 9;
  return { mesh, set: (v: number) => void (mesh.visible = (a.value = v) > 0.001) };
}

/** The light that spills from the centre while the bud opens. */
export function createSpill(ctx: Ctx, spot: Texture) {
  const { x, z, size } = heart(ctx.mobile);
  const sprite = new Sprite(new SpriteMaterial({ map: spot, color: col("gold"), transparent: true, depthWrite: false, fog: false, blending: ctx.dark ? AdditiveBlending : NormalBlending }));
  sprite.position.set(x, 0.08 + size * 0.5, z + 0.1);
  sprite.scale.setScalar(size * 2.8);
  return {
    sprite,
    set(v: number) {
      sprite.visible = v > 0.01;
      sprite.material.opacity = v * (ctx.dark ? 0.55 : 0.7);
    },
  };
}
