"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";

/** Copies the email; "Copied" for 2s, announced by the status region. Hidden without JS (globals.css .needs-js). */
export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  useEffect(() => {
    if (state === "idle") return;
    const t = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(t);
  }, [state]);

  return (
    <span className="needs-js inline-flex items-center">
      <Button
        variant="secondary"
        onClick={() =>
          navigator.clipboard.writeText(email).then(
            () => setState("copied"),
            () => setState("failed"),
          )
        }
        className="min-w-[10ch] px-4 py-2.5"
      >
        {state === "copied" ? "Copied" : state === "failed" ? "Copy failed" : "Copy email"}
      </Button>
      <span role="status" className="sr-only">
        {state === "copied" ? "Email copied" : state === "failed" ? "Copy failed" : ""}
      </span>
    </span>
  );
}
