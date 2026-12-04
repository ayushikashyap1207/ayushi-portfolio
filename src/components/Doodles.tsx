type DoodleProps = {
  className?: string;
};

export function FlowerMark({ className = "" }: DoodleProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {Array.from({ length: 8 }).map((_, index) => (
        <ellipse
          key={index}
          cx="32"
          cy="18.5"
          rx="6.2"
          ry="13"
          stroke="currentColor"
          strokeWidth="1.4"
          transform={`rotate(${index * 45} 32 32)`}
        />
      ))}
      <circle cx="32" cy="32" r="3.6" fill="currentColor" />
    </svg>
  );
}

export function Squiggle({ className = "" }: DoodleProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M3 16c10-13 17 5 27-3s15 8 25 1 16 4 27-4 16 5 29-3"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Sparkle({ className = "" }: DoodleProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M20 2c1.2 10.4 7.6 16.8 18 18-10.4 1.2-16.8 7.6-18 18-1.2-10.4-7.6-16.8-18-18 10.4-1.2 16.8-7.6 18-18Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowNote({ className = "" }: DoodleProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 110 90"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M8 12c14 30 34 47 68 52"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M62 50c6 6 11 11 14 14-6 1-12 3-18 6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
