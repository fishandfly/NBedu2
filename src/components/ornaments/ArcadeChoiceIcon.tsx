import type { ChoiceOptionIcon } from '../../domain/types';

interface ArcadeChoiceIconProps {
  variant: ChoiceOptionIcon;
  className?: string;
}

export function ArcadeChoiceIcon({ variant, className }: ArcadeChoiceIconProps) {
  const common = {
    className,
    'aria-hidden': true,
    focusable: false
  } as const;

  if (variant === 'language') {
    return (
      <svg viewBox="0 0 64 64" {...common}>
        <rect x="10" y="10" width="36" height="42" rx="5" fill="#fff4c3" stroke="#6a3812" strokeWidth="4" />
        <path d="M18 22h20M18 30h18M18 38h14" stroke="#8c5d1f" strokeWidth="4" strokeLinecap="round" />
        <path
          d="M44 20c6 0 10 4 10 9s-3 8-9 8h-4V20h3z"
          fill="#d6383f"
          stroke="#7a1526"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <circle cx="47" cy="29" r="4" fill="#ffe37b" stroke="#7a1526" strokeWidth="3" />
        <path
          d="M42 42 54 50"
          stroke="#3d2712"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (variant === 'ethics') {
    return (
      <svg viewBox="0 0 64 64" {...common}>
        <path
          d="M32 10 50 16v14c0 12-7 20-18 24C21 50 14 42 14 30V16l18-6z"
          fill="#9be19e"
          stroke="#1c5a2f"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path d="M32 22v18" stroke="#1c5a2f" strokeWidth="4" strokeLinecap="round" />
        <path d="M23 24h18" stroke="#1c5a2f" strokeWidth="4" strokeLinecap="round" />
        <path d="M20 30h10l-5 8zM34 30h10l-5 8z" fill="#fff7d0" stroke="#1c5a2f" strokeWidth="3" strokeLinejoin="round" />
        <path d="M24 42h16" stroke="#fff7d0" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  if (variant === 'english') {
    return (
      <svg viewBox="0 0 64 64" {...common}>
        <rect x="8" y="12" width="48" height="40" rx="6" fill="#2d5fba" stroke="#153469" strokeWidth="4" />
        <path d="M14 20h36M14 44h36M20 14v36M44 14v36" stroke="#fff4d0" strokeWidth="4" opacity="0.9" />
        <path d="M18 18h12v12H18zM34 18h12v12H34zM18 34h12v12H18zM34 34h12v12H34z" fill="#4f8ef2" opacity="0.42" />
        <path d="M18 48c0-8 7-14 15-14s13 5 13 12c0 3-2 4-4 4H18v-2z" fill="#f6b73e" stroke="#7b4313" strokeWidth="3" />
        <path d="M24 23h5l3 7 3-7h5" fill="none" stroke="#cf2438" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (variant === 'history') {
    return (
      <svg viewBox="0 0 64 64" {...common}>
        <path
          d="M16 16h30c4 0 6 3 6 7v18c0 4-2 7-6 7H16c3-3 3-5 3-8V24c0-3 0-5-3-8z"
          fill="#f0cf90"
          stroke="#6a4214"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path d="M24 24h16M24 32h12M24 40h14" stroke="#7c5621" strokeWidth="4" strokeLinecap="round" />
        <circle cx="47" cy="18" r="8" fill="#f7edd2" stroke="#6a4214" strokeWidth="4" />
        <path d="M47 18V14M47 18l3 3" stroke="#a62734" strokeWidth="4" strokeLinecap="round" />
        <path d="M14 18v28M50 18v28" stroke="#a86f1b" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  if (variant === 'science' || variant === 'flask') {
    return (
      <svg viewBox="0 0 64 64" {...common}>
        <path
          d="M26 10h12l6 10-6 26H26l-6-26 6-10z"
          fill="#6ac6ff"
          stroke="#163b78"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <rect x="22" y="8" width="20" height="8" rx="3" fill="#d1f3ff" stroke="#163b78" strokeWidth="3" />
        <ellipse cx="32" cy="52" rx="16" ry="6" fill="#f1c03b" stroke="#6d4410" strokeWidth="3" />
      </svg>
    );
  }

  if (variant === 'arts' || variant === 'book') {
    return (
      <svg viewBox="0 0 64 64" {...common}>
        <rect x="8" y="12" width="48" height="38" rx="4" fill="#fff0ae" stroke="#5a3a12" strokeWidth="4" />
        <path d="M32 14v34" stroke="#b22a3b" strokeWidth="3" />
        <path d="M14 20h12M14 28h12M38 20h12M38 28h12" stroke="#7b5b24" strokeWidth="3" />
        <rect x="20" y="46" width="24" height="8" rx="3" fill="#cb8a25" stroke="#5a3a12" strokeWidth="3" />
      </svg>
    );
  }

  if (variant === 'note') {
    return (
      <svg viewBox="0 0 64 64" {...common}>
        <rect x="12" y="12" width="40" height="40" rx="4" fill="#fff7d2" stroke="#334a93" strokeWidth="4" />
        <path d="M20 22h24M20 30h24M20 38h14" stroke="#334a93" strokeWidth="4" strokeLinecap="round" />
        <path d="M44 18v24a6 6 0 11-4-5.65V24" fill="none" stroke="#151d4f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (variant === 'exam') {
    return (
      <svg viewBox="0 0 64 64" {...common}>
        <rect x="12" y="10" width="40" height="44" rx="4" fill="#fff7d2" stroke="#7b5b24" strokeWidth="4" />
        <path d="M22 22l6 6 14-14" fill="none" stroke="#d1283b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 36h24M20 44h18" stroke="#7b5b24" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  if (variant === 'heart') {
    return (
      <svg viewBox="0 0 64 64" {...common}>
        <rect x="10" y="10" width="44" height="44" rx="4" fill="#132b66" stroke="#0b1334" strokeWidth="4" />
        <path
          d="M32 48 17 34c-6-6-3-18 6-18 4 0 7 2 9 5 2-3 5-5 9-5 9 0 12 12 6 18L32 48z"
          fill="#d92a3f"
          stroke="#fff1bc"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (variant === 'job') {
    return (
      <svg viewBox="0 0 64 64" {...common}>
        <rect x="8" y="18" width="48" height="30" rx="4" fill="#ffefb0" stroke="#6a4b12" strokeWidth="4" />
        <rect x="24" y="10" width="16" height="10" rx="2" fill="#6a4b12" />
        <path d="M8 30h48" stroke="#6a4b12" strokeWidth="4" />
        <path d="M26 30h12v8H26z" fill="#d1283b" />
      </svg>
    );
  }

  if (variant === 'letter') {
    return (
      <svg viewBox="0 0 64 64" {...common}>
        <rect x="10" y="14" width="44" height="34" rx="4" fill="#fff7d2" stroke="#6a4b12" strokeWidth="4" />
        <path d="M12 18 32 34 52 18" fill="none" stroke="#d52f45" strokeWidth="4" strokeLinejoin="round" />
        <path d="M12 46l15-15M52 46 37 31" fill="none" stroke="#6a4b12" strokeWidth="4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" {...common}>
      <rect x="8" y="8" width="48" height="48" rx="4" fill="#d1283b" stroke="#fff0b0" strokeWidth="4" />
      <path d="M32 14v30M19 27l13-13 13 13" fill="none" stroke="#ffe972" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="18" y="44" width="28" height="8" rx="3" fill="#1f53a3" stroke="#fff0b0" strokeWidth="3" />
    </svg>
  );
}
