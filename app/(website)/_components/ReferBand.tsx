import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import RollingText from "@/components/RollingText";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { COMMISSION_LABEL, REFERRAL_STEPS } from "@/lib/constant/refer";
import CountUp from "./CountUp";
import { DoodleLayer, Halftone, Sparkle } from "./Doodles";

export default function ReferBand() {
  return (
    <section
      className="relative border-t py-16 md:px-10 md:py-20"
      aria-label="Refer and earn"
    >
      <DoodleLayer>
        <Halftone className="doodle-drift absolute top-8 right-2 hidden size-20 text-primary/20 lg:block" />
        <ScrollShape
          rotate={40}
          drift={0.05}
          className="absolute top-1/2 right-1/3 hidden size-5 text-primary/45 md:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
        <Sparkle
          className="doodle-drift absolute bottom-12 left-1/4 hidden size-3 text-foreground/25 lg:block"
          style={{ animationDelay: "1.6s" }}
        />
      </DoodleLayer>
      <Reveal y={20}>
        <div className="flex justify-between items-center gap-2 flex-wrap">
          <div className="relative max-w-3xl">
            <h2 className="max-w-lg text-[clamp(1.75rem,3.5vw,2.75rem)] leading-tight font-semibold tracking-tight text-balance">
              Know someone who needs an agency?
            </h2>
            <p className="mt-5 max-w-xl text-[clamp(1.375rem,2.4vw,1.75rem)] leading-snug font-normal tracking-tight text-balance">
              Send them our way. When they sign their first project, you earn{" "}
              <CountUp value={COMMISSION_LABEL} duration={2} /> of it.
            </p>
          </div>
          <Link
            href={"/work-with-us/refer-&-earn"}
            className={
              "inline-flex items-center gap-2 rounded-full hover:bg-[#FF8A5C] hover:text-white hover:-rotate-2 transition-all   px-4 py-2 text-xs font-extrabold tracking-[0.16em]  uppercase  duration-300  border-4 border-dashed focus-visible:ring-[3px] focus-visible:ring-[#FFF4DE]/60 outline-none"
            }
          >
            Refer & Earn
            <ArrowUpRight />
          </Link>
        </div>
      </Reveal>

      <ScrollStagger className="mt-10 md:mt-12">
        <ol className="grid gap-x-12 gap-y-8 md:grid-cols-3">
          {REFERRAL_STEPS.map((step, index) => (
            <li key={step.title}>
              <ScrollStaggerItem className="border-t border-border pt-5">
                <p
                  aria-hidden="true"
                  className="text-sm tabular-nums text-muted-foreground/70"
                >
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-lg font-semibold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-xl leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </ScrollStaggerItem>
            </li>
          ))}
        </ol>
      </ScrollStagger>

      <Reveal>
        <div className="mt-8">
          <Link
            href="/work-with-us/refer-&-earn"
            className="group inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            <RollingText className="w-auto">
              How the referral programme works
            </RollingText>
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform "
            />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
