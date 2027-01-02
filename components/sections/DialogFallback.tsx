"use client";

import { useEffect } from "react";

/** "Read the case study" opens its dialog natively via `command`; this covers browsers without it. */
export function DialogFallback() {
  useEffect(() => {
    if ("command" in HTMLButtonElement.prototype) return;
    const open = (e: MouseEvent) => {
      const id = (e.target as Element).closest("[commandfor]")?.getAttribute("commandfor");
      if (id) document.querySelector<HTMLDialogElement>(`#${id}`)?.showModal();
    };
    const section = document.getElementById("work");
    section?.addEventListener("click", open);
    return () => section?.removeEventListener("click", open);
  }, []);
  return null;
}
