import type { ComponentProps } from "react";

export function Link({ className = "", ...props }: ComponentProps<"a">) {
  return (
    <a
      className={`text-wineblossom underline decoration-1 underline-offset-4 transition-colors duration-150 ease-out hover:text-amaranth ${className}`}
      {...props}
    />
  );
}
