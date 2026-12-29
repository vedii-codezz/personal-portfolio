import type { ReactNode } from "react";

/** A stop of the camera (stage.ts): text that stays pinned while the scene behind it plays. */
export function Stop({ at, className = "", children }: { at: number; className?: string; children: ReactNode }) {
  return (
    <div data-stop={at} className={`pond-stop ${className}`}>
      <div className="pond-pin">{children}</div>
      {/* the landing starts one stop early (the closed bud): this is where the opening ends and stop 0 begins */}
      {at < 0 && <span aria-hidden="true" data-stop={0} className="pond-open" />}
    </div>
  );
}
