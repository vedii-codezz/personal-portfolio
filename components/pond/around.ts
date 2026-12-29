// What floats around the main lotus: where the other lotuses and leaves stand, and the pads.
import { DoubleSide, Euler, InstancedMesh, Matrix4, MeshPhysicalMaterial, Quaternion, RingGeometry, Vector3, type PerspectiveCamera } from "three";
import { col, type Ctx } from "./kit";



/** The other lotuses: [x, z, size] on the water, and tall ones at the edges, [x, height, z, size, open]. */
export const AROUND = [[-4.2, -3.8, 0.55], [4.6, -4.2, 0.62], [-1.9, -6.2, 0.6], [5.6, -6.8, 0.7], [-6.2, -6.4, 0.75], [2.1, -8.4, 0.6], [-7.4, -3.2, 0.6]];
export const TALL = [[-4.15, 1.15, -1.9, 0.5, 0.42], [-3.75, 0.62, -1.2, 0.42, 0], [-4.7, 1.75, -2.6, 0.46, 0.02], [4.5, 1.5, -1.9, 0.6, 0.5], [3.95, 1.85, -2.5, 0.42, 0], [4.75, 0.75, -1.1, 0.55, 0.75]];
/** Leaves that stand up out of the water: [x, z, size, height, lean]. */
export const LEAVES = [[-4.9, -2.2, 0.75, 0.95, 0.5], [-4.4, -1.0, 0.55, 0.3, 0.35], [5.0, -2.4, 0.85, 1.05, -0.5], [4.5, -0.7, 0.5, 0.35, -0.4]];

/** Pads: discs with a notch, slightly dished, with radial veins. */
export function createPads(ctx: Ctx, cam: PerspectiveCamera, list: number[][]) {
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
