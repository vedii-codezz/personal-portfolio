// The water: a real mirror pass, ripples (wind, pointer, falling grains), a gold sunset path, and its underside.
import {
  DoubleSide, HalfFloatType, Matrix4, Mesh, PerspectiveCamera, Plane, PlaneGeometry, ShaderMaterial, Vector3, WebGLRenderTarget, type Object3D, type Scene,
} from "three";
import { col, type Ctx } from "./kit";

const MIRROR = 0.4; // the reflection's resolution, as a share of the canvas: ripples hide the rest

export function createWater(ctx: Ctx, cam: PerspectiveCamera) {
  const { dark } = ctx, bg = col(dark ? "maroon" : "rose");
  const target = new WebGLRenderTarget(16, 16, { type: HalfFloatType });
  const mirror = new PerspectiveCamera(), project = new Matrix4(), cut = [new Plane(new Vector3(0, 1, 0), 0.01)], d = new Vector3();
  const rings = Array.from({ length: 8 }, () => new Vector3(0, 0, -99)); // x, z, when
  let next = 0;
  const uniforms = {
    tR: { value: target.texture }, texM: { value: project }, t: { value: 0 }, rip: { value: rings }, bg: { value: bg },
    deep: { value: dark ? col("maroon").multiplyScalar(0.55) : col("rose", "blush", 0.45) },
    glint: { value: dark ? col("gold") : col("rose").multiplyScalar(1.5) }, eye: { value: cam.position }, under: { value: 0 }, shown: { value: 0 },
  };
  const mesh = new Mesh(new PlaneGeometry(60, 60).rotateX(-Math.PI / 2), new ShaderMaterial({
    side: DoubleSide, uniforms,
    vertexShader: "varying vec3 w;varying vec4 s;uniform mat4 texM;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;s=texM*p;gl_Position=projectionMatrix*viewMatrix*p;}",
    fragmentShader: `varying vec3 w;varying vec4 s;uniform sampler2D tR;uniform float t,under,shown;uniform vec3 rip[8],bg,deep,glint,eye;
      vec2 wave(vec2 p){vec2 g=vec2(0.);float a=.017,f=1.7;vec2 d=vec2(1.,.35);for(int i=0;i<6;i++){d=mat2(.76,-.65,.65,.76)*d;float x=dot(p,d)*f+t*(.45+.13*float(i));g+=d*cos(x+.7*sin(x*.31+p.y))*a;f*=1.63;a*=.86;}return g;}
      void main(){vec2 g=wave(w.xz);float crest=0.;
        for(int i=0;i<8;i++){vec2 d=w.xz-rip[i].xy;float l=length(d)+1e-4,a=t-rip[i].z,x=l-a*.75;float e=exp(-x*x*26.)*exp(-a*.95)*step(0.,a);g+=d/l*cos(x*26.)*e*.2;crest+=e*max(0.,cos(x*26.+1.));}
        vec3 V=normalize(eye-w),N=normalize(vec3(-g.x,1.,-g.y));float dist=length(eye-w);vec3 c;
        if(under<.5){vec2 uv=s.xy/s.w+g*vec2(.5,.9)/(1.+dist*.1);vec3 m=texture2D(tR,clamp(uv,.002,.998)).rgb;float f=.16+.84*pow(1.-max(dot(V,N),0.),2.2);c=mix(deep,m,clamp(f+.18,0.,.94));
          float sp=pow(max(dot(reflect(-V,N),normalize(vec3(.35,.3,-1.))),0.),220.);float path=exp(-pow((w.x-1.)*.42,2.))*smoothstep(.0,.5,g.y*7.)*smoothstep(3.,10.,dist);c+=glint*(sp*.55+crest*.16+path*.22);}
        else{float l=.5+.5*sin(g.x*170.)*sin(g.y*150.);c=mix(bg*${dark ? "1.5" : ".96"},glint,pow(l,5.)*${dark ? ".55" : ".5"});}
        c=mix(bg,mix(c,bg,smoothstep(6.,18.,dist)),shown);gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  return {
    mesh, target,
    resize: () => target.setSize(Math.round(ctx.w * ctx.dpr * MIRROR), Math.round(ctx.h * ctx.dpr * MIRROR)),
    ring: (x: number, z: number, time: number) => rings[next++ % rings.length].set(x, z, time),
    /** shown: 0 is the page's plain background, 1 the water. */
    update(time: number, under: boolean, shown: number) {
      uniforms.shown.value = shown;
      uniforms.t.value = time;
      uniforms.under.value = under ? 1 : 0;
    },
    /** Draws the scene upside down for the reflection, without `hide` (already hidden things stay hidden). */
    reflect(scene: Scene, hide: Object3D[]) {
      const { renderer } = ctx, shown = [mesh, ...hide].filter((o) => o.visible), keep = renderer.clippingPlanes;
      mirror.position.copy(cam.position).setY(-cam.position.y);
      mirror.up.set(0, -1, 0);
      cam.getWorldDirection(d);
      mirror.lookAt(mirror.position.x + d.x, mirror.position.y - d.y, mirror.position.z + d.z);
      mirror.updateMatrixWorld();
      mirror.projectionMatrix.copy(cam.projectionMatrix);
      mirror.projectionMatrix.elements[8] *= -1;
      mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert();
      project.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(mirror.projectionMatrix).multiply(mirror.matrixWorldInverse);
      shown.forEach((o) => (o.visible = false));
      renderer.clippingPlanes = cut;
      renderer.setRenderTarget(target);
      renderer.clear();
      renderer.render(scene, mirror);
      renderer.setRenderTarget(null);
      renderer.clippingPlanes = keep;
      shown.forEach((o) => (o.visible = true));
    },
    dispose: () => target.dispose(),
  };
}
