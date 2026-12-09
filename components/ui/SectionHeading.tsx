import type { ComponentProps } from "react";

/** H2 section title in the display font. Ornaments are added in Phase 4. */
export function SectionHeading({ className = "", ...props }: ComponentProps<"h2">) {
  return <h2 className={`font-display text-h2 text-heading ${className}`} {...props} />;
}
