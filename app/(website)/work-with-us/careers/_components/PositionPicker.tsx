"use client";

import { cn } from "@/lib/utils";
import { OPEN_POSITIONS } from "@/lib/constant/careers";

export const OTHER_OPTION = "__other__";

type PositionPickerProps = {
  value: string;
  onChange: (value: string) => void;
  labelledBy: string;
};

export default function PositionPicker({
  value,
  onChange,
  labelledBy,
}: PositionPickerProps) {
  const options = [
    ...OPEN_POSITIONS.map((job) => ({
      id: `position-${job.id}`,
      value: job.title,
      label: job.title,
      meta: job.department,
    })),
    {
      id: "position-other",
      value: OTHER_OPTION,
      label: "Something else",
      meta: "Tell us the role",
    },
  ];

  return (
    <div
      role="radiogroup"
      aria-labelledby={labelledBy}
      className="grid gap-2.5 sm:grid-cols-2"
    >
      {options.map((option) => {
        const selected = value === option.value;

        return (
          <label key={option.id} className="relative block cursor-pointer">
            <input
              id={option.id}
              type="radio"
              name="position"
              value={option.value}
              checked={selected}
              required
              onChange={() => onChange(option.value)}
              className="peer sr-only"
            />
            <span
              className={cn(
                "flex h-full items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 transition-all duration-300 ease-out motion-reduce:transition-none",
                "peer-focus-visible:ring-[3px] peer-focus-visible:ring-[#132B3F]/25 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-white",
                selected
                  ? "border-[#132B3F] bg-[#132B3F] text-[#FFF4DE] shadow-lg"
                  : "border-[#132B3F]/15 bg-[#FFF4DE] text-[#132B3F] hover:border-[#132B3F]/40 hover:bg-[#FFF4DE]/60",
              )}
            >
              <span className="min-w-0">
                <span className="block truncate text-sm font-bold tracking-tight">
                  {option.label}
                </span>
                <span
                  className={cn(
                    "mt-0.5 block text-[0.6rem] font-bold tracking-[0.14em] uppercase",
                    selected ? "text-[#FFF4DE]/60" : "text-[#132B3F]/45",
                  )}
                >
                  {option.meta}
                </span>
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-300",
                  selected
                    ? "border-[#FF8A5C] bg-[#FF8A5C]"
                    : "border-[#132B3F]/25",
                )}
              >
                {selected ? (
                  <span className="size-1.5 rounded-full bg-white" />
                ) : null}
              </span>
            </span>
          </label>
        );
      })}
    </div>
  );
}
