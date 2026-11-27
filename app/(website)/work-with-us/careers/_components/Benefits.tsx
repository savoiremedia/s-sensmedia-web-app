import {
  DoodleLayer,
  Orbit,
  Sparkle,
} from "@/app/(website)/_components/Doodles";
import Reveal from "@/components/Reveal";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { CAREER_BENEFITS } from "@/lib/constant/careers";
import { cn } from "@/lib/utils";

const TILE_STYLES = [
  "bg-[#132B3F] text-[#FFF4DE]",
  "bg-[#FF8A5C] text-white",
  "bg-[#FFD84D] text-[#132B3F]",
  "bg-white text-[#132B3F] border border-[#132B3F]/10",
];

export default function Benefits() {
  return (
    <section
      className="relative overflow-x-clip border-t border-dashed border-[#132B3F]/20 md:bg-[#FFF4DE] py-16 md:px-10 md:py-24"
      aria-label="Why join us"
    >
      <DoodleLayer>
        <Orbit className="absolute top-14 right-[5%] hidden size-20 text-[#FF8A5C]/25 lg:block" />
        <ScrollShape
          rotate={34}
          drift={0.05}
          className="absolute bottom-20 left-[5%] hidden size-4 text-[#FF8A5C]/60 md:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
      </DoodleLayer>

      <div className="relative grid items-start gap-12 lg:mx-auto lg:max-w-7xl lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28">
          <p className="inline-flex rotate-1 items-center rounded-full bg-[#132B3F] px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.2em] text-[#FFF4DE] uppercase shadow-md">
            Why join us
          </p>

          <h2 className="mt-6 text-[clamp(2rem,5vw,3.5rem)] leading-[1.05] font-black tracking-tight text-[#132B3F]">
            <span className="block">Perks you&rsquo;ll</span>
            <span className="block text-[#FF8A5C]">actually love.</span>
          </h2>

          <div aria-hidden="true" className="mt-6 flex items-center gap-2">
            {[0, 1, 2].map((dot) => (
              <span key={dot} className="size-1.5 rounded-full bg-[#132B3F]" />
            ))}
            <span className="h-px w-14 bg-[#132B3F]/40" />
          </div>

          <p className="mt-6 max-w-md leading-relaxed text-[#132B3F]/75">
            Great work happens on great days. That&rsquo;s why we back you with
            real flexibility, room to grow, and benefits that show up when it
            counts &mdash; not just on paper.
          </p>
        </Reveal>

        <ScrollStagger className="border-t border-[#132B3F]/20">
          <ol className="border-t border-[#132B3F]/20">
            {CAREER_BENEFITS.map(
              ({ icon: Icon, title, description }, index) => (
                <ScrollStaggerItem key={title} y={28}>
                  <li className="group flex items-start gap-4 border-b border-[#132B3F]/15 px-3 py-6 transition-colors duration-300 ease-out hover:bg-white/70 md:gap-5">
                    <span
                      aria-hidden="true"
                      className="mt-1 w-7 shrink-0 text-xl leading-none font-black tabular-nums tracking-tight text-[#132B3F]/25 transition-colors duration-300 ease-out group-hover:text-[#FF8A5C]"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span
                      className={cn(
                        "flex size-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 ease-out group-hover:-rotate-6 motion-reduce:transition-none",
                        TILE_STYLES[index % TILE_STYLES.length],
                      )}
                    >
                      <Icon aria-hidden="true" className="size-5" />
                    </span>

                    <div className="min-w-0">
                      <p className="text-base font-black tracking-tight text-[#132B3F]">
                        {title}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#132B3F]/70">
                        {description}
                      </p>
                    </div>
                  </li>
                </ScrollStaggerItem>
              ),
            )}
          </ol>
        </ScrollStagger>
      </div>
    </section>
  );
}
