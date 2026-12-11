import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type LedgerHeadData = {
  title: ReactNode;
  support?: ReactNode;
};

export const DEFAULT_DATA: LedgerHeadData = {
  title: "",
};

export default function LedgerHead({
  data = DEFAULT_DATA,
  tone = "paper",
  className,
}: {
  data?: LedgerHeadData;
  tone?: "paper" | "dark";
  className?: string;
}) {
  const { title, support } = data;
  const dark = tone === "dark";

  return (
    <header className={cn("grid gap-y-5", className)}>
      <div
        className={cn(
          "flex justify-between items-center flex-wrap md:border-t-2 md:pt-4",
          dark ? "md:border-[#F1F4E9]/30" : "md:border-[#16261B]",
        )}
      >
        <h2
          className={cn(
            "max-w-xl text-balance text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.04] font-black tracking-[-0.02em]",
            dark ? "text-[#F1F4E9]" : "text-[#16261B]",
          )}
        >
          {title}
        </h2>
        {support ? (
          <p
            className={cn(
              "mt-5 max-w-xl text-[1.0625rem] leading-relaxed",
              dark ? "text-[#F1F4E9]/70" : "text-[#47594B]",
            )}
          >
            {support}
          </p>
        ) : null}
      </div>
    </header>
  );
}
