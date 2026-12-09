/**
 * One family of small original alpona motifs for the Tech Stack groups: the same dotted ring and
 * centre bindu, with 3, 4, 5 or 6 petals. Decorative.
 */
const PETAL = "M0 -4C-3.2 -7 -3.2 -11 0 -13.5C3.2 -11 3.2 -7 0 -4Z";
const COUNTS = [3, 4, 5, 6];

export function StackMotif({ index, className = "" }: { index: number; className?: string }) {
  const n = COUNTS[index % COUNTS.length];
  return (
    <svg viewBox="-20 -20 40 40" aria-hidden="true" className={className}>
      <g fill="none" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" className="stroke-petal-dust">
        <circle r="17.5" strokeDasharray="0.1 3.6" strokeWidth="1.6" />
        {Array.from({ length: n }, (_, i) => (
          <path key={i} d={PETAL} transform={`rotate(${(360 / n) * i})`} />
        ))}
      </g>
      <circle r="1.8" className="fill-petal-dust" />
    </svg>
  );
}
