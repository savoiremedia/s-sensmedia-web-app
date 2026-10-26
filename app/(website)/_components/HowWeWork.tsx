import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import RollingText from "@/components/RollingText";
import {
  ScrollStagger,
  ScrollStaggerItem,
} from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { PROCESS_STEPS } from "@/lib/constant/story";
import { DoodleLayer, Orbit, Sparkle } from "./Doodles";

export default function HowWeWork() {
  return (
    <section className="relative border-t py-16 md:px-10 md:py-20">
      <DoodleLayer>
        <Orbit className="doodle-drift absolute -top-8 right-6 hidden size-28 text-primary/20 lg:block" />
        <ScrollShape
          rotate={-38}
          drift={0.08}
          className="absolute bottom-10 left-2 hidden size-5 text-primary/45 md:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
        <Sparkle
          className="doodle-drift absolute right-1/4 bottom-2 hidden size-3 text-foreground/25 lg:block"
          style={{ animationDelay: "2.4s" }}
        />
      </DoodleLayer>
      <Reveal y={20}>
        <div className="relative flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] leading-tight font-semibold tracking-tight text-balance">
            How the work runs.
          </h2>
          <Link
            href="/our-story"
            className="group inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary"
          >
            <RollingText>Our story</RollingText>
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
          </Link>
        </div>
      </Reveal>

      <ScrollStagger className="mt-10 md:mt-14">
        <ol className="grid gap-y-10 md:grid-cols-4 md:gap-x-10">
          {PROCESS_STEPS.map((step, index) => (
            <li key={step.title} className="relative">
              <ScrollStaggerItem className="border-t border-border pt-5">
                {index < PROCESS_STEPS.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="absolute -top-2 right-0 hidden size-4 bg-background px-2 text-muted-foreground/50 box-content md:block"
                  />
                )}
                <h3 className="text-lg font-semibold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </ScrollStaggerItem>
            </li>
          ))}
        </ol>
      </ScrollStagger>
    </section>
  );
}
