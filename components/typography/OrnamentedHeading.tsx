// DEFERRED (2026-12-09): letter ornaments are shelved until after launch; this file is kept, unused.
// See docs/Design.md, "Deferred: letter ornaments".
import type { ComponentType, SVGProps } from "react";
import { Bindu, Bloom, Bud, Flourish, Tendril } from "@/components/illustrations/ornaments";
import { placements, type OrnamentName } from "@/content/ornaments";

const ornaments: Record<OrnamentName, ComponentType<SVGProps<SVGSVGElement>>> = {
  bud: Bud,
  bloom: Bloom,
  tendril: Tendril,
  bindu: Bindu,
};

type Props = {
  as?: "h1" | "h2" | "p";
  text: string;
  /** Letter indices that carry an ornament. By default the first always shows; the rest hide below 640px. */
  at: number[];
  /** Tailwind class that hides every letter ornament below a width, e.g. "max-[1079px]:hidden".
   *  Set from the 8px / 1px-gap rule in content/ornaments.ts. */
  hideBelow?: string;
  flourish?: boolean;
  /** Letter-ornament stroke in px (non-scaling). The flourish uses this + 0.5. */
  strokeWidth?: number;
  className?: string;
  /** Ornament colour, e.g. text-petal-dust (light) or text-powder-rose (dark). */
  ornamentClassName?: string;
};

/**
 * Heading with lotus/alpona ornaments inside chosen letters (docs/Design.md).
 * Screen readers get the plain text; the letter-split copy is aria-hidden so it is never spelled out.
 * Static for now: stroke-draw and the font-loading fallback arrive in Phase 3.
 */
export function OrnamentedHeading({
  as: Tag = "h2",
  text,
  at,
  hideBelow,
  flourish = false,
  strokeWidth = 1.25,
  className = "",
  ornamentClassName = "text-petal-dust",
}: Props) {
  return (
    <Tag className={`font-heading font-semibold ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex flex-col items-center">
        {flourish && (
          // contain: inline-size stops the flourish widening the column, so 50% is of the name's width
          <span
            className={`mb-[0.12em] block w-1/2 max-w-[240px] [contain:inline-size] sm:max-w-[400px] ${ornamentClassName}`}
          >
            <Flourish strokeWidth={strokeWidth + 0.5} />
          </span>
        )}
        <span>
          {[...text].map((char, i) => {
            const p = at.includes(i) ? placements[char] : undefined;
            if (!p) return char;
            const Ornament = ornaments[p.ornament];
            const visibility = hideBelow ?? (i === at[0] ? "" : "max-sm:hidden");
            return (
              // line-height 1 so the map's y% means the same at every heading size
              <span key={i} className="relative inline-block leading-none">
                {char}
                <Ornament
                  strokeWidth={strokeWidth}
                  className={`absolute -translate-1/2 ${ornamentClassName} ${visibility}`}
                  style={{
                    left: `${p.x}%`,
                    top: `${p.y}%`,
                    width: `${p.size}em`,
                    height: `${p.size}em`,
                    rotate: p.rotate ? `${p.rotate}deg` : undefined,
                  }}
                />
              </span>
            );
          })}
        </span>
      </span>
    </Tag>
  );
}
