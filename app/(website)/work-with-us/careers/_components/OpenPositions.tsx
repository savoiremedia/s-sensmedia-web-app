"use client";

import { useLenis } from "lenis/react";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { Button } from "@/components/ui/button";
import { type Job, OPEN_POSITIONS } from "@/lib/constant/careers";
import { cn } from "@/lib/utils";
import { Sparkle, Squiggle } from "@/app/(website)/_components/Doodles";
import ApplyForm from "./ApplyForm";

const CARD_ROTATIONS = ["-rotate-1", "rotate-1", "-rotate-2", "rotate-2"];

const TYPE_STYLES: Record<Job["type"], string> = {
  "Full-time": "bg-[#FFD84D] text-[#132B3F]",
  Internship: "bg-[#FF8A5C] text-white",
};

export default function OpenPositions() {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const lenis = useLenis();

  const handleApply = (job: Job) => {
    setSelectedJob(job);
    const target = document.getElementById("apply-form");

    if (!target) return;

    if (lenis) {
      lenis.scrollTo(target);
      return;
    }

    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <section
        id="open-positions"
        className="relative overflow-hidden border-t border-dashed border-[#132B3F]/20 py-16 md:px-10"
      >
        <ScrollShape
          rotate={-28}
          drift={-0.05}
          className="absolute top-20 right-[6%] hidden size-5 text-[#FF8A5C]/60 md:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>

        <ScrollStagger className="relative">
          <ScrollStaggerItem>
            <p className="inline-flex -rotate-2 items-center rounded-full border-2 border-dashed border-[#132B3F] bg-[#FFF4DE] px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.2em] text-[#132B3F] uppercase shadow-md">
              {OPEN_POSITIONS.length} roles open
            </p>
          </ScrollStaggerItem>

          <ScrollStaggerItem>
            <h2 className="mt-5 max-w-2xl text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-black tracking-tight text-[#132B3F]">
              Find your next role
            </h2>
            <Squiggle aria-hidden="true" className="mt-4 w-28 text-[#FF8A5C]" />
          </ScrollStaggerItem>

          <ScrollStaggerItem>
            <ul className="mt-12 grid gap-6 lg:grid-cols-2">
              {OPEN_POSITIONS.map((job, index) => (
                <li
                  key={job.id}
                  className={cn(
                    "motion-safe:hover:rotate-0 flex flex-col rounded-[2rem] border-2 border-[#132B3F]/10 bg-white p-6 shadow-xl shadow-[#132B3F]/10 transition-transform duration-300 ease-out motion-reduce:transition-none",
                    CARD_ROTATIONS[index % CARD_ROTATIONS.length],
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-black tracking-tight text-[#132B3F]">
                        {job.title}
                      </h3>
                      <p className="mt-2 text-[0.65rem] font-bold tracking-[0.16em] text-[#132B3F]/55 uppercase">
                        {job.department} · {job.location} · {job.experience}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "shrink-0 rounded-full px-3 py-1 text-[0.65rem] font-extrabold tracking-[0.14em] uppercase shadow-sm",
                        TYPE_STYLES[job.type],
                      )}
                    >
                      {job.type}
                    </span>
                  </div>

                  <p className="mt-4 flex-1 border-t border-dashed border-[#132B3F]/20 pt-4 text-sm leading-relaxed text-[#132B3F]/70">
                    {job.description}
                  </p>

                  <Button
                    type="button"
                    className="mt-6 self-start cursor-pointer bg-[#132B3F] px-6 text-xs font-bold tracking-[0.14em] text-[#FFF4DE] uppercase shadow-lg transition-colors hover:bg-[#FF8A5C]"
                    onClick={() => handleApply(job)}
                  >
                    Apply for this role
                    <ArrowRight aria-hidden="true" />
                  </Button>
                </li>
              ))}
            </ul>

            {OPEN_POSITIONS.length === 0 && (
              <p className="mt-8 text-[#132B3F]/70">
                No open roles right now - but you can still introduce yourself
                below.
              </p>
            )}
          </ScrollStaggerItem>
        </ScrollStagger>
      </section>

      <ApplyForm
        selectedJob={selectedJob}
        onClear={() => setSelectedJob(null)}
      />
    </>
  );
}
