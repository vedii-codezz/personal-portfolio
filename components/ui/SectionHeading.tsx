import type { ComponentProps } from "react";

/** H2 section title: Instrument Serif. */
export function SectionHeading({ className = "", ...props }: ComponentProps<"h2">) {
  return <h2 className={`font-heading text-h2 font-semibold text-fg ${className}`} {...props} />;
}
