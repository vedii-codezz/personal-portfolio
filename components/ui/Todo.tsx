import type { ReactNode } from "react";

/** Marks placeholder or unconfirmed content. Dev: dashed outline + tag. Production: renders children as-is. */
export function Todo({ children, label = "TODO: ask Vedii" }: { children: ReactNode; label?: string }) {
  if (process.env.NODE_ENV === "production") return children;
  return (
    <span className="outline-1 outline-offset-4 outline-amaranth outline-dashed">
      {children}{" "}
      <span className="font-body text-meta whitespace-nowrap text-amaranth not-italic">[{label}]</span>
    </span>
  );
}
