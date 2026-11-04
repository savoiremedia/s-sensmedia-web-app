"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { DoodleLayer, Star, Target } from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { DELIVERABLES } from "@/lib/constant/paid-advertising";

export default function CampaignDeliverables() {
  return (
    <section className="relative overflow-hidden border-t py-16 md:px-10 md:py-20 bg-[#FFFDF8]">
      <DoodleLayer>
        <Star aria-hidden="true" className="absolute top-8 left-[8%] hidden size-10 text-[#FF8A5C]/15 lg:block" />
        <Target aria-hidden="true" className="absolute bottom-8 right-[10%] hidden size-12 text-[#FFD84D]/15 lg:block" />
      </DoodleLayer>

      <ScrollStagger className="relative">
        <ScrollStaggerItem y={20}>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex -rotate-1 items-center gap-2 rounded-full bg-[#132B3F] px-3 py-1.5 text-[0.65rem] font-extrabold tracking-[0.18em] text-[#FFF4DE] uppercase shadow-md"><Target aria-hidden="true" className="size-3 text-[#FF8A5C]" /> Deliverables</span>
          </div>
          <h2 className="mt-5 text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">Campaign deliverables</h2>
        </ScrollStaggerItem>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {DELIVERABLES.map(({ title, description }, index) => (
            <ScrollStaggerItem key={title} y={22}>
              <div className={`group relative overflow-hidden rounded-3xl border-2 border-[#132B3F]/10 bg-white px-6 py-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg hover:border-[#FF8A5C]/30 ${index % 2 === 0 ? "rotate-[0.5deg]" : "-rotate-[0.5deg]"}`}>
                <span aria-hidden="true" className="absolute -top-2 -right-2 inline-flex rotate-6 rounded-full bg-[#FF8A5C] px-2.5 py-0.5 text-[0.6rem] font-extrabold text-white uppercase shadow-md">01</span>
                <h3 className="text-lg font-bold tracking-tight text-foreground group-hover:text-[#FF8A5C] transition-colors">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
                <div className="mt-5 flex items-center gap-2 border-t border-border pt-3">
                  <Star aria-hidden="true" className="size-4 text-[#FFD84D]" />
                  <span className="text-[0.65rem] font-extrabold tracking-[0.12em] text-[#132B3F]/60 uppercase">Included</span>
                </div>
              </div>
            </ScrollStaggerItem>
          ))}
        </div>

        <ScrollStaggerItem y={28} className="mt-14 rounded-3xl bg-gradient-to-br from-[#FF8A5C]/10 to-[#FFD84D]/10 px-8 py-10 text-center border-2 border-[#FF8A5C]/10">
          <h3 className="text-2xl font-black tracking-tight text-[#132B3F] md:text-3xl">Want this for your brand?</h3>
          <p className="mt-3 text-base text-muted-foreground max-w-xl mx-auto">Campaigns built by research — not hope. Tell us what you sell, and we'll tell you where to put the budget.</p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact-us" className={buttonVariants({ size: "lg", className: "bg-[#FF8A5C] text-white shadow-lg" })}>Get a free quote</Link>
            <Link href="/portfolio/" className={buttonVariants({ variant: "outline", size: "lg" })}>See our case studies</Link>
          </div>
        </ScrollStaggerItem>
      </ScrollStagger>
    </section>
  );
}
