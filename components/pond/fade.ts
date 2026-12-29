// What the page and the worker must agree on, by stop (no three here: host.ts is on the main thread).

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
/** smoothstep */
export const ss = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
/** The landing's text has left before the gold starts, and stays gone until the visitor scrolls back. */
export const left = (t: number) => ss(0.22, 0.38, t);
/** How much of the view is gold: all of it only around 0.5, where the camera crosses the water. */
export const gold = (t: number) => ss(0.4, 0.495, t) * (1 - ss(0.505, 0.6, t));
/** The name leaves as the dive starts. */
export const nameShown = (t: number) => 1 - ss(0.05, 0.35, t);
