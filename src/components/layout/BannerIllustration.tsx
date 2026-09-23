/** Decorative layered-mountain illustration used as the banner backdrop, matching the reference design. */
export function BannerIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 520 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
      preserveAspectRatio="xMaxYMax slice"
    >
      <path d="M0 220 L90 90 L150 160 L210 70 L270 220 Z" fill="#bfdcff" opacity="0.55" />
      <path d="M120 220 L230 60 L300 150 L360 40 L470 220 Z" fill="#a9cdfb" opacity="0.6" />
      <path d="M260 220 L340 110 L400 180 L470 90 L520 220 Z" fill="#dceafe" opacity="0.7" />
      <g opacity="0.9">
        <path d="M300 150 L340 110 L360 130 L370 118 L400 150 L390 165 Z" fill="#f6faff" />
        <path d="M470 90 L490 65 L520 100 L520 130 L470 150 Z" fill="#f6faff" />
      </g>
      <circle cx="440" cy="45" r="26" fill="#fff" opacity="0.85" />
    </svg>
  );
}
