import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { DoodleLayer, Sparkle } from "../../_components/Doodles";


export default function StoryCta() {
  return (
    <section
      className="border-t py-16 md:px-4 md:py-20"
      aria-label="Get in touch"
    >
      <div className="relative overflow-hidden rounded-4xl bg-foreground px-6 py-16 text-center md:py-24">
        <DoodleLayer>
          <div
            aria-hidden="true"
            className="hero-dots hero-dots--light absolute inset-0"
          />
          <ScrollShape
            rotate={44}
            drift={0.07}
            className="absolute top-12 right-[14%] hidden size-6 text-[#FFD84D]/60 md:block"
          >
            <Sparkle className="doodle-drift size-full" />
          </ScrollShape>
          <ScrollShape
            rotate={-26}
            drift={-0.06}
            className="absolute bottom-12 left-[10%] hidden size-5 text-[#FF8A5C]/60 md:block"
          >
            <Sparkle className="doodle-drift size-full" />
          </ScrollShape>
        </DoodleLayer>

        <ScrollStagger className="relative mx-auto max-w-4xl">
          <ScrollStaggerItem>
            <p className="text-xs font-semibold tracking-[0.22em] text-[#FFD84D] uppercase">
              Free first conversation
            </p>
            <h2 className="mt-4 text-[clamp(2.25rem,6.5vw,4.5rem)] leading-[1.02] font-black tracking-tight text-background uppercase">
              Ready to start something?
            </h2>
          </ScrollStaggerItem>

          <ScrollStaggerItem>
            <p className="mx-auto mt-5 max-w-[52ch] leading-relaxed text-background/80">
              Tell us where you want to take the brand - we&rsquo;ll tell you
              how we&rsquo;d get there. The first conversation is free.
            </p>
          </ScrollStaggerItem>

          <ScrollStaggerItem>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact-us"
                className={buttonVariants({ variant: "default", size: "lg" })}
              >
                Send us a message
              </Link>
              <Link
                href="/portfolio/case-studies"
                className={cn(
                  "inline-flex h-10 items-center gap-1.5 rounded-4xl bg-[#FFD84D] px-4 text-sm font-medium text-[#132B3F] transition-[background-color] hover:bg-[#FFD84D]/80",
                )}
              >
                See our case studies <ArrowUpRight />
              </Link>
            </div>
          </ScrollStaggerItem>
        </ScrollStagger>

        {/* Rotated sticker chips, pixelfrog-style */}
        <Reveal y={24} className="absolute top-24 left-[8%] hidden lg:block">
          <span
            className={cn(
              "inline-block rotate-6 rounded-2xl bg-[#FFD84D] px-5 py-2 text-sm font-black tracking-widest text-[#132B3F] uppercase shadow-lg",
              "transition-transform duration-300 ease-out motion-safe:hover:rotate-0",
            )}
          >
            30-min call
          </span>
        </Reveal>
        <Reveal y={24} className="absolute right-[6%] bottom-20 hidden lg:block">
          <span
            className={cn(
              "inline-block -rotate-6 rounded-2xl bg-[#FF8A5C] px-5 py-2 text-sm font-black tracking-widest text-white uppercase shadow-lg",
              "transition-transform duration-300 ease-out motion-safe:hover:rotate-0",
            )}
          >
            No pitch deck
          </span>
        </Reveal>
      </div>
    </section>
  );
}
