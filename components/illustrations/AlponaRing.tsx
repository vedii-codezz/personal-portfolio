/** A faint alpona ring: 16 petals, dots and two circles, in currentColor. Our own drawing (hero halo, work gallery accent). */
export function AlponaRing({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="-100 -100 200 200" className={className}>
      <g fill="none" stroke="currentColor" strokeWidth={0.6}>
        <circle r={62} />
        <circle r={99} />
        {Array.from({ length: 16 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 22.5})`}>
            <path d="M0-64C7-74 7-86 0-95C-7-86-7-74 0-64Z" />
            <circle cy={-97} r={1.2} fill="currentColor" stroke="none" transform="rotate(11.25)" />
          </g>
        ))}
      </g>
    </svg>
  );
}
