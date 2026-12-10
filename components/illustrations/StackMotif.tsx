/**
 * Four original Alpona-inspired line icons for the Tech Stack cards (docs/Design.md, V2 Phase 03), one per card:
 * Languages, Creative development, AI/ML and backend, Tools and deployment. Paths use pathLength 1 so
 * .rv-draw can stroke them in. Decorative.
 */
const ICONS = [
  // two petal-curved chevrons around a bindu
  ["M19 14C14 18 11 21 9 24C11 27 14 30 19 34", "M29 14C34 18 37 21 39 24C37 27 34 30 29 34", "M24 21.5A2.5 2.5 0 1 1 24 26.5A2.5 2.5 0 1 1 24 21.5"],
  // an unrolling curl with a leaf
  ["M12 40C20 36 24 30 24 23C24 16 19 12 15 14C11 16 12 22 16 22C19 22 20 18 18 17", "M24 30C29 25 35 24 40 26C36 32 30 33 24 30Z"],
  // three bindu nodes joined by petal arcs
  ["M14 13A3 3 0 1 1 14 19A3 3 0 1 1 14 13", "M34 13A3 3 0 1 1 34 19A3 3 0 1 1 34 13", "M24 31A3 3 0 1 1 24 37A3 3 0 1 1 24 31", "M17 15C21 11 27 11 31 15", "M13 19C13 25 17 30 21 33", "M35 19C35 25 31 30 27 33"],
  // a lotus bud on a stem rising from a base line
  ["M24 40V22", "M24 22C19 18 19 11 24 7C29 11 29 18 24 22Z", "M24 25C19 25 16 22 15 18C19 18 22 20 24 25", "M24 25C29 25 32 22 33 18C29 18 26 20 24 25", "M11 40H37"],
];

export function StackMotif({ index, className = "" }: { index: number; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <g fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="stroke-deco">
        {ICONS[index % ICONS.length].map((d) => (
          <path key={d} d={d} pathLength={1} className="rv-draw" />
        ))}
      </g>
    </svg>
  );
}
