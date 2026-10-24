"use client";

import { useLenis } from "lenis/react";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { type Job, OPEN_POSITIONS } from "@/lib/constant/careers";
import ApplyForm from "./ApplyForm";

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
      <section id="open-positions" className="border-t  py-16 md:px-10">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-muted-foreground">
            Open positions
          </p>
          <h2 className="mt-3 max-w-2xl text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
            Find your next role
          </h2>

          <ul className="mt-10 grid gap-4 lg:grid-cols-2">
            {OPEN_POSITIONS.map((job) => (
              <li
                key={job.id}
                className="flex flex-col rounded-3xl border border-border bg-muted/30 p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold">{job.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {job.department} · {job.location} · {job.experience}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-border bg-background px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                    {job.type}
                  </span>
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {job.description}
                </p>
                <Button
                  type="button"
                  variant="outline"
                  className="mt-6 self-start"
                  onClick={() => handleApply(job)}
                >
                  Apply for this role
                  <ArrowRight aria-hidden="true" />
                </Button>
              </li>
            ))}
          </ul>

          {OPEN_POSITIONS.length === 0 && (
            <p className="mt-8 text-muted-foreground">
              No open roles right now - but you can still introduce yourself
              below.
            </p>
          )}
        </Reveal>
      </section>

      <ApplyForm
        selectedJob={selectedJob}
        onClear={() => setSelectedJob(null)}
      />
    </>
  );
}
