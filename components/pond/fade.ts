// What the page and the worker must agree on, by stop (no three here: host.ts is on the main thread).

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
/** smoothstep */
export const ss = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
/** The landing's text has left once the gold is full, and stays gone until the visitor scrolls back. */
export const left = (t: number) => ss(0.27, 0.45, t);
/** How much of the view is gold: all of it while the camera dives through the lotus and crosses the water. */
export const gold = (t: number) => ss(0.27, 0.45, t) * (1 - ss(0.56, 0.82, t));
/** The name leaves as the dive starts. */
export const nameShown = (t: number) => 1 - ss(0.05, 0.35, t);
