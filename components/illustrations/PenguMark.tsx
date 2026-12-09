/** Small original line drawing of a penguin for the Fun section. Decorative. */
export function PenguMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 100" aria-hidden="true" className={className}>
      <g fill="none" className="stroke-petal-dust" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M40 8C22 8 14 30 14 56C14 80 24 92 40 92C56 92 66 80 66 56C66 30 58 8 40 8Z" />
        <path d="M40 38C29 38 25 50 25 63C25 78 31 86 40 86C49 86 55 78 55 63C55 50 51 38 40 38Z" className="fill-powder-rose" fillOpacity="0.3" />
        <path d="M14 50C8 58 6 66 8 72M66 50C72 58 74 66 72 72" />
        <path d="M36.5 29H43.5L40 33.5Z" className="fill-petal-dust" />
        <path d="M33 91C30 95 26 96 24 95M47 91C50 95 54 96 56 95" />
      </g>
      <circle cx="33" cy="24" r="1.8" className="fill-espresso" />
      <circle cx="47" cy="24" r="1.8" className="fill-espresso" />
    </svg>
  );
}
