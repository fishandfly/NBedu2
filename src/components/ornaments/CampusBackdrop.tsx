interface CampusBackdropProps {
  className?: string;
}

export function CampusBackdrop({ className }: CampusBackdropProps) {
  return (
    <svg
      viewBox="0 0 360 220"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#74c9ff" />
          <stop offset="48%" stopColor="#ffd57b" />
          <stop offset="100%" stopColor="#d5675f" />
        </linearGradient>
        <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#66b66b" />
          <stop offset="100%" stopColor="#29713d" />
        </linearGradient>
        <linearGradient id="track" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f7d39f" />
          <stop offset="100%" stopColor="#cd8c47" />
        </linearGradient>
      </defs>
      <rect width="360" height="220" fill="url(#sky)" />
      <circle cx="282" cy="58" r="26" fill="#ffef9d" opacity="0.9" />
      <path d="M0 94c31-10 57-13 83-7 18 4 35 12 54 12 26 0 40-11 67-18 28-7 56-3 82 12 18 11 43 12 74 1v34H0z" fill="#c8ecff" opacity="0.42" />
      <g fill="#fff5df">
        <path d="M35 40c6-12 28-12 34 0 13-6 29 11 18 23H20c-10-10 2-29 15-23z" />
        <path d="M164 28c8-13 27-13 35 0 17-6 33 11 20 24h-69c-11-11 0-31 14-24z" />
      </g>
      <rect y="132" width="360" height="88" fill="url(#ground)" />
      <path d="M0 152h360v44H0z" fill="url(#track)" />
      <path d="M0 168h360" stroke="#fff7db" strokeWidth="3" strokeDasharray="18 8" opacity="0.7" />
      <path d="M0 184h360" stroke="#fff7db" strokeWidth="3" strokeDasharray="18 8" opacity="0.55" />

      <g transform="translate(48 52)">
        <rect x="0" y="50" width="264" height="78" fill="#9f7650" />
        <rect x="18" y="38" width="228" height="66" fill="#b48a62" />
        <rect x="34" y="52" width="196" height="40" fill="#714d30" />
        <rect x="116" y="20" width="32" height="108" fill="#a57d56" />
        <path d="M14 50 132 0 250 50" fill="#8a5b34" />
        <path d="M46 50 132 16 218 50" fill="#6c4422" />
        <rect x="122" y="68" width="20" height="60" fill="#4b2f1b" />
        <g fill="#dac59b">
          <rect x="54" y="60" width="22" height="32" />
          <rect x="84" y="60" width="22" height="32" />
          <rect x="158" y="60" width="22" height="32" />
          <rect x="188" y="60" width="22" height="32" />
        </g>
        <g fill="#356f8b">
          <rect x="-16" y="70" width="28" height="58" />
          <rect x="252" y="70" width="28" height="58" />
        </g>
        <path d="M132 34c10 0 18 8 18 18s-8 18-18 18-18-8-18-18 8-18 18-18z" fill="#efe6c1" />
        <path d="M132 52V42M132 52l10 6" stroke="#6b4e33" strokeWidth="4" strokeLinecap="round" />
      </g>

      <g opacity="0.9">
        <path d="M64 120h34v10H64z" fill="#cf2a48" />
        <path d="M262 120h34v10h-34z" fill="#2e73cd" />
        <path d="M74 116h14v16H74zM272 116h14v16h-14z" fill="#fff6c2" />
      </g>

      <g fill="#2d7a39">
        <ellipse cx="82" cy="138" rx="16" ry="24" />
        <ellipse cx="104" cy="142" rx="13" ry="20" />
        <ellipse cx="258" cy="138" rx="16" ry="24" />
        <ellipse cx="280" cy="142" rx="13" ry="20" />
      </g>

      <g opacity="0.66">
        <path d="M14 154c19-8 34-12 52-12 16 0 35 6 52 12 20 7 34 10 58 10 24 0 41-4 60-11 17-6 31-11 46-11 16 0 33 4 54 12v16H14z" fill="#f8e3a4" />
      </g>
    </svg>
  );
}
