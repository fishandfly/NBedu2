interface CampusBackdropProps {
  className?: string;
}

export function CampusBackdrop({ className }: CampusBackdropProps) {
  return (
    <svg
      viewBox="0 0 360 180"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="360" height="180" fill="#2ea8ef" />
      <rect y="110" width="360" height="70" fill="#4ea049" />
      <g fill="#dff7ff">
        <path d="M34 28c6-10 23-10 29 0 14-6 28 13 16 24H20C8 41 19 24 34 28z" />
        <path d="M180 18c7-11 27-11 34 0 17-5 31 13 18 25h-67c-12-12 0-29 15-25z" />
        <path d="M287 30c5-9 18-9 24 0 12-4 23 10 14 19h-54c-9-9 2-22 16-19z" />
      </g>
      <g>
        <rect x="27" y="70" width="56" height="72" fill="#8b6a45" />
        <rect x="277" y="70" width="56" height="72" fill="#8b6a45" />
        <rect x="78" y="58" width="204" height="84" fill="#9e7c55" />
        <rect x="95" y="72" width="170" height="52" fill="#7a5a38" />
        <rect x="160" y="42" width="42" height="100" fill="#9e7c55" />
        <circle cx="181" cy="67" r="12" fill="#ece3b1" />
        <path d="M181 67V58M181 67l8 5" stroke="#6d5435" strokeWidth="3" strokeLinecap="round" />
        <rect x="169" y="92" width="24" height="50" fill="#6d5435" />
        <g fill="#dbc99c">
          <rect x="109" y="80" width="20" height="44" />
          <rect x="138" y="80" width="20" height="44" />
          <rect x="204" y="80" width="20" height="44" />
          <rect x="233" y="80" width="20" height="44" />
        </g>
      </g>
      <g fill="#1c7533">
        <ellipse cx="112" cy="144" rx="10" ry="16" />
        <ellipse cx="134" cy="144" rx="10" ry="16" />
        <ellipse cx="229" cy="144" rx="10" ry="16" />
        <ellipse cx="249" cy="144" rx="10" ry="16" />
      </g>
      <rect y="142" width="360" height="6" fill="#b87d23" />
      <rect y="148" width="360" height="6" fill="#8f5d13" />
    </svg>
  );
}
