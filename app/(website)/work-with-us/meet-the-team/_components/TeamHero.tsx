import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { buttonVariants } from "@/components/ui/button";
import { DoodleLayer, Halftone, PlusGrid, Sparkle } from "@/app/(website)/_components/Doodles";

export default function TeamHero() {
  return (
    <section className="relative isolate overflow-hidden rounded-2xl bg-[#FFF4DE] px-6 pb-10 pt-16 md:px-10 md:pt-24">
      <div
        aria-hidden="true"
        className="hero-dots hero-dots--primary hero-dots--fade absolute inset-0"
      />

      <DoodleLayer>
        <Halftone className="absolute top-16 right-[7%] hidden size-14 text-[#FF8A5C]/25 lg:block" />
        <PlusGrid className="absolute bottom-14 left-[6%] hidden size-14 text-[#132B3F]/10 lg:block" />
        <ScrollShape
          rotate={38}
          drift={0.06}
          className="absolute top-1/2 left-[3%] hidden size-5 text-[#FF8A5C]/70 md:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
        <ScrollShape
          rotate={-30}
          drift={-0.05}
          className="absolute right-[10%] bottom-20 hidden size-4 text-[#FFD84D] md:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
      </DoodleLayer>

      <ScrollStagger className="relative mx-auto max-w-3xl text-center">
        <ScrollStaggerItem>
          <p className="inline-flex -rotate-2 items-center rounded-full border-2 border-dashed border-[#132B3F] bg-[#FFD84D] px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.2em] text-[#132B3F] uppercase shadow-md">
            Work with us
          </p>
        </ScrollStaggerItem>

        <ScrollStaggerItem>
          <h1
            aria-label="The people behind the work."
            className="mt-6 text-[clamp(2.25rem,5.5vw,4.25rem)] leading-[1.05] font-black tracking-tight text-[#132B3F]"
          >
            <span aria-hidden="true">The people </span>
            <Sparkle
              aria-hidden="true"
              className="inline-block size-[1em] animate-spin -mx-1 -mt-2 -rotate-12 text-[#FF8A5C] motion-reduce:[animation-play-state:paused]"
            />
            <span className="text-[#132B3F]/40">behind the work.</span>
          </h1>
        </ScrollStaggerItem>

        <ScrollStaggerItem>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-[#132B3F]/75">
            We&rsquo;re a small, fast-moving team of designers, marketers and
            builders in Mumbai. Here&rsquo;s who you&rsquo;d be working with.
          </p>
        </ScrollStaggerItem>

        <ScrollStaggerItem>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="#founder"
              className={buttonVariants({ variant: "default", size: "lg" })}
            >
              Meet the founder
              <ArrowDown aria-hidden="true" />
            </Link>
            <Link
              href="/work-with-us/careers"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              Open roles
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </ScrollStaggerItem>
      </ScrollStagger>
    </section>
  );
}
