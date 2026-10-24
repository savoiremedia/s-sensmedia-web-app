import Reveal from "@/components/Reveal";
import {
  CALENDAR_DAYS,
  SAMPLE_WEEK,
} from "@/lib/constant/social-media-optimization";

export default function ContentCalendar() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          Consistency, planned in advance
        </h2>
        <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
          Regularity is what makes optimization work - so every week of content
          is mapped before it is published. Here&rsquo;s how one looks.
        </p>

        <div className="mt-10  overflow-hidden rounded-4xl border border-border">
          <div className="grid grid-cols-7 border-b border-border bg-muted/40">
            {CALENDAR_DAYS.map((day) => (
              <div
                key={day}
                className="px-1.5 py-3 text-center text-[11px] font-medium text-muted-foreground md:text-sm"
              >
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7">
            {SAMPLE_WEEK.map(({ day, items }, index) => (
              <div
                key={day}
                className={`min-h-24 p-1.5 md:min-h-32 md:p-3 ${
                  index < CALENDAR_DAYS.length - 1
                    ? "border-r border-border"
                    : ""
                }`}
              >
                <ul className="space-y-1.5">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-1.5 rounded-full border border-border px-1.5 py-1 text-[10px] font-medium md:px-2.5 md:py-1.5 md:text-xs"
                    >
                      <span
                        aria-hidden="true"
                        className="size-1.5 shrink-0 rounded-full bg-primary"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-3 text-xs text-muted-foreground">
          A sample content week - a teal dot means the post is scheduled.
        </p>
      </Reveal>
    </section>
  );
}
