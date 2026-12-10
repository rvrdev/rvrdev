/** RR mark. Uses currentColor, so it follows the light/dark theme with the text. */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="257 303 510 417" className={className} role="img" aria-label="Rayan Reynaldo logo">
      <path fill="currentColor" d="M334 313H612A90 90 0 0 1 653 483L757 627H693L554 435H610A35 35 0 0 0 610 365H440L690 710H412A90 90 0 0 1 371 540L267 396H331L470 588H414A35 35 0 0 0 414 658H584Z" />
    </svg>
  )
}
