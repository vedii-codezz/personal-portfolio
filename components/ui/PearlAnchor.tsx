/** A point where the site pearl rests in its section (components/motion/SitePearl.tsx). Default: inline,
 * just after the text it follows. pin: in a long section, the viewport height share the pearl stays at. */
export function PearlAnchor({ pin, className = "ml-[calc(0.25em+var(--pearl)/2)] inline-block size-0 align-middle" }: { pin?: number; className?: string }) {
  return <span aria-hidden="true" data-pearl-anchor={pin ?? ""} className={className} />;
}
