"use client";

import { useReducedMotion } from "motion/react";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * True only after hydration and when the user allows motion. Server HTML, no-JS
 * and reduced-motion visitors therefore always get the static, fully visible state.
 */
export function useMotionAllowed() {
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const reduce = useReducedMotion();
  return hydrated && !reduce;
}
