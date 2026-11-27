"use client";

import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { useId } from "react";
import type { Job } from "@/lib/constant/careers";
import { cn } from "@/lib/utils";

const DEPARTMENT_CHIP: Record<string, string> = {
  "Digital Marketing": "bg-[#FFD84D] text-[#132B3F]",
  Creative: "bg-[#FF8A5C] text-white",
  Technology: "bg-[#132B3F] text-[#FFF4DE]",
};

const TYPE_CHIP: Record<Job["type"], string> = {
  "Full-time": "bg-white text-[#132B3F] border border-[#132B3F]/15",
  Internship: "border-2 border-dashed border-[#132B3F]/35 text-[#132B3F]",
};

type JobRowProps = {
  job: Job;
  index: number;
  open: boolean;
  onToggle: () => void;
  onApply: () => void;
};

export default function JobRow({
  job,
  index,
  open,
  onToggle,
  onApply,
}: JobRowProps) {
  const id = useId();
  const panelId = `role-panel-${id}`;
  const titleId = `role-title-${id}`;

  return (
    <div className="group relative border-b border-[#132B3F]/15">
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left bg-[#FF8A5C] transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none",
          open ? "scale-x-100" : "scale-x-0",
        )}
      />

      <div className="relative grid gap-x-6 gap-y-4 px-2 py-7 md:grid-cols-[3.5rem_minmax(0,4fr)_minmax(0,5fr)_auto] md:items-center md:px-4">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={`${job.title} — ${open ? "hide" : "show"} role details`}
          onClick={onToggle}
          className="absolute inset-0 z-0 cursor-pointer rounded-lg outline-none focus-visible:ring-[3px] focus-visible:ring-[#FF8A5C]/50 focus-visible:ring-inset"
        />

        <div className="pointer-events-none relative z-10 contents">
          <span
            aria-hidden="true"
            className={cn(
              "hidden text-[1.75rem] leading-none font-black tabular-nums tracking-tighter transition-colors duration-300 ease-out md:block",
              open
                ? "text-[#FF8A5C]"
                : "text-[#132B3F]/20 group-hover:text-[#FF8A5C]",
            )}
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="min-w-0">
            <p className="flex flex-wrap items-center gap-2">
              <span
                className={cn(
                  "inline-flex rounded-full px-3 py-1 text-[0.6rem] font-bold tracking-[0.14em] uppercase",
                  DEPARTMENT_CHIP[job.department] ??
                    "bg-[#132B3F] text-[#FFF4DE]",
                )}
              >
                {job.department}
              </span>
              <span
                className={cn(
                  "inline-flex rounded-full px-3 py-1 text-[0.6rem] font-bold tracking-[0.14em] uppercase",
                  TYPE_CHIP[job.type],
                )}
              >
                {job.type}
              </span>
            </p>

            <h3
              id={titleId}
              className="mt-3 text-[clamp(1.35rem,2.6vw,2rem)] leading-tight font-black tracking-tight text-[#132B3F] transition-transform duration-300 ease-out group-hover:translate-x-1.5 motion-reduce:transition-none"
            >
              {job.title}
            </h3>

            <p className="mt-1.5 text-[0.65rem] font-bold tracking-[0.16em] text-[#132B3F]/50 uppercase">
              {job.experience} &middot; {job.location}
            </p>
          </div>

          <p
            className={cn(
              "max-w-[56ch] text-sm leading-relaxed text-[#132B3F]/70",
              open ? "line-clamp-none" : "line-clamp-1",
            )}
          >
            {job.description}
          </p>
        </div>

        <div className="relative z-20 flex items-center gap-2 md:justify-self-end">
          <button
            type="button"
            onClick={onApply}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#FF8A5C] px-5 py-2.5 text-[0.65rem] font-extrabold tracking-[0.14em] text-[#FFF4DE] uppercase shadow-lg transition-colors duration-300 hover:bg-[#132B3F] focus-visible:ring-[3px] focus-visible:ring-[#132B3F]/30 outline-none"
          >
            Apply
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </button>

          <span
            aria-hidden="true"
            className={cn(
              "flex size-8 items-center justify-center rounded-full border border-[#132B3F]/15 text-[#132B3F]/50 transition-transform duration-300 ease-out motion-reduce:transition-none",
              open ? "rotate-180 bg-[#FFD84D] text-[#132B3F]" : "rotate-0",
            )}
          >
            <ChevronDown className="size-4" />
          </span>
        </div>
      </div>

      <div
        id={panelId}
        role="region"
        aria-labelledby={titleId}
        inert={!open}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-500 ease-out motion-reduce:transition-none",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <div className="px-2 pb-8 md:pr-4 md:pl-18">
            <p className="text-[0.65rem] font-extrabold tracking-[0.18em] text-[#FF8A5C] uppercase">
              What you&rsquo;ll do
            </p>

            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {job.responsibilities.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#132B3F]/75"
                >
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-[#FF8A5C]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-dashed border-[#132B3F]/15 pt-4">
              <button
                type="button"
                onClick={onApply}
                className="inline-flex cursor-pointer items-center gap-1.5 text-[0.65rem] font-extrabold tracking-[0.14em] text-[#132B3F] uppercase underline-offset-4 transition-colors hover:text-[#FF8A5C] hover:underline focus-visible:ring-[3px] focus-visible:ring-[#FF8A5C]/40 outline-none"
              >
                Apply for this role
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </button>
              <span className="text-xs text-[#132B3F]/45">
                {job.type} &middot; {job.experience}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
