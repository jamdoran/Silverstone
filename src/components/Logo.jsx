// Wordmark + monogram for Silverstone Media.
export default function Logo({ compact = false }) {
  return (
    <span className={`logo ${compact ? 'logo--compact' : ''}`}>
      <svg className="logo__mark" viewBox="0 0 64 64" width="38" height="38" aria-hidden="true">
        <defs>
          <linearGradient id="logoG" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
            <stop stopColor="#22d3ee" />
            <stop offset="0.5" stopColor="#6366f1" />
            <stop offset="1" stopColor="#ec4899" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="15" fill="#0b1220" />
        <path
          d="M40.5 22.5c-1.6-2.9-4.7-4.8-8.6-4.8-5.4 0-9.2 3.1-9.2 7.6 0 4 2.6 6.1 7.8 7.4l2.6.7c3 .8 4.1 1.6 4.1 3.2 0 1.9-1.8 3.2-4.7 3.2-3 0-5-1.4-6.1-3.9"
          stroke="url(#logoG)"
          strokeWidth="4.5"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="44" cy="20" r="3.2" fill="url(#logoG)" />
      </svg>
      <span className="logo__text">
        <span className="logo__name">Silverstone</span>
        <span className="logo__sub">Media Solutions</span>
      </span>
    </span>
  )
}
