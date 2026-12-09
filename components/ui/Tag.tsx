import type { ComponentProps } from "react";

export function Tag({ className = "", ...props }: ComponentProps<"span">) {
  return (
    <span
      className={`inline-block rounded-sm bg-honey-oatmilk px-2 py-0.5 text-meta text-espresso ${className}`}
      {...props}
    />
  );
}
