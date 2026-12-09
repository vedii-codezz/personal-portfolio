/** Four small original alpona line motifs, one per Tech Stack group. Decorative. */
const MOTIFS = [
  // bindu spiral
  <path key="0" d="M20 20m-1.5 0a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0M20 14C26 14 27 22 22 24C16 26 12 20 14 15C16 9 26 8 30 14C34 21 30 30 22 31" />,
  // three-petal fan
  <path key="1" d="M20 32C14 26 12 16 20 8C28 16 26 26 20 32ZM20 32C12 30 6 24 6 16C14 18 18 24 20 32ZM20 32C28 30 34 24 34 16C26 18 22 24 20 32Z" />,
  // four-petal alpona flower with ring
  <path key="2" d="M20 20m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0M20 17C16 12 17 7 20 4C23 7 24 12 20 17ZM20 23C24 28 23 33 20 36C17 33 16 28 20 23ZM17 20C12 24 7 23 4 20C7 17 12 16 17 20ZM23 20C28 16 33 17 36 20C33 23 28 24 23 20Z" />,
  // nested diamonds with corner dots
  <path key="3" d="M20 6L34 20L20 34L6 20ZM20 13L27 20L20 27L13 20ZM20 2.5v.01M37.5 20h.01M20 37.5v.01M2.5 20h.01" />,
];

export function StackMotif({ index, className = "" }: { index: number; className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
      <g fill="none" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="stroke-petal-dust">
        {MOTIFS[index % MOTIFS.length]}
      </g>
    </svg>
  );
}
