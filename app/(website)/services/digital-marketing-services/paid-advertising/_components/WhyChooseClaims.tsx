"use client";

import { DoodleLayer, Megaphone, Star } from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { CLAIMS } from "@/lib/constant/paid-advertising";

export default function WhyChooseClaims() {
  return (
    <section className="relative overflow-hidden border-t py-16 md:px-10 md:py-20 bg-white">
      <DoodleLayer>
        <Star aria-hidden="true" className="absolute top-10 left-[8%] hidden size-12 text-[#FFD84D]/15 lg:block" />
        <Megaphone aria-hidden="true" className="absolute bottom-8 right-[8%] hidden size-10 text-[#FF8A5C]/15 lg:block rotate-12" />
      </DoodleLayer>
      <ScrollStagger className="relative">
        <ScrollStaggerItem y={20}>
          <span className="inline-flex -rotate-1 items-center gap-2 rounded-full bg-[#FF8A5C] px-3 py-1.5 text-[0.65rem] font-extrabold tracking-[0.18em] text-white uppercase shadow-md"><Star aria-hidden="true" className="size-3" /> Why us</span>
          <h2 className="mt-5 text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">Why choose S-Sense Media</h2>
        </ScrollStaggerItem>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {CLAIMS.map(({ title, description }, i) => (
            <ScrollStaggerItem key={title} y={22}>
              <article className={`relative overflow-hidden rounded-3xl p-7 border-2 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg ${i % 3 === 0 ? "bg-[#132B3F] text-[#FFF4DE] border-[#132B3F]/20 rotate-[0.5deg]" : i % 3 === 1 ? "bg-[#FFF4DE] text-[#132B3F] border-[#FFD84D]/40 -rotate-[0.5deg]" : "bg-[#FF8A5C] text-white border-[#FF8A5C]/20 rotate-[0deg]"}`}>
                <Megaphone aria-hidden="true" className={`absolute -top-3 -right-3 size-14 opacity-10 ${i % 3 === 2 ? "text-white" : "text-[#FFD84D]"}`} />
                <h3 className="text-xl font-bold tracking-tight">{title}</h3>
                <p className="mt-2 leading-relaxed opacity-80">{description}</p>
              </article>
            </ScrollStaggerItem>
          ))}
        </div>
      </ScrollStagger>
    </section>
  );
}
