// The grains: they pour an alpona onto the water, then rebuild themselves for each stop. Every grain's place in every
// shape sits in one float texture; the vertex shader flies it from shape A to shape B.
import {
  AddEquation, CircleGeometry, CustomBlending, DataTexture, FloatType, Group, InstancedBufferGeometry, Mesh, MinEquation, OneFactor, RGBAFormat,
  ShaderMaterial, SphereGeometry, Vector3, type BufferGeometry,
} from "three";
import { clamp, col, rng, ss, type Ctx, type V3 } from "./kit";
import type { Shape } from "./shapes";

const W = 256; // texture width: grains per row
const AWAY = new Vector3(99, 0, 99);
/** A stop of the grains: the shape, where it stands, its turn and how far it swings (radians). */
export type Pose = { shape: Shape; at: V3; turn?: number; swing?: number };

const cache = new WeakMap<object, Float32Array>(); // by the words they write: the same in both themes, and slow to build
const rowsFor = (ctx: Ctx) => (ctx.mobile ? 96 : 224);

/** Every grain's place in every shape, worked out a few milliseconds at a time (`pause` lets a frame be drawn). */
export async function placeGrains(ctx: Ctx, poses: Pose[], key: object, pause: () => Promise<unknown>) {
  const rows = rowsFor(ctx), n = W * rows, done = cache.get(key);
  if (done) return done;
  const data = new Float32Array(n * poses.length * 4);
  let since = performance.now();
  for (let s = 0; s < poses.length; s++) {
    const r = rng(21 + s);
    for (let i = 0; i < n; i++) {
      data.set(poses[s].shape(r), (s * n + i) * 4);
      if (i % 256 === 0 && performance.now() - since > 8) {
        await pause();
        since = performance.now();
      }
    }
  }
  cache.set(key, data);
  return data;
}

export function createGrains(ctx: Ctx, poses: Pose[], data: Float32Array) {
  const { dark } = ctx, group = new Group(), bg = col(dark ? "maroon" : "rose");
  const rows = rowsFor(ctx), n = W * rows, shapes = poses.length;
  const tex = new DataTexture(data, W, rows * shapes, RGBAFormat, FloatType);
  tex.needsUpdate = true;
  const u = {
    P: { value: tex }, A: { value: 0 }, B: { value: 0 }, m: { value: 0 }, pour: { value: 0 }, t: { value: 0 }, turn: { value: 0 },
    thin: { value: 0 }, oA: { value: new Vector3() }, oB: { value: new Vector3() }, fogA: { value: 7 }, fogB: { value: 21 }, ptr: { value: AWAY.clone() },
    body: { value: dark ? col("rose") : col("maroon", "rust", 0.2) }, acc: { value: dark ? col("gold") : col("rust", "gold", 0.3) },
    bg: { value: bg }, dk: { value: dark ? 1 : 0 },
  };
  const lib = `precision highp float;uniform sampler2D P;uniform float A,B,m,pour,t,turn,thin;uniform vec3 ptr,oA,oB;varying vec3 vN;varying float vT,vR,vY;varying vec3 vW;
    float h1(float n){return fract(sin(n)*43758.5453);}
    vec4 at(float s,int i){return texelFetch(P,ivec2(i%${W},i/${W}+int(s)*${rows}),0);}
    mat3 rot(vec3 a,float g){float c=cos(g),s=sin(g),o=1.-c;return mat3(o*a.x*a.x+c,o*a.x*a.y+a.z*s,o*a.z*a.x-a.y*s,o*a.x*a.y-a.z*s,o*a.y*a.y+c,o*a.y*a.z+a.x*s,o*a.z*a.x+a.y*s,o*a.y*a.z-a.x*s,o*a.z*a.z+c);}
    vec3 grain(int i,out float tint,out float fly){float k=float(i),r=h1(k*1.31),q=h1(k*2.17+.5);vec4 a=at(A,i),b=at(B,i);
      float d=length(a.xz)/2.7;float p=clamp((pour*1.5-d*.8-r*.3)/.4,0.,1.);
      float g=smoothstep(r*.45,r*.45+.55,m)*(A<.5?p:1.);fly=sin(g*3.14159);
      vec3 c=mix(a.xyz,b.xyz,g);float an=fly*(1.6+q*2.4);float cs=cos(an),sn=sin(an);c.xz=mat2(cs,sn,-sn,cs)*c.xz*(1.+fly*.35*(q-.2));c.y+=fly*(.35+.95*q);c+=fly*.14*sin(vec3(1.7,2.3,1.9)*(c.zxy*2.+t*.4)+q*6.);
      if(A<.5){float f=(1.-p)*(1.-g);c.xz*=1.-f;c.y+=f*.4+sin(f*3.14159)*(.35+.8*r)*(1.-g);c.xz+=sin(f*3.14159)*.2*vec2(cos(k),sin(k));fly=max(fly,f);} // out of the flower's heart, in an arc
      float ct=cos(turn),st=sin(turn);c.xz=mat2(ct,st,-st,ct)*c.xz;c+=mix(oA,oB,g);if(fly<.001)c.y+=.006*sin(t*.9+c.x*2.+c.z*1.7);
      vec2 e=c.xz-ptr.xz;float l=length(e)+1e-3,w=exp(-l*l*9.)*(1.-fly)*exp(-abs(c.y)*2.);c.xz+=e/l*w*.16;c.y+=w*.16*q;
      tint=mix(a.w,b.w,step(.5,g));if(p<=0.&&A<.5)c.y=-50.;return c;}`;
  const place = `int i=gl_InstanceID;float tint,fly,k=float(i);vec3 c=grain(i,tint,fly);vec3 ax=normalize(vec3(h1(k)-.5,(h1(k+.3)-.5)*3.,h1(k+.7)-.5));mat3 o=rot(ax,h1(k*.7)*6.28+fly*7.);float s=.7+.6*h1(k*3.3);s*=1.-thin*step(A,.5)*max(smoothstep(0.,.2,fly),smoothstep(0.,.15,m)*(1.-smoothstep(.75,1.,m)))*(h1(k*9.1)<.6?1.:.45);`;
  const size = ctx.mobile ? 0.0145 : 0.0115;
  const instanced = (one: BufferGeometry) => {
    const g = new InstancedBufferGeometry();
    g.index = one.index;
    g.attributes = { position: one.attributes.position, normal: one.attributes.normal };
    g.instanceCount = n;
    return g;
  };

  const grains = new Mesh(instanced(new SphereGeometry(1, 4, 2)), new ShaderMaterial({
    uniforms: u,
    vertexShader: lib + `void main(){${place}vec3 l=o*(position*vec3(.52,.5,1.25)*${size}*s);vN=o*(normal/vec3(.52,.5,1.25));vT=tint;vR=h1(k*5.1);vY=c.y;vec4 w=vec4(c+l,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `varying vec3 vN,vW;varying float vT,vR,vY;uniform vec3 body,acc,bg;uniform float dk,fogA,fogB;
      void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vW);vec3 b=mix(body,acc,vT)*(.78+.44*vR);
        float k=max(dot(n,normalize(vec3(-.75,.62,.3))),0.),r=max(dot(n,normalize(vec3(.8,.25,-.6))),0.),sp=pow(max(dot(n,normalize(normalize(vec3(-.75,.62,.3))+v)),0.),28.);
        float occ=.55+.45*smoothstep(0.,.05,abs(vY));
        vec3 c=dk>.5?b*(.13+1.25*k)*occ+acc*r*.55*occ+sp*acc*.5:b*(.62+.55*k)*occ+acc*r*.35+sp*bg*.35;
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb=mix(gl_FragColor.rgb,sRGBTransferOETF(vec4(bg,1.)).rgb,smoothstep(fogA,fogB,length(cameraPosition-vW)));
      }`,
  }));
  // Shadows: every grain once more, flattened onto the water along the light. The darkest wins, so they never pile up.
  const shadows = new Mesh(instanced(new CircleGeometry(1, 6).rotateX(-Math.PI / 2)), new ShaderMaterial({
    uniforms: u, depthWrite: false, transparent: true, blending: CustomBlending, blendEquation: MinEquation, blendEquationAlpha: AddEquation, blendSrc: OneFactor, blendDst: OneFactor,
    vertexShader: lib + `void main(){${place}vec3 l=o*(position*vec3(.6,.5,1.3)*${size}*s*(1.+c.y*1.2));vec3 w=c+l;w.xz+=vec2(.95,-.38)*max(w.y,0.);vY=c.y;w.y=vY<0.?-50.:.012;vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
    fragmentShader: `varying vec3 vW;varying float vY;uniform vec3 bg;uniform float dk;void main(){float a=(dk>.5?.62:.4)*exp(-vY*.7);gl_FragColor=vec4(bg*(1.-a),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
  }));
  grains.frustumCulled = shadows.frustumCulled = false;
  shadows.renderOrder = 1;
  group.add(grains, shadows);

  return {
    group, texture: tex,
    /** intro: 0 to 1, the first pour. pointer: where it touches the water, or null. */
    update(t: number, time: number, intro: number, pointer: Vector3 | null, fog: { near: number; far: number }) {
      const i = Math.min(shapes - 2, Math.floor(clamp(t, 0, shapes - 1))), a = poses[i], b = poses[i + 1], k = ss(0.12, 0.85, t - i);
      u.A.value = i;
      u.B.value = i + 1;
      u.m.value = k;
      u.oA.value.fromArray(a.at);
      u.oB.value.fromArray(b.at);
      u.pour.value = intro;
      u.thin.value = ctx.mobile && t < 1 ? (dark ? 0.8 : 1) : 0; // on a phone the swarm (pour and dive) would hide the lotus
      u.t.value = time;
      const between = (x = 0, y = 0) => x + (y - x) * k;
      u.turn.value = Math.sin(time * 0.12) * between(a.swing, b.swing) + between(a.turn, b.turn);
      u.fogA.value = fog.near;
      u.fogB.value = fog.far;
      shadows.visible = t < 0.6 || t > shapes - 1.6; // only over the water
      if (!pointer || u.ptr.value.x > 50) u.ptr.value.copy(pointer ?? AWAY);
      else u.ptr.value.lerp(pointer, 0.2);
    },
    dispose: () => tex.dispose(),
  };
}
