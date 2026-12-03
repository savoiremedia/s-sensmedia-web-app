import { Calendar } from "lucide-react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import RollingText from "@/components/RollingText";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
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
        <ScrollShape
          rotate={44}
          drift={0.06}
          className="absolute top-1/3 right-1/4 hidden size-4 text-primary/40 md:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
        <Sparkle
          className="doodle-drift absolute bottom-10 left-1/3 hidden size-3 text-foreground/20 lg:block"
          style={{ animationDelay: "2.8s" }}
        />
      </DoodleLayer>
      <div className="relative grid items-end gap-8 md:grid-cols-[1fr_1.15fr] md:gap-14">
        <Reveal y={50}>
          <h2 className="max-w-sm text-[clamp(1.875rem,4.5vw,3.25rem)] leading-[1.08] font-semibold tracking-tight text-balance">
            Thirty minutes, no pitch deck.
          </h2>
        </Reveal>

        <ScrollStagger>
          <div>
            <ScrollStaggerItem>
              <p className="max-w-xl border-l border-border pl-5 leading-relaxed text-muted-foreground">
                Bring your business and digital marketing goals as they stand
                today. We’ll ask questions, sketch what we’d do to improve your
                digital presence, and you’ll leave with a clear action plan
                either way.
              </p>
            </ScrollStaggerItem>

            <ScrollStaggerItem>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href={CONSULTATION_CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: "default", size: "lg" })}
                >
                  <RollingText className="w-auto">Pick a time</RollingText>
                  <Calendar className="size-4 ml-2" />
                </Link>
                <span className="text-sm text-muted-foreground">
                  Opens Calendly in a new tab.
                </span>
              </div>
            </ScrollStaggerItem>
          </div>
        </ScrollStagger>
      </div>
    </section>
  );
}
