// The words that become 3D arrive from the host as white-on-transparent bitmaps.
import { CanvasTexture, Mesh, MeshBasicMaterial, PlaneGeometry, type Color } from "three";

function draw(word: ImageBitmap) {
  const c = new OffscreenCanvas(word.width, word.height), g = c.getContext("2d", { willReadFrequently: true })!;
  g.drawImage(word, 0, 0);
  return { c, g };
}

export function toMask(word: ImageBitmap) {
  const { width, height } = word, { data } = draw(word).g.getImageData(0, 0, width, height);
  return { width, height, on: (x: number, y: number) => data[(y * width + x) * 4 + 3] > 128 };
}

/** A word on a plane, `scale` world units per pixel. */
export function wordMesh(word: ImageBitmap, scale: number, color: Color) {
  const map = new CanvasTexture(draw(word).c);
  map.anisotropy = 8;
  return new Mesh(new PlaneGeometry(word.width * scale, word.height * scale), new MeshBasicMaterial({ map, color, transparent: true, depthWrite: false, fog: false }));
}
