"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

const POSTER_ALT = "Pengu, a round black and white penguin, standing on snow among small trees, with care buttons below";

/**
 * Pengu miniature: a real poster until "Meet Pengu" (or a tap on the poster), then the live pet in a sandboxed
 * iframe (its site allows framing, checked 2026-12-29). Nothing loads or moves before that.
 */
export function PenguMini({ live }: { live: string }) {
  const [on, setOn] = useState(false);

  return (
    <>
      {on ? (
        <iframe
          ref={(el) => el?.focus()}
          src={live}
          title="Pengu, the virtual pet (its live site)"
          sandbox="allow-scripts allow-same-origin"
          referrerPolicy="no-referrer"
          loading="lazy"
          className="block aspect-[3/4] w-full" // taller than the poster: the game's panel and buttons covered the pet at 16:10
        />
      ) : (
        // the tap target for touch; keyboard and screen readers use the button below
        <div onClick={() => setOn(true)} className="cursor-pointer">
          <Image src="/projects/pengu/poster.webp" alt={POSTER_ALT} width={480} height={300} sizes="(min-width: 1024px) 360px, 100vw" className="aspect-[16/10] w-full object-cover" />
        </div>
      )}
      <div className="needs-js flex items-center gap-4 border-t border-line p-3">
        {on ? (
          <p className="flex min-h-12 items-center px-1 text-meta text-muted italic">Running from its live site.</p>
        ) : (
          <Button variant="secondary" onClick={() => setOn(true)} className="px-4 py-2.5">
            Meet Pengu
          </Button>
        )}
      </div>
    </>
  );
}
