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
  /** Letter indices that carry an ornament. The first one is kept below 640px; the rest hide. */
  at: number[];
  flourish?: boolean;
  /** false hides every letter ornament below 640px (for headings where they would drop under 8px). */
  mobile?: boolean;
  className?: string;
  /** Ornament colour, e.g. text-petal-dust (light) or text-powder-rose (dark). */
  ornamentClassName?: string;
};

/**
 * Heading with lotus/alpona ornaments inside chosen letters (docs/Design.md).
 * Screen readers get the plain text; the letter-split copy is aria-hidden so it is never spelled out.
 * Static for now: stroke-draw and the 8px / font-loading fallbacks arrive in Phase 3.
 */
export function OrnamentedHeading({
  as: Tag = "h2",
  text,
  at,
  flourish = false,
  mobile = true,
  className = "",
  ornamentClassName = "text-petal-dust",
}: Props) {
  return (
    <Tag className={`font-heading font-semibold ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex flex-col items-center">
        {flourish && (
          // contain: inline-size stops the flourish widening the column, so 40% is of the name's width
          <span
            className={`mb-[0.12em] block w-[40%] max-w-[200px] [contain:inline-size] sm:max-w-[320px] ${ornamentClassName}`}
          >
            <Flourish />
          </span>
        )}
        <span>
          {[...text].map((char, i) => {
            const p = at.includes(i) ? placements[char] : undefined;
            if (!p) return char;
            const Ornament = ornaments[p.ornament];
            return (
              <span key={i} className="relative inline-block">
                {char}
                <Ornament
                  strokeWidth={1}
                  className={`absolute -translate-1/2 ${ornamentClassName} ${mobile && i === at[0] ? "" : "max-sm:hidden"}`}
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
