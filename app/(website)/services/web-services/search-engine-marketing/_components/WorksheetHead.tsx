import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "paper" | "cream" | "navy";

const TONES: Record<
  Tone,
  {  dash: string; title: string; support: string }
> = {
  paper: {
    dash: "bg-[#132B3F]/25",
    title: "text-[#0E2231]",
    support: "text-muted-foreground",
  },
  cream: {
    dash: "bg-[#132B3F]/25",
    title: "text-[#132B3F]",
    support: "text-[#132B3F]/75",
  },
  navy: {
    dash: "bg-[#FFF4DE]/30",
    title: "text-[#FFF4DE]",
    support: "text-[#FFF4DE]/70",
  },
};

export default function WorksheetHead({
  title,
  support,
  tone = "paper",
  className,
}: {
  title: ReactNode;
  support?: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  const t = TONES[tone];

  return (
    <header className={cn("grid gap-y-5 md:grid-cols-12 md:gap-x-8", className)}>
    
      <div className="md:col-span-10">
        <h2 className={cn("max-w-[21ch] text-[clamp(2.1rem,4.6vw,3.6rem)] font-black leading-[1.02] tracking-[-0.025em] text-balance", t.title)}>
          {title}
        </h2>
        {support ? (
          <p
            className={cn(
              "mt-6 max-w-[56ch] text-[1.0625rem] leading-relaxed",
              t.support,
            )}
          >
            {support}
          </p>
        ) : null}
      </div>
    </header>
  );
}
