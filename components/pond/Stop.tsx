import type { ReactNode } from "react";

/** A stop of the camera (stage.ts): text that stays pinned while the scene behind it plays. */
export function Stop({ at, className = "", children }: { at: number; className?: string; children: ReactNode }) {
  return (
    <div data-stop={at} className={`pond-stop ${className}`}>
      <div className="pond-pin">{children}</div>
    </div>
  );
}
