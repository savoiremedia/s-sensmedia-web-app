import { ArrowUpRight, Send } from "lucide-react";
import Link from "next/link";
import HeroBackdrop from "@/components/HeroBackdrop";
import TypingText from "@/components/TypingText";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { buttonVariants } from "@/components/ui/button";
import { DoodleLayer, Sparkle } from "../../_components/Doodles";

export default function AboutHero() {
  return (
    <section className="relative isolate overflow-hidden pb-14 md:px-10 md:pb-16">
      <HeroBackdrop accent />
      <DoodleLayer>
        <ScrollShape
          rotate={38}
          drift={0.06}
          className="absolute top-10 right-[16%] size-5 text-primary/40"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
        <ScrollShape
          rotate={-32}
          drift={-0.05}
          className="absolute right-6 bottom-10 hidden size-4 text-[#FF8A5C]/50 md:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
      </DoodleLayer>
      <ScrollStagger className="relative max-w-5xl">
        <ScrollStaggerItem>
          <h1 className="text-[clamp(2.25rem,6vw,4.5rem)] leading-[1.04] font-semibold tracking-tight">
            <TypingText speed={0.025}>
              We make brands impossible to ignore.
            </TypingText>
          </h1>
        </ScrollStaggerItem>

        <ScrollStaggerItem>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            S-Sense Media is a creative and marketing studio in Mumbai. We build
            brands, run the campaigns behind them, and design the websites they
            live in - one team for the whole journey.
          </p>
        </ScrollStaggerItem>

        <ScrollStaggerItem>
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
        </ScrollStaggerItem>
      </ScrollStagger>
    </section>
  );
}
