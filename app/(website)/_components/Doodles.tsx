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

/** Shopping-cart doodle - two wheels + basket - for ecommerce pages */
export function Cart({ className, ...props }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <circle cx="5.5" cy="17.5" r="2.5" />
      <circle cx="17.5" cy="17.5" r="2.5" />
      <path d="M3 6l2 2 2-2 2 4" />
      <path d="M5 8h12l2-5H4l2 5z" />
    </svg>
  );
}

/** Price-tag doodle - rotated tag shape for stickers */
export function PriceTag({ className, ...props }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect
        x="3"
        y="5"
        width="18"
        height="18"
        rx="4"
        transform="rotate(-8 12 14)"
      />
      <circle cx="12" cy="14" r="2.5" fill="white" />
      <path
        d="M20 6l4-4"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Funnel / triangle funnel shape for conversion journey visuals */
export function Funnel({ className, ...props }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 80 60"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M8 4l32 16 32-16" />
      <path d="M18 24l22 12 22-12" strokeWidth="2" opacity="0.7" />
      <path d="M28 36l12 8 12-8" strokeWidth="2" opacity="0.4" />
      <line x1="40" y1="44" x2="40" y2="56" strokeWidth="1.5" opacity="0.9" />
    </svg>
  );
}

/** Star doodle — for influencer / creator sparkle */
export function Star({ className, ...props }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <polygon points="12,2 15,9 22,9 16,13 18,20 12,16 6,20 8,13 2,9 9,9" />
    </svg>
  );
}

/** Heart doodle — for engagement / audience */
export function Heart({ className, ...props }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12 21s-6-4.5-9.5-8.5C-1 8.5 4 4.5 8 7c2 1 3 2.5 4 3.5 1-1 2-2.5 4-3.5 4-2.5 9 1.5 5.5 5.5C18 16.5 12 21 12 21z" />
    </svg>
  );
}

/** Camera doodle — content creation visual */
export function Camera({ className, ...props }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="4" y="6" width="16" height="12" rx="2" />
      <circle cx="12" cy="12" r="3" />
      <circle cx="17" cy="9" r="1" fill="currentColor" stroke="none" />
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

/** Target / bullseye doodle — for ads / targeting */
export function Target({ className, ...props }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <circle cx="20" cy="20" r="14" />
      <circle cx="20" cy="20" r="9" />
      <circle cx="20" cy="20" r="4" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Megaphone doodle — for advertising / campaigns */
export function Megaphone({ className, ...props }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M9 6l-3 3 6 6-6 6 3 3 6-6 6 6 3-3-6-6 6-6-3-3-6 6z" />
      <path d="M3 11h6" strokeWidth="1.5" />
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
