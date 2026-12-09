/**
 * Abstract alpona-style mark standing in for a project visual (no fake screenshots).
 * Original line art: n petals around a centre, Petal Dust stroke, one Powder Rose fill.
 */
const PETAL = "M0 -6C-7 -16 -7 -30 0 -40C7 -30 7 -16 0 -6Z";

export function ProjectMark({ petals, className = "" }: { petals: number; className?: string }) {
  const angles = Array.from({ length: petals }, (_, i) => (360 / petals) * i);
  return (
    <svg viewBox="-50 -50 100 100" aria-hidden="true" className={className}>
      <g fill="none" className="stroke-petal-dust" strokeWidth="1" strokeLinecap="round">
        <circle r="46" strokeDasharray="0.5 3.5" />
        {angles.map((a) => (
          <path key={a} d={PETAL} transform={`rotate(${a})`} />
        ))}
        {angles.map((a) => (
          <circle key={`d${a}`} r="1.4" cy="-44" transform={`rotate(${a + 180 / petals})`} className="fill-petal-dust" />
        ))}
      </g>
      <circle r="5" className="fill-powder-rose stroke-petal-dust" strokeWidth="1" />
    </svg>
  );
}
