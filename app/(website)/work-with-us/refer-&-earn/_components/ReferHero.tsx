import { ArrowDown } from "lucide-react";
import Link from "next/link";
import HeroBackdrop from "@/components/HeroBackdrop";
import Reveal from "@/components/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { COMMISSION_LABEL } from "@/lib/constant/refer";
import CountUp from "@/app/(website)/_components/CountUp";

export default function ReferHero() {
  return (
    <section className="relative isolate overflow-hidden pb-14 md:px-10">
      <Reveal>
        <HeroBackdrop accent />
        <div className="relative grid gap-8 lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-7 lg:row-start-1">
            <h1 className="max-w-xl text-[clamp(2.25rem,5.5vw,4.25rem)] leading-[1.05] font-semibold tracking-tight">
              Know someone who needs better marketing?
            </h1>
          </div>

          <div className="lg:col-span-5 lg:row-span-2 lg:row-start-1 lg:self-end lg:text-right">
            <p className="text-[clamp(5.5rem,18vw,11rem)] leading-[0.78] font-black tracking-tighter lg:text-[clamp(6rem,9vw,13rem)]">
              <CountUp value={COMMISSION_LABEL} duration={7} />
            </p>
            <p className="mt-4 max-w-[30ch] text-sm leading-snug text-muted-foreground lg:ml-auto">
              of the first project they book with us - paid to you once the work
              kicks off.
            </p>
          </div>

          <div className="lg:col-span-7 lg:row-start-2">
            <p className="max-w-[62ch] leading-relaxed text-muted-foreground">
              Send them our way. We&rsquo;ll do the work; you take your cut when
              they sign.
            </p>
            <Link
              href="#referral-form"
              className={buttonVariants({
                variant: "default",
                size: "lg",
                className: "mt-8",
              })}
            >
              {" "}
              Send a referral <ArrowDown aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
