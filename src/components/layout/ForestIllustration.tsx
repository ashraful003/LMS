/** Decorative snow-capped mountains + pine forest backdrop for the light PageHero variant. */
export function ForestIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
      preserveAspectRatio="xMaxYMax slice"
    >
      <path d="M40 220 L150 70 L220 160 L300 50 L380 220 Z" fill="#bfdcff" opacity="0.6" />
      <path d="M240 220 L360 60 L430 150 L500 40 L620 220 Z" fill="#a9cdfb" opacity="0.55" />
      <path d="M150 70 L220 160 L180 160 Z" fill="#f6faff" opacity="0.9" />
      <path d="M360 60 L430 150 L390 150 Z" fill="#f6faff" opacity="0.9" />
      <path d="M300 50 L380 220 L340 220 L300 120 L270 190 L240 190 Z" fill="#f6faff" opacity="0.7" />

      {[80, 130, 470, 520, 560].map((x, i) => (
        <g key={x} transform={`translate(${x} ${180 - (i % 2) * 10})`} opacity="0.7">
          <polygon points="0,0 -14,34 14,34" fill="#5c8bff" />
          <polygon points="0,14 -18,44 18,44" fill="#3466f6" />
          <rect x="-3" y="44" width="6" height="10" fill="#8bb0ff" />
        </g>
      ))}
    </svg>
  );
}
