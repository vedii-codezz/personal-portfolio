import type { ComponentProps } from "react";

/** H2 section title in Cormorant. Ornamented titles use OrnamentedHeading (Phase 4). */
export function SectionHeading({ className = "", ...props }: ComponentProps<"h2">) {
  return <h2 className={`font-heading text-h2 font-semibold text-heading ${className}`} {...props} />;
}
