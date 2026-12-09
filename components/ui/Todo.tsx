import type { ReactNode } from "react";

/** Marks placeholder content. Dev: dashed outline + "TODO: ask Vedii" tag. Production: renders children as-is. */
export function Todo({ children }: { children: ReactNode }) {
  if (process.env.NODE_ENV === "production") return children;
  return (
    <span className="outline-1 outline-offset-4 outline-amaranth outline-dashed">
      {children}{" "}
      <span className="font-body text-meta whitespace-nowrap text-amaranth not-italic">
        [TODO: ask Vedii]
      </span>
    </span>
  );
}
