import { Calendar, Clock } from "lucide-react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { CONSULTATION_CALENDLY_URL } from "@/lib/constant/consultant";
import { DoodleLayer, PlusGrid, Sparkle } from "./Doodles";

export default function ConsultBooking() {
  return (
    <section
      className="relative border-t py-16 md:px-10 md:py-20"
      aria-label="Book a consultation"
    >
      <DoodleLayer>
        <PlusGrid className="doodle-drift absolute top-8 left-0 hidden size-14 text-primary/20 md:block" />
        <Sparkle className="doodle-drift absolute top-1/3 right-1/4 hidden size-4 text-primary/40 md:block" />
        <Sparkle
          className="doodle-drift absolute bottom-10 left-1/3 hidden size-3 text-foreground/20 lg:block"
          style={{ animationDelay: "2.8s" }}
        />
      </DoodleLayer>
      <div className="relative grid items-end gap-8 md:grid-cols-[1fr_1.15fr] md:gap-14">
        <Reveal y={20}>
          <h2 className="max-w-sm text-[clamp(1.875rem,4.5vw,3.25rem)] leading-[1.08] font-semibold tracking-tight text-balance">
            Thirty minutes, no pitch deck.
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <div>
            <p className="max-w-xl border-l border-border pl-5 leading-relaxed text-muted-foreground">
              Bring the business as it stands today. We&rsquo;ll ask questions,
              sketch what we&rsquo;d do about it, and you leave with a plan
              either way.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href={CONSULTATION_CALENDLY_URL}
                target="_blank"
                rel="noreferrer"
                className={buttonVariants({ variant: "default", size: "lg" })}
              >
                Pick a time <Calendar className="size-4 ml-2" />
              </Link>
              <span className="text-sm text-muted-foreground">
                Opens Calendly in a new tab.
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
