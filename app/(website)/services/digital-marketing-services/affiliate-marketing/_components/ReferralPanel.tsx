"use client";

import Link from "next/link";
import {
  DoodleLayer,
  Halftone,
  Orbit,
  Sparkle,
  Squiggle,
} from "@/app/(website)/_components/Doodles";
import ScrollShape from "@/components/ScrollShape";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { REFERRAL_LINK } from "@/lib/constant/affiliate-marketing";
import { buttonVariants } from "@/components/ui/button";

export default function ReferralPanel() {
  return (
    <section className="relative overflow-hidden border-t py-16 md:px-10 md:py-20">
      <ScrollStagger className="relative">
        <ScrollStaggerItem y={24}>
          <div className="relative overflow-hidden rounded-4xl bg-[#132B3F] px-6 py-14 md:px-12 lg:py-16">
            <div
              aria-hidden="true"
              className="hero-dots hero-dots--light absolute inset-0 opacity-40"
            />

            <DoodleLayer>
              <Halftone className="absolute top-8 right-[8%] hidden size-14 text-[#FFF4DE]/15 lg:block" />
              <Orbit className="absolute bottom-8 left-[6%] hidden size-20 text-[#FFD84D]/20 lg:block" />
              <ScrollShape
                rotate={38}
                drift={0.06}
                className="absolute top-1/3 right-[4%] hidden size-5 text-[#FF8A5C]/70 md:block"
              >
                <Sparkle className="size-full" />
              </ScrollShape>
              <Sparkle
                aria-hidden="true"
                className="doodle-drift absolute bottom-16 left-[44%] hidden size-3.5 text-[#FFF4DE]/30 lg:block"
                style={{ animationDelay: "2.2s" }}
              />
            </DoodleLayer>

            <div className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
              <div>
                <span className="inline-flex -rotate-2 items-center gap-2 rounded-full bg-[#FF8A5C] px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.18em] text-white uppercase shadow-md">
                  <Sparkle aria-hidden="true" className="size-3" />
                  How it works
                </span>

                <h2 className="mt-6 text-[clamp(1.875rem,4.5vw,3.25rem)] leading-[1.02] font-black tracking-tight text-[#FFF4DE] text-balance">
                  Share a link. Earn on every sale.
                </h2>
                <Squiggle
                  aria-hidden="true"
                  className="mt-5 w-40 text-[#FFD84D]"
                />

                <p className="mt-6 max-w-[46ch] leading-relaxed text-[#FFF4DE]/75">
                  {REFERRAL_LINK.caption}
                </p>

                <Link
                  href="/contact-us"
                  className={buttonVariants({
                    variant: "default",
                    size: "lg",
                    className:
                      "mt-8 bg-[#FF8A5C] text-[#132B3F] shadow-lg hover:bg-[#FFF4DE]",
                  })}
                >
                  Become an affiliate
                </Link>
              </div>

              {/* The link card, presented like a printed slip */}
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-3xl border-2 border-[#FF8A5C]"
                />

                <div className="relative overflow-hidden rounded-3xl border-2 border-[#FFF4DE]/20 bg-[#FFF4DE]/5 px-6 py-8 backdrop-blur-xs">
                  <p className="text-[0.62rem] font-extrabold tracking-[0.18em] text-[#FFD84D] uppercase">
                    Your referral link
                  </p>

                  <p className="mt-4 text-[clamp(1.25rem,2.5vw,1.75rem)] font-bold tracking-tight break-all text-[#FFF4DE]">
                    <span>{REFERRAL_LINK.example}</span>
                    <span className="text-[#FFF4DE]/50">
                      {REFERRAL_LINK.parameter}
                    </span>
                    <span className="text-[#FF8A5C]">{REFERRAL_LINK.slug}</span>
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[#FFF4DE]/15 pt-5">
                    <span className="inline-flex rotate-1 items-center rounded-full bg-[#FFD84D] px-3.5 py-1.5 text-[0.62rem] font-extrabold tracking-[0.16em] text-[#132B3F] uppercase shadow-md">
                      Tracked live
                    </span>
                    <span className="inline-flex -rotate-1 items-center rounded-full border-2 border-dashed border-[#FFF4DE]/50 px-3.5 py-1.5 text-[0.62rem] font-extrabold tracking-[0.16em] text-[#FFF4DE] uppercase">
                      Every channel
                    </span>
                    <span className="inline-flex items-center rounded-full bg-[#FFF4DE]/10 px-3.5 py-1.5 text-[0.62rem] font-extrabold tracking-[0.16em] text-[#FFF4DE] uppercase backdrop-blur-xs">
                      Real-time reports
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollStaggerItem>
      </ScrollStagger>
    </section>
  );
}
