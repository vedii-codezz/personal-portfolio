// DEFERRED (2026-12-09): letter ornaments are shelved until after launch; this file is kept, unused.
// See docs/Design.md, "Deferred: letter ornaments".
import type { SVGProps } from "react";

// Lotus and alpona letter ornaments (docs/Design.md, "Signature detail").
// Our own single-stroke line art: stroke = currentColor, so colour comes from a text-* class.
// Static here. The stroke-draw animation is added in Phase 3.

type OrnamentProps = SVGProps<SVGSVGElement>;

function Ornament({
  size,
  viewBox = "0 0 24 24",
  strokeWidth = 1.25,
  children,
  ...props
}: OrnamentProps & { size: [string, string?] }) {
  return (
    <svg
      data-ornament=""
      aria-hidden="true"
      focusable="false"
      viewBox={viewBox}
      width={size[0]}
      height={size[1]}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {children}
    </svg>
  );
}

/** Lotus bud: three petal curves from one point, centre petal tallest. */
export function Bud(props: OrnamentProps) {
  return (
    <Ornament size={["0.22em", "0.22em"]} {...props}>
      <path d="M12 21C9.2 16.5 9.2 9 12 3.5C14.8 9 14.8 16.5 12 21M12 21C8 19.6 5.2 15.8 5 10.5C8.2 12 10.8 15.6 12 21M12 21C16 19.6 18.8 15.8 19 10.5C15.8 12 13.2 15.6 12 21" />
    </Ornament>
  );
}

/** Five-petal flower in radial symmetry around an open bindu. */
export function Bloom({ filled = false, ...props }: OrnamentProps & { filled?: boolean }) {
  return (
    <Ornament size={["0.2em", "0.2em"]} {...props}>
      {[0, 72, 144, 216, 288].map((angle) => (
        <path
          key={angle}
          d="M12 9.8C9.6 7.4 9.9 4 12 2.6C14.1 4 14.4 7.4 12 9.8Z"
          transform={`rotate(${angle} 12 12)`}
          className={filled ? "fill-powder-rose/40" : undefined}
        />
      ))}
      <circle cx="12" cy="12" r="1.4" />
    </Ornament>
  );
}

/** Vine tendril: an S-curve that ends in a spiral, with one petal-shaped leaf. */
export function Tendril(props: OrnamentProps) {
  return (
    <Ornament size={["0.32em", "0.32em"]} strokeWidth={1} {...props}>
      <path d="M3 21C7.5 20.5 8.5 15.5 11 12.5S15.5 5 19 5.5C21.6 6 21.6 9.8 19 10.2C17.2 10.4 16.6 8.4 18 7.8" />
      <path d="M9.6 14.4C7.4 12.6 7.4 10.2 9.4 8.8C10.8 10.6 11 12.6 9.6 14.4Z" />
    </Ornament>
  );
}

/** Alpona dot-curl: a dot with a short spiral unwinding from it. */
export function Bindu(props: OrnamentProps) {
  return (
    <Ornament size={["0.1em", "0.1em"]} strokeWidth={1} {...props}>
      <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
      <path d="M14.4 12C14.4 14.4 10.8 15 9.8 12.4C8.8 9.6 12.6 7.6 15.2 9.4C18.2 11.6 17 17.2 12.4 18" />
    </Ornament>
  );
}

/** Title flourish: mirrored alpona arms from a small central lotus.
 *  Fills its wrapper's width; the wrapper sets 40% of the name, max 320px. */
export function Flourish(props: OrnamentProps) {
  return (
    <Ornament viewBox="0 0 120 24" size={["100%"]} strokeWidth={1.5} {...props}>
      <path d="M60 21C57.4 16.8 57.4 11.6 60 7C62.6 11.6 62.6 16.8 60 21M60 21C56.2 20 53.6 17 53.2 13.2C56.2 14.2 58.6 17 60 21M60 21C63.8 20 66.4 17 66.8 13.2C63.8 14.2 61.4 17 60 21" />
      <path d="M66 20C78 22 88 19 96 13C101.5 8.8 108.5 9 110.4 13C111.8 16.2 108.4 18.2 106.2 16.2" />
      <path d="M54 20C42 22 32 19 24 13C18.5 8.8 11.5 9 9.6 13C8.2 16.2 11.6 18.2 13.8 16.2" />
      <circle cx="60" cy="3.2" r="0.9" fill="currentColor" stroke="none" />
    </Ornament>
  );
}
