import { LOTUS } from "@/components/illustrations/lotus";
import { ScrollVar } from "@/components/motion/ScrollVar";

/**
 * Original alpona divider: a small Petal Dust lotus at the centre (the preloader's one-stroke lotus, scaled)
 * and two mirrored Pomelo Olive arms ending in curls, with dots. The lotus draws first, then the arms grow outward.
 */
const ARM = "M124 16C116 9 108 9 100 16C92 23 84 23 76 16C68 9 60 9 52 16C46 21 38 22 34 17C30 12 34 8 38 10C42 12 40 16 37 16";
const S = 0.22; // lotus scale: 120x96 artwork to about 26x21

export function AlponaDivider() {
  return (
    <ScrollVar offset={["start 95%", "start 55%"]} className="flex justify-center py-4">
      <svg viewBox="0 0 280 32" className="w-64 md:w-80">
        <g transform={`translate(${140 - 60 * S} ${17 - 48 * S}) scale(${S})`}>
          <path d={LOTUS} className="draw-dot fill-powder-rose" fillOpacity="0.35" />
          <path
            d={LOTUS}
            pathLength={1}
            fill="none"
            strokeWidth={1.1 / S}
            strokeLinejoin="round"
            className="draw-path-early stroke-petal-dust"
          />
        </g>
        <g fill="none" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="stroke-pomelo-olive">
          <path pathLength={1} className="draw-path-late" d={ARM} />
          <path pathLength={1} className="draw-path-late" d={ARM} transform="matrix(-1 0 0 1 280 0)" />
        </g>
        <g className="draw-dot fill-pomelo-olive">
          <circle cx="88" cy="25" r="1" />
          <circle cx="192" cy="25" r="1" />
          <circle cx="64" cy="7" r="1" />
          <circle cx="216" cy="7" r="1" />
        </g>
      </svg>
    </ScrollVar>
  );
}
