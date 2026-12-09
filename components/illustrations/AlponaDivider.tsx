import { ScrollVar } from "@/components/motion/ScrollVar";

/** Original alpona divider: a centre diamond, two mirrored arms with curls, and dots. Drawn on scroll. */
const ARM = "M133 12C124 5 116 5 108 12C100 19 92 19 84 12C76 5 68 5 60 12C54 17 46 18 42 13C38 8 42 4 46 6C50 8 48 12 45 12";

export function AlponaDivider() {
  return (
    <ScrollVar offset={["start 95%", "start 55%"]} className="flex justify-center py-4">
      <svg viewBox="0 0 280 24" className="w-60 md:w-72">
        <g fill="none" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="stroke-pomelo-olive">
          <path pathLength={1} className="draw-path" d="M140 4L147 12L140 20L133 12Z" />
          <path pathLength={1} className="draw-path" d={ARM} />
          <path pathLength={1} className="draw-path" d={ARM} transform="matrix(-1 0 0 1 280 0)" />
        </g>
        <g className="draw-dot fill-pomelo-olive">
          <circle cx="140" cy="12" r="1.4" />
          <circle cx="96" cy="21" r="1" />
          <circle cx="184" cy="21" r="1" />
          <circle cx="72" cy="3" r="1" />
          <circle cx="208" cy="3" r="1" />
        </g>
      </svg>
    </ScrollVar>
  );
}
