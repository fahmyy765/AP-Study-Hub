// Brand mark: a small "atom" icon in a gradient badge that bridges the two
// subject colors — emerald (Biology) → orange (Chemistry). One electron slowly
// orbits for a subtle bit of life. Scales cleanly from the navbar to the hero.
export default function Logo({ size = 36, className = '' }) {
  return (
    <span
      className={`relative grid shrink-0 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-emerald-400 via-teal-400 to-orange-400 shadow ${className}`}
      style={{ height: size, width: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" className="h-[72%] w-[72%]" fill="none">
        {/* three crossed orbital rings */}
        <g stroke="white" strokeWidth="2.2" opacity="0.95">
          <ellipse cx="24" cy="24" rx="20" ry="8.5" />
          <ellipse cx="24" cy="24" rx="20" ry="8.5" transform="rotate(60 24 24)" />
          <ellipse cx="24" cy="24" rx="20" ry="8.5" transform="rotate(120 24 24)" />
        </g>
        {/* nucleus */}
        <circle cx="24" cy="24" r="4.5" fill="white" />
        {/* a single electron orbiting the nucleus (SVG-native rotation) */}
        <g>
          <circle cx="44" cy="24" r="2.6" fill="white" />
          <animateTransform
            attributeName="transform"
            attributeType="XML"
            type="rotate"
            from="0 24 24"
            to="360 24 24"
            dur="6s"
            repeatCount="indefinite"
          />
        </g>
      </svg>
    </span>
  )
}
