"use client";

import { CheckCircle2 } from "lucide-react";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { Squiggle } from "@/app/(website)/_components/Doodles";
import { cn } from "@/lib/utils";
import type { CaseStudyBlock } from "@/lib/constant/portfolio";

type CaseStudyBodyProps = {
  body: CaseStudyBlock[];
};

export default function CaseStudyBody({ body }: CaseStudyBodyProps) {
  return (
    <div className="mx-auto mt-14 max-w-[68ch] md:mt-20">
      <ScrollStagger gap={0.06}>
        {body.map((block, index) => {
          const key =
            block.type === "list" ? block.items.join(" ") : block.text;

          if (block.type === "heading") {
            const isChallenge = block.text.toLowerCase().includes("challenge");

            return (
              <ScrollStaggerItem key={key}>
                <div className="mt-12 first:mt-0">
                  <h2 className="text-[clamp(1.35rem,2.6vw,1.9rem)] leading-[1.15] font-black tracking-tight text-[#132B3F] text-balance">
                    {block.text}
                  </h2>
                  <Squiggle
                    aria-hidden="true"
                    className={cn(
                      "mt-2 w-28",
                      isChallenge ? "text-[#FF8A5C]" : "text-[#FFD84D]",
                    )}
                  />
                </div>
              </ScrollStaggerItem>
            );
          }

          if (block.type === "list") {
            return (
              <ScrollStaggerItem key={key}>
                <ul className="mt-6 space-y-3">
                  {block.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 leading-relaxed text-[#132B3F]/80"
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 size-4 shrink-0 text-[#FF8A5C]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </ScrollStaggerItem>
            );
          }

          // Paragraph - the challenge paragraph gets pulled into a callout
          const prev = body[index - 1];
          const isChallenge =
            prev?.type === "heading" &&
            prev.text.toLowerCase().includes("challenge");

          if (isChallenge) {
            return (
              <ScrollStaggerItem key={key}>
                <div className="mt-6 rounded-[1.5rem] border-l-4 border-[#FF8A5C] bg-[#FFF4DE] px-6 py-6 md:px-8">
                  <p className="text-[0.65rem] font-extrabold tracking-[0.18em] text-[#FF8A5C] uppercase">
                    The brief we inherited
                  </p>
                  <p className="mt-3 text-lg leading-relaxed text-[#132B3F]/85">
                    {block.text}
                  </p>
                </div>
              </ScrollStaggerItem>
            );
          }

          return (
            <ScrollStaggerItem key={key}>
              <p className="mt-6 text-lg leading-[1.75] text-[#132B3F]/80">
                {block.text}
              </p>
            </ScrollStaggerItem>
          );
        })}
      </ScrollStagger>
    </div>
  );
}
