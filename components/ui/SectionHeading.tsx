import type { ComponentProps } from "react";

/** H2 section title: plain Cormorant Garamond 600. */
export function SectionHeading({ className = "", ...props }: ComponentProps<"h2">) {
  return <h2 className={`font-heading text-h2 font-semibold text-heading ${className}`} {...props} />;
}
