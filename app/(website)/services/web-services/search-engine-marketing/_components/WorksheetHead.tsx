import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "paper" | "cream" | "navy";

const TONES: Record<Tone, { dash: string; title: string; support: string }> = {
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

export type WorksheetHeadData = {
  title: ReactNode;
  support?: ReactNode;
};

export const DEFAULT_DATA: WorksheetHeadData = {
  title: "",
};

export default function WorksheetHead({
  data = DEFAULT_DATA,
  tone = "paper",
  className,
}: {
  data?: WorksheetHeadData;
  tone?: Tone;
  className?: string;
}) {
  const { title, support } = data;
  const t = TONES[tone];

  return (
    <header className={cn("", className)}>
      <div className="flex flex-col md:flex-row justify-between items-center ">
        <h2
          className={cn(
            " text-[clamp(2.1rem,4.6vw,3.6rem)] max-w-2xl font-black leading-[1.02] tracking-tight text-balance",
            t.title,
          )}
        >
          {title}
        </h2>
        {support ? (
          <p
            className={cn(
              "mt-6 max-w-xl  text-[1.0625rem] leading-relaxed",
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
