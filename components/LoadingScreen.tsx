"use client";

export default function LoadingScreen({ progress }: { progress: number }) {
  const displayProgress = String(Math.min(100, Math.round(progress)));

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 flex items-end bg-[#062b43] px-5 py-7 text-white sm:px-8 sm:py-10"
    >
      <p className="font-sans text-[clamp(7rem,25vw,23rem)] leading-[0.7] font-black tracking-[-0.09em] tabular-nums">
        {displayProgress}
        <span className="ml-[0.03em] text-[0.32em] tracking-[-0.06em]">%</span>
      </p>
    </div>
  );
}
