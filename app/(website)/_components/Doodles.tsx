import type { ReactNode, SVGProps } from "react";

type DoodleProps = SVGProps<SVGSVGElement>;

export function Sparkle({ className, ...props }: DoodleProps) {
  
  const petals = [0, 72, 144, 216, 288];

  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {petals.map((angle) => (
        <ellipse
          key={angle}
          cx="12"
          cy="6.8"
          rx="3.1"
          ry="4.3"
          fill="currentColor"
          transform={`rotate(${angle} 12 12)`}
        />
      ))}
    </svg>
  );
}

export function Orbit({ className, ...props }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <circle cx="60" cy="60" r="58" strokeWidth="1" opacity="0.35" />
      <circle cx="60" cy="60" r="40" strokeWidth="1" opacity="0.55" />
      <circle cx="60" cy="60" r="22" strokeWidth="1" opacity="0.8" />
      <circle cx="60" cy="118" r="4" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function SwooshArrow({ className, ...props }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 140 80"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M4 8c30-6 62 2 84 20 12 10 20 24 24 40" strokeWidth="2.5" />
      <path d="M96 66c6 4 12 6 16 2M112 68c2-8 6-14 12-18" strokeWidth="2.5" />
    </svg>
  );
}

/** Straight hand-drawn arrow - points right, for list and CTA rows. */
export function SketchArrow({ className, ...props }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 60 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M2 13c14-3 30-4 46-3" strokeWidth="2" />
      <path d="M40 5c4 3 6 5 8 5-3 2-5 5-6 8" strokeWidth="2" />
    </svg>
  );
}

export function Halftone({ className, ...props }: DoodleProps) {
  const dots = [];
  for (let row = 0; row < 6; row += 1) {
    for (let col = 0; col < 6; col += 1) {
      dots.push(
        <circle
          key={`${row}-${col}`}
          cx={6 + col * 11}
          cy={6 + row * 11}
          r={Math.max(0.6, 3 - (row + col) * 0.4)}
          fill="currentColor"
        />,
      );
    }
  }
  return (
    <svg
      viewBox="0 0 66 66"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {dots}
    </svg>
  );
}

/** Horizontal wavy line - pixelfrog-style flourish under big statements. */
export function Squiggle({ className, ...props }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 240 14"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M2 7c8-10 20-10 28 0s20 10 28 0 20-10 28 0 20 10 28 0 20-10 28 0 20 10 28 0 20-10 28 0 20 10 28 0 20-10 30 0"
        strokeWidth="5"
      />
    </svg>
  );
}

export function PlusGrid({ className, ...props }: DoodleProps) {
  const marks = [];
  for (let row = 0; row < 4; row += 1) {
    for (let col = 0; col < 4; col += 1) {
      marks.push(
        <path
          key={`${row}-${col}`}
          d={`M${8 + col * 16} ${5 + row * 16}v6M${5 + col * 16} ${8 + row * 16}h6`}
          strokeWidth="1.6"
          strokeLinecap="round"
        />,
      );
    }
  }
  return (
    <svg
      viewBox="0 0 62 62"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {marks}
    </svg>
  );
}

export function DoodleLayer({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 select-none ${className ?? ""}`}
    >
      {children}
    </div>
  );
}
