// The grains: they pour an alpona onto the water, then rebuild themselves for each stop. Every grain's place in every
// shape sits in one float texture; the vertex shader flies it from shape A to shape B.
import {
  AddEquation, CircleGeometry, CustomBlending, DataTexture, FloatType, Group, InstancedBufferGeometry, Mesh, MinEquation, OneFactor, RGBAFormat,
  ShaderMaterial, SphereGeometry, Texture, Vector2, Vector3, type BufferGeometry,
} from "three";
import { clamp, col, rng, ss, type Ctx, type V3 } from "./kit";
import type { Picture } from "./picture";
import type { Shape } from "./shapes";

const W = 256; // texture width: grains per row
const AWAY = new Vector3(99, 0, 99);
/** A stop of the grains: the shape, where it stands, its turn and how far it swings (radians). */
export type Pose = { shape: Shape; at: V3; turn?: number; swing?: number };

const cache = new WeakMap<object, Float32Array>(); // by the words they write: the same in both themes, and slow to build
const rowsFor = (ctx: Ctx) => (ctx.mobile ? 96 : 224);
/** A picture's grid: nine grains in ten fill its cells (16:10), the rest draw the frame around it. */
export const gridFor = (ctx: Ctx, share = 1) => {
  const cells = W * rowsFor(ctx) * share * 0.9, cols = Math.floor(Math.sqrt(cells * 1.6));
  return [cols, Math.floor(cells / cols)] as const;
};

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
    // Selected Work's picture (picture.ts)
    on: { value: 0 }, grid: { value: new Vector2(...gridFor(ctx)) }, picA: { value: null as Texture | null }, picB: { value: null as Texture | null },
    pm: { value: 0 }, pO: { value: new Vector3() }, pR: { value: new Vector3() }, pD: { value: new Vector3() }, pN: { value: new Vector3() }, pw: { value: 1 },
  };
  const lib = `precision highp float;uniform sampler2D P;uniform float A,B,m,pour,t,turn,thin;uniform vec3 ptr,oA,oB,pO,pR,pD,pN;uniform float on,pm,pw;uniform vec2 grid;varying vec3 vN;varying float vT,vR,vY;varying vec3 vW;
    float h1(float n){return fract(sin(n)*43758.5453);}
    vec4 at(float s,int i){return texelFetch(P,ivec2(i%${W},i/${W}+int(s)*${rows}),0);}
    mat3 rot(vec3 a,float g){float c=cos(g),s=sin(g),o=1.-c;return mat3(o*a.x*a.x+c,o*a.x*a.y+a.z*s,o*a.z*a.x-a.y*s,o*a.x*a.y-a.z*s,o*a.y*a.y+c,o*a.y*a.z+a.x*s,o*a.z*a.x+a.y*s,o*a.y*a.z-a.x*s,o*a.z*a.z+c);}
    vec3 grain(int i,out float tint,out float fly,out float pic,out float flatn,out vec2 uv,out float next){float k=float(i),r=h1(k*1.31),q=h1(k*2.17+.5);vec4 a=at(A,i),b=at(B,i);
      float d=length(a.xz)/2.7;float p=clamp((pour*1.5-d*.8-r*.3)/.4,0.,1.);
      float g=smoothstep(r*.45,r*.45+.55,m)*(A<.5?max(p,smoothstep(.9,1.,m)):1.); // the rim grains still arrivefly=sin(g*3.14159);
      vec3 c=mix(a.xyz,b.xyz,g);float an=fly*(1.6+q*2.4);float cs=cos(an),sn=sin(an);c.xz=mat2(cs,sn,-sn,cs)*c.xz*(1.+fly*.35*(q-.2));c.y+=fly*(.35+.95*q);c+=fly*.14*sin(vec3(1.7,2.3,1.9)*(c.zxy*2.+t*.4)+q*6.);
      if(A<.5){float f=(1.-p)*(1.-g);c.xz*=1.-f;c.y+=f*.4+sin(f*3.14159)*(.35+.8*r)*(1.-g);c.xz+=sin(f*3.14159)*.2*vec2(cos(k),sin(k));fly=max(fly,f);} // out of the flower's heart, in an arc
      float ct=cos(turn),st=sin(turn);c.xz=mat2(ct,st,-st,ct)*c.xz;c+=mix(oA,oB,g);if(fly<.001)c.y+=.006*sin(t*.9+c.x*2.+c.z*1.7);
      vec2 e=c.xz-ptr.xz;float l=length(e)+1e-3,w=exp(-l*l*9.)*(1.-fly)*exp(-abs(c.y)*2.);c.xz+=e/l*w*.16;c.y+=w*.16*q;
      tint=mix(a.w,b.w,step(.5,g));if(p<=0.&&A<.5)c.y=-50.;
      pic=on*(A<.5?g:A<1.5?1.-g:0.);flatn=0.;next=0.;uv=vec2(0.);
      int cols=int(grid.x);
      if(pic>0.){
        float h=smoothstep(r*.4,r*.4+.6,pm),air=sin(h*3.14159),wide=length(pR),tall=length(pD);next=step(.5,h);
        vec3 X=pR/wide,Y=pD/tall,at;
        if(i<cols*int(grid.y)){
          uv=(vec2(float(i%cols),float(i/cols))+.5)/grid;at=pO+pR*uv.x+pD*uv.y;flatn=smoothstep(.5,1.,pic)*(1.-air);
        }else{
          // the frame: a scalloped line of grains around the picture, like an alpona's border
          float px=wide/pw,W0=wide+18.*px,H0=tall+18.*px,u=h1(k*7.7)*2.*(W0+H0);
          vec2 e=u<W0?vec2(u,0.):u<W0+H0?vec2(W0,u-W0):u<2.*W0+H0?vec2(2.*W0+H0-u,H0):vec2(0.,2.*(W0+H0)-u);
          vec2 out_=u<W0?vec2(0.,-1.):u<W0+H0?vec2(1.,0.):u<2.*W0+H0?vec2(0.,1.):vec2(-1.,0.);
          e+=out_*(h1(k*3.9)<.6?abs(sin(u/px*.2))*5.*px:-4.*px);
          at=pO+X*(e.x-9.*px)+Y*(e.y-9.*px);
        }
        // between two projects the grains burst and settle again
        at+=(X*(h1(k+5.)-.5)+Y*(h1(k+9.)-.5))*air*wide*.45+pN*air*.12*q;
        c=mix(c,at,pic);fly=max(fly*(1.-pic),air*pic);
      }
      return c;}`;
  const place = `int i=gl_InstanceID;float tint,fly,pic,flatn,next,k=float(i);vec2 uv;vec3 c=grain(i,tint,fly,pic,flatn,uv,next);vec3 ax=normalize(vec3(h1(k)-.5,(h1(k+.3)-.5)*3.,h1(k+.7)-.5));mat3 o=rot(ax,h1(k*.7)*6.28+fly*7.);float s=.7+.6*h1(k*3.3);s*=1.-thin*step(A,.5)*max(smoothstep(0.,.2,fly),smoothstep(0.,.15,m)*(1.-smoothstep(.75,1.,m)))*(h1(k*9.1)<.6?1.:.45);s*=mix(1.,.14,pic);`; // .14: the picture stands much nearer the lens than the pond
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
    // In the picture a grain turns to face the lens and squares up to fill its cell (a 45-degree turn of the sphere's ring).
    vertexShader: lib + `uniform sampler2D picA,picB;varying vec3 vC;varying float vF;varying vec2 vP;void main(){${place}vec3 l=o*(position*vec3(.52,.5,1.25)*${size}*s);vec3 q=vec3((position.x-position.z)*.7071,position.y*.3,(position.x+position.z)*.7071);
      vec2 cell=vec2(length(pR),length(pD))/grid;vP=uv*vec2(pw,pw*.625)+q.xz*.78*vec2(pw,pw*.625)/grid;vec3 f=mat3(normalize(pR+1e-6),pN,normalize(pD+1e-6))*(q*vec3(cell.x,cell.x,cell.y)*.78);l=mix(l,f,flatn);
      vF=i<int(grid.x)*int(grid.y)?smoothstep(.2,1.,pic):0.;vC=vF>0.?(next>.5?textureLod(picB,uv,0.):textureLod(picA,uv,0.)).rgb:vec3(0.);
      vN=o*(normal/vec3(.52,.5,1.25));vT=tint;vR=h1(k*5.1);vY=c.y;vec4 w=vec4(c+l,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `varying vec3 vN,vW,vC;varying float vT,vR,vY,vF;varying vec2 vP;uniform vec3 body,acc,bg;uniform float dk,fogA,fogB,pw;
      void main(){
        // the HTML image's own outline: its rounded corners (--radius-md inside the 1px line)
        vec2 half_=vec2(pw,pw*.625)*.5;if(vF>.99&&length(max(abs(vP-half_)-half_+11.,0.))>11.)discard;vec3 n=normalize(vN),v=normalize(cameraPosition-vW);vec3 b=mix(body,acc,vT)*(.78+.44*vR);
        float k=max(dot(n,normalize(vec3(-.75,.62,.3))),0.),r=max(dot(n,normalize(vec3(.8,.25,-.6))),0.),sp=pow(max(dot(n,normalize(normalize(vec3(-.75,.62,.3))+v)),0.),28.);
        float occ=.55+.45*smoothstep(0.,.05,abs(vY));
        vec3 c=dk>.5?b*(.13+1.25*k)*occ+acc*r*.55*occ+sp*acc*.5:b*(.62+.55*k)*occ+acc*r*.35+sp*bg*.35;
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb=mix(gl_FragColor.rgb,sRGBTransferOETF(vec4(bg,1.)).rgb,smoothstep(fogA,fogB,length(cameraPosition-vW)));
        // the picture's own colours: no light, fog or tone mapping, or the HTML image would not match it
        gl_FragColor.rgb=mix(gl_FragColor.rgb,sRGBTransferOETF(vec4(vC,1.)).rgb,vF);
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
    /** Fewer grains, for a device that can't keep up: the picture's grid gets coarser with them. */
    share(part: number) {
      for (const mesh of [grains, shadows]) mesh.geometry.instanceCount = Math.round(n * part);
      u.grid.value.set(...gridFor(ctx, part));
    },
    /** intro: 0 to 1, the first pour. pointer: where it touches the water, or null. */
    update(t: number, time: number, intro: number, pointer: Vector3 | null, fog: { near: number; far: number }, picture?: Picture) {
      u.on.value = picture ? picture.keep : 0;
      if (picture) {
        u.picA.value = picture.a;
        u.picB.value = picture.b;
        u.pm.value = picture.m;
        u.pO.value.copy(picture.corner);
        u.pR.value.copy(picture.right);
        u.pD.value.copy(picture.down);
        u.pN.value.copy(picture.toward);
        u.pw.value = picture.width;
      }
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
