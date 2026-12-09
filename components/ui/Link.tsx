import type { ComponentProps } from "react";

export function Link({ className = "", ...props }: ComponentProps<"a">) {
  return (
    <a
      className={`text-action underline decoration-1 underline-offset-4 transition-colors duration-150 ease-out hover:decoration-accent ${className}`}
      {...props}
    />
  );
}
