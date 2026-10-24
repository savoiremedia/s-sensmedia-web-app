import { ArrowUpRight, Send } from "lucide-react";
import Link from "next/link";
import HeroBackdrop from "@/components/HeroBackdrop";
import Reveal from "@/components/Reveal";
import { buttonVariants } from "@/components/ui/button";

export default function AboutHero() {
  return (
    <section className="relative isolate overflow-hidden pb-14 md:px-10 md:pb-16">
      <Reveal>
        <HeroBackdrop accent />
        <div className="relative max-w-5xl">
          <h1 className="text-[clamp(2.25rem,6vw,4.5rem)] leading-[1.04] font-semibold tracking-tight">
            We make brands impossible to ignore.
          </h1>

          <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-muted-foreground">
            S-Sense Media is a creative and marketing studio in Mumbai. We build
            brands, run the campaigns behind them, and design the websites they
            live in - one team for the whole journey.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/contact-us"
              className={
                buttonVariants({ variant: "default", size: "lg" }) +
                "flex items-center gap-3"
              }
            >
              Send us a message <Send />
            </Link>
            <Link
              href="/portfolio/case-studies"
              className={
                buttonVariants({ variant: "outline", size: "lg" }) +
                "flex items-center gap-3"
              }
            >
              See our case studies <ArrowUpRight />
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
