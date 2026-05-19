import type { CSSProperties } from 'react';

interface ArcadeFigureProps {
  variant: 'boy' | 'girl' | 'teacher';
  className?: string;
  flipped?: boolean;
}

const hairColors = {
  boy: '#2f170d',
  girl: '#26140b',
  teacher: '#302117'
};

const outfitColors = {
  boy: '#4d89cb',
  girl: '#db5e77',
  teacher: '#a36a34'
};

export function ArcadeFigure({ variant, className, flipped = false }: ArcadeFigureProps) {
  const style: CSSProperties | undefined = flipped ? { transform: 'scaleX(-1)' } : undefined;
  const hair = hairColors[variant];
  const outfit = outfitColors[variant];
  const isTeacher = variant === 'teacher';

  return (
    <svg
      viewBox="0 0 160 220"
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="#24120b" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <ellipse cx="80" cy="208" rx="44" ry="8" fill="rgba(48, 24, 13, 0.22)" stroke="none" />
        <path
          d="M52 84c-10 11-15 27-15 50v34h86v-33c0-27-18-51-43-51h-28z"
          fill={outfit}
        />
        <path
          d={
            isTeacher
              ? 'M111 108c17 8 26 22 26 34 0 7-3 11-10 11-7 0-12-3-19-7l-10-5'
              : 'M118 110c12 7 18 16 18 29 0 7-4 10-9 10-7 0-12-4-17-7l-11-8'
          }
          fill={isTeacher ? '#f2c19d' : '#f3c9a8'}
        />
        <path
          d={
            isTeacher
              ? 'M109 111l27 12-5 12-31-12z'
              : 'M114 112l20 16-8 10-23-17z'
          }
          fill={outfit}
        />
        <path d="M79 16c-28 0-48 21-48 49 0 35 22 62 49 62 27 0 49-27 49-62 0-28-20-49-50-49z" fill="#f6cda6" />
        <path
          d={
            variant === 'girl'
              ? 'M32 60c0-31 22-49 49-49 17 0 31 7 40 20l4 31c-7-6-17-10-29-10-16 0-29 6-41 17l-10 21c-8-8-13-18-13-30z'
              : variant === 'teacher'
                ? 'M33 60c3-28 25-48 50-48 22 0 42 12 47 34-11-7-24-10-38-10-25 0-43 10-59 24z'
                : 'M33 58c0-26 18-46 48-46 22 0 41 11 49 34-17-8-27-10-40-10-18 0-33 5-48 22z'
          }
          fill={hair}
        />
        {variant === 'girl' ? (
          <>
            <circle cx="37" cy="77" r="14" fill={hair} />
            <circle cx="123" cy="77" r="14" fill={hair} />
            <path d="M58 40h46" stroke="#f4d05e" strokeWidth="6" />
          </>
        ) : null}
        <ellipse cx="61" cy="77" rx="8" ry="12" fill="#fff" />
        <ellipse cx="100" cy="77" rx="8" ry="12" fill="#fff" />
        <circle cx="62" cy="79" r="4" fill="#24120b" />
        <circle cx="99" cy="79" r="4" fill="#24120b" />
        {variant === 'teacher' ? (
          <>
            <circle cx="61" cy="77" r="14" fill="none" />
            <circle cx="100" cy="77" r="14" fill="none" />
            <path d="M75 77h11" />
          </>
        ) : null}
        <path d="M70 96c4 2 11 2 18 0" fill="none" />
        <path
          d={
            variant === 'teacher'
              ? 'M59 103c7 8 26 8 34-2'
              : variant === 'girl'
                ? 'M60 103c6 11 22 11 30 0'
                : 'M61 104c6 8 21 8 28 0'
          }
          fill="none"
        />
        <circle cx="51" cy="94" r="4" fill="#e88f88" stroke="none" />
        <circle cx="110" cy="94" r="4" fill="#e88f88" stroke="none" />
        <path
          d={
            variant === 'teacher'
              ? 'M49 170c8 8 21 11 31 11 9 0 22-3 31-11'
              : 'M48 172c7 7 20 10 32 10 12 0 24-3 32-10'
          }
          fill="#efead8"
        />
        <path d="M60 126h40v16H60z" fill="#f1f1f1" />
        <path
          d={
            variant === 'girl'
              ? 'M63 124l17 16 17-16'
              : variant === 'teacher'
                ? 'M61 125l19 17 19-17'
                : 'M64 124l16 16 16-16'
          }
          fill="#e3b73e"
        />
        <path d="M59 167v31M101 167v31" />
        <path d="M46 210h26M88 210h26" />
        {isTeacher ? (
          <path d="M133 118l14-20" stroke="#e9c76f" />
        ) : null}
      </g>
    </svg>
  );
}
