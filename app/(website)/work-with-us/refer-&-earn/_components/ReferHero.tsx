import { ArrowDown } from "lucide-react";
import Link from "next/link";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { buttonVariants } from "@/components/ui/button";
import { COMMISSION_LABEL } from "@/lib/constant/refer";
import CountUp from "@/app/(website)/_components/CountUp";
import { DoodleLayer, Halftone, Orbit, Sparkle } from "@/app/(website)/_components/Doodles";

export default function ReferHero() {
  return (
    <section className="relative isolate overflow-hidden rounded-2xl bg-[#132B3F] px-6 pt-16 pb-14 md:px-10 md:pt-24">
      <div
        aria-hidden="true"
        className="hero-dots hero-dots--light hero-dots--fade absolute inset-0 opacity-40"
      />

      <DoodleLayer>
        <Halftone className="absolute top-14 right-[7%] hidden size-14 text-[#FFF4DE]/20 lg:block" />
        <Orbit className="absolute bottom-12 right-[17%] hidden size-16 text-[#FFD84D]/25 lg:block" />
        <ScrollShape
          rotate={38}
          drift={0.06}
          className="absolute top-1/2 left-[4%] hidden size-5 text-[#FF8A5C]/70 md:block"
        >
          <Sparkle className="size-full" />
        </ScrollShape>
        <Sparkle
          aria-hidden="true"
          className="doodle-drift absolute bottom-24 left-[46%] hidden size-3 text-[#FFF4DE]/30 lg:block"
          style={{ animationDelay: "2.4s" }}
        />
      </DoodleLayer>

      <div className="relative grid gap-8 lg:grid-cols-12 lg:gap-x-12">
        <ScrollStagger className="lg:col-span-7 lg:row-start-1">
          <ScrollStaggerItem>
            <p className="inline-flex -rotate-2 items-center rounded-full bg-[#FF8A5C] px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.2em] text-white uppercase shadow-md">
              <Sparkle aria-hidden="true" className="size-3" />
              Refer &amp; earn
            </p>
          </ScrollStaggerItem>

          <ScrollStaggerItem>
            <h1 className="mt-6 max-w-xl text-[clamp(2.25rem,5.5vw,4.25rem)] leading-[1.05] font-black tracking-tight text-[#FFF4DE]">
              Know someone who needs better marketing?
            </h1>
          </ScrollStaggerItem>

          <ScrollStaggerItem>
            <p className="mt-5 max-w-[62ch] leading-relaxed text-[#FFF4DE]/75">
              Send them our way. We&rsquo;ll do the work; you take your cut when
              they sign.
            </p>
          </ScrollStaggerItem>

          <ScrollStaggerItem>
            <Link
              href="#referral-form"
              className={buttonVariants({
                variant: "default",
                size: "lg",
                className: "mt-8",
              })}
            >
              Send a referral <ArrowDown aria-hidden="true" />
            </Link>
          </ScrollStaggerItem>
        </ScrollStagger>

        <ScrollStaggerItem
          y={30}
          className="lg:col-span-5 lg:row-span-2 lg:row-start-1 lg:self-end lg:text-right"
        >
          <p className="text-[clamp(5.5rem,18vw,11rem)] leading-[0.78] font-black tracking-tighter text-[#FF8A5C] lg:text-[clamp(6rem,9vw,13rem)]">
            <CountUp value={COMMISSION_LABEL} duration={7} />
          </p>
          <p className="mt-4 max-w-[30ch] text-sm leading-snug text-[#FFF4DE]/70 lg:ml-auto">
            of the first project they book with us - paid to you once the work
            kicks off.
          </p>
        </ScrollStaggerItem>
      </div>
    </section>
  );
}
