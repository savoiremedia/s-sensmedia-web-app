import type { ReactNode } from "react";
import BrowserFrame from "@/components/BrowserFrame";
import Reveal from "@/components/Reveal";
import { cn } from "@/lib/utils";

const NAV_LINKS = ["Work", "Services", "About", "Journal"];

const CARD_NOTES = [
  "Built to load quickly on a mid-range phone",
  "Edited by your team without a developer",
  "Structured so search engines can read it",
];

function Block({
  note,
  children,
  className,
}: {
  note: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative rounded-lg border border-dashed border-primary/40 px-4 py-4",
        className,
      )}
    >
      <span className="mb-3 flex items-start gap-1.5 text-[11px] leading-snug font-medium text-primary md:absolute md:top-0 md:left-4 md:-translate-y-1/2 md:bg-background md:px-2">
        <span
          aria-hidden="true"
          className="mt-1 size-1.5 shrink-0 rounded-full bg-primary"
        />
        {note}
      </span>
      {children}
    </div>
  );
}

export default function SiteSkeleton() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          Structure first. Everything else follows.
        </h2>
        <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
          Before a single colour is chosen we settle what every page has to do -
          for the visitor, and for the business behind the site.
        </p>

        <BrowserFrame url="https://yourbrand.in" className="mt-10">
          <div className="relative bg-background px-5 py-9 md:px-8 md:py-11">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden md:flex"
            >
              {[0, 1, 2, 3].map((column) => (
                <span
                  key={column}
                  className="flex-1 border-r border-primary/10 last:border-r-0"
                />
              ))}
            </div>

            <div className="relative space-y-9">
              <Block note="Four links. The rest lives in the footer.">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm font-semibold tracking-tight">
                    yourbrand
                  </span>
                  <span className="hidden items-center gap-5 text-xs text-muted-foreground sm:flex">
                    {NAV_LINKS.map((link) => (
                      <span key={link}>{link}</span>
                    ))}
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex flex-col gap-[3px] sm:hidden"
                  >
                    <span className="block h-px w-4 bg-foreground" />
                    <span className="block h-px w-4 bg-foreground" />
                    <span className="block h-px w-4 bg-foreground" />
                  </span>
                  <span className="shrink-0 rounded-full bg-foreground px-3 py-1 text-xs font-medium text-background">
                    Enquire
                  </span>
                </div>
              </Block>

              <Block note="One sentence that says what you sell.">
                <p className="max-w-sm text-2xl leading-[1.1] font-semibold tracking-tight md:text-4xl">
                  Considered design for growing businesses
                </p>
                <div aria-hidden="true" className="mt-5 space-y-2">
                  <span className="block h-2 w-72 max-w-full rounded-full bg-muted" />
                  <span className="block h-2 w-52 max-w-full rounded-full bg-muted" />
                </div>
              </Block>

              <Block note="One action we want. The other is a way out.">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-foreground px-4 py-1.5 text-xs font-medium text-background">
                    Start a project
                  </span>
                  <span className="rounded-full border border-border px-4 py-1.5 text-xs font-medium">
                    See our work
                  </span>
                </div>
              </Block>

              <Block note="Three cards that stack on a phone.">
                <ul className="grid gap-4 sm:grid-cols-3">
                  {CARD_NOTES.map((note) => (
                    <li key={note}>
                      <span className="block h-28 w-full rounded-md bg-muted sm:aspect-3/2 sm:h-auto" />
                      <span className="mt-2.5 block text-xs leading-snug text-muted-foreground">
                        {note}
                      </span>
                    </li>
                  ))}
                </ul>
              </Block>
            </div>
          </div>
        </BrowserFrame>
      </Reveal>
    </section>
  );
}
