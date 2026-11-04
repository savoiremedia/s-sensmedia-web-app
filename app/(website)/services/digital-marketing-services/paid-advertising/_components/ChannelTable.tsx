"use client";

import { DoodleLayer, Megaphone, Target } from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { CHANNELS } from "@/lib/constant/paid-advertising";

export default function ChannelTable() {
  return (
    <section className="relative overflow-hidden border-t py-16 md:px-10 md:py-20 bg-[#FFFDF8]">
      <DoodleLayer>
        <Target aria-hidden="true" className="absolute top-10 left-[6%] hidden size-12 text-[#FF8A5C]/15 lg:block" />
        <Megaphone aria-hidden="true" className="absolute bottom-8 right-[6%] hidden size-10 text-[#132B3F]/10 lg:block rotate-15" />
      </DoodleLayer>
      <ScrollStagger className="relative mx-auto max-w-4xl">
        <ScrollStaggerItem y={20}>
          <span className="inline-flex -rotate-1 items-center gap-2 rounded-full bg-[#132B3F] px-3 py-1.5 text-[0.65rem] font-extrabold tracking-[0.18em] text-[#FFF4DE] uppercase shadow-md">
            <Target aria-hidden="true" className="size-3 text-[#FF8A5C]" /> Channels
          </span>
          <h2 className="mt-5 text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight text-balance">Where we put your ads</h2>
        </ScrollStaggerItem>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CHANNELS.map((row, i) => (
            <ScrollStaggerItem key={row.channel} y={22}>
              <article className={`group relative flex flex-col gap-5 p-6 rounded-3xl border-2 border-[#132B3F]/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[#FF8A5C]/30 ${i % 2 === 0 ? "bg-[#132B3F]/60 text-[#FFF4DE]" : "bg-[#FFFDF8] text-[#132B3F]"}`}>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="flex items-center gap-2 text-2xl font-black uppercase tabular-nums text-[#FF8A5C]">{row.channel}</span>
                  <Target aria-hidden="true" className={`size-10 absolute top-3 right-3 opacity-15 ${(i % 3 === 0) ? "text-white" : "text-[#FFD84D]"}`} />
                </div>
                <p className="font-bold tracking-tight mt-0.5">{row.format}</p>
                <p className="text-sm leading-relaxed text-[#132B3F]/75 mt-2 max-w-[36ch]">{row.bestFor}</p>
              </article>
            </ScrollStaggerItem>
          ))}
        </div>
      </ScrollStagger>
    </section>
  );
}
