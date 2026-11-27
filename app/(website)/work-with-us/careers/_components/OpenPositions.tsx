"use client";

import { useLenis } from "lenis/react";
import { useState } from "react";
import { Sparkle, Squiggle } from "@/app/(website)/_components/Doodles";
import Reveal from "@/components/Reveal";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { type Job, OPEN_POSITIONS } from "@/lib/constant/careers";
import ApplyForm from "./ApplyForm";
import JobRow from "./JobRow";

const DEPARTMENT_COUNTS = OPEN_POSITIONS.reduce<Record<string, number>>(
  (acc, job) => {
    acc[job.department] = (acc[job.department] ?? 0) + 1;
    return acc;
  },
  {},
);

export default function OpenPositions() {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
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
        className="relative overflow-hidden border-t border-dashed border-[#132B3F]/20 py-16 md:px-10 md:py-24"
      >
        <ScrollShape
          rotate={-28}
          drift={-0.05}
          className="absolute top-24 right-[6%] hidden size-5 text-[#FF8A5C]/60 md:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
        <Sparkle
          aria-hidden="true"
          className="doodle-drift absolute bottom-24 left-[7%] hidden size-3 text-[#FFD84D] lg:block"
          style={{ animationDelay: "1.8s" }}
        />

        <div className="relative mx-auto max-w-7xl">
          <Reveal>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <p className="inline-flex -rotate-2 items-center rounded-full border-2 border-dashed border-[#132B3F] bg-[#FFD84D] px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.2em] text-[#132B3F] uppercase shadow-md">
                {OPEN_POSITIONS.length} roles open
              </p>
              <p className="text-xs font-bold tracking-[0.2em] text-[#132B3F]/55 uppercase">
                On-site in Ambernath &middot; Freshers welcome
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <h2 className="text-[clamp(2rem,5vw,3.75rem)] leading-[1.05] font-black tracking-tight text-[#132B3F]">
                Find your next role.
                <span className="block text-[#132B3F]/40">
                  Pick a line, we&rsquo;ll take it from there.
                </span>
              </h2>
              <Squiggle
                aria-hidden="true"
                className="mt-6 w-36 text-[#FF8A5C]"
              />
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-5 lg:pt-3">
              <p className="max-w-sm leading-relaxed text-[#132B3F]/75">
                {OPEN_POSITIONS.length} roles, one studio. Every seat owns real
                client work from week one &mdash; with a senior next to you
                while you find your feet.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="relative mx-auto mt-14 max-w-7xl">
          {OPEN_POSITIONS.length === 0 ? (
            <p className="border-y border-[#132B3F]/15 py-10 text-[#132B3F]/70">
              No open roles right now &mdash; but you can still introduce
              yourself below.
            </p>
          ) : (
            <ScrollStagger gap={0.06}>
              <ol className="border-t-2 border-[#132B3F]/80">
                {OPEN_POSITIONS.map((job, index) => (
                  <li key={job.id}>
                    <ScrollStaggerItem y={28}>
                      <JobRow
                        job={job}
                        index={index}
                        open={openId === job.id}
                        onToggle={() =>
                          setOpenId((current) =>
                            current === job.id ? null : job.id,
                          )
                        }
                        onApply={() => handleApply(job)}
                      />
                    </ScrollStaggerItem>
                  </li>
                ))}
              </ol>
            </ScrollStagger>
          )}
        </div>
      </section>

      <ApplyForm
        selectedJob={selectedJob}
        onClear={() => setSelectedJob(null)}
      />
    </>
  );
}
