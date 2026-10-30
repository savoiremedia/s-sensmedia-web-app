import { Check } from "lucide-react";
import Image from "next/image";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { CAREER_BENEFITS } from "@/lib/constant/careers";
import { DoodleLayer, Orbit, Sparkle } from "@/app/(website)/_components/Doodles";

const FLOAT_POSITIONS = [
  "top-[9%] left-[12%] [animation-delay:0s]",
  "top-[7%] right-[13%] [animation-delay:0.6s]",
  "top-[40%] left-[5%] [animation-delay:1.2s]",
  "bottom-[13%] left-[19%] [animation-delay:0.3s]",
  "bottom-[9%] right-[18%] [animation-delay:0.9s]",
  "top-[38%] right-[6%] [animation-delay:1.5s]",
];

export default function Benefits() {
  return (
    <section
      className="relative overflow-hidden border-t border-dashed border-[#132B3F]/20 bg-[#FFF4DE] py-16 md:px-10 md:py-24"
      aria-label="Why join us"
    >
      <DoodleLayer>
        <Orbit className="absolute top-16 right-[6%] hidden size-20 text-[#FF8A5C]/25 lg:block" />
        <ScrollShape
          rotate={34}
          drift={0.05}
          className="absolute bottom-16 left-[6%] hidden size-4 text-[#FF8A5C]/60 md:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
      </DoodleLayer>

      <div className="relative grid items-center gap-14 lg:mx-auto lg:max-w-7xl lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
        <ScrollStagger>
          <ScrollStaggerItem>
            <p className="inline-flex rotate-1 items-center rounded-full bg-[#132B3F] px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.2em] text-[#FFF4DE] uppercase shadow-md">
              Why join us
            </p>
          </ScrollStaggerItem>

          <ScrollStaggerItem>
            <h2 className="mt-5 text-[clamp(1.875rem,4.5vw,3.25rem)] leading-[1.08] font-black tracking-tight text-[#132B3F]">
              <span className="block">Perks you&rsquo;ll</span>
              <span className="block text-[#FF8A5C]">actually love.</span>
            </h2>
          </ScrollStaggerItem>

          <ScrollStaggerItem>
            <div aria-hidden="true" className="mt-6 flex items-center gap-2">
              {[0, 1, 2].map((dot) => (
                <span
                  key={dot}
                  className="size-1.5 rounded-full bg-[#132B3F]"
                />
              ))}
              <span className="h-px w-14 bg-[#132B3F]/40" />
            </div>
          </ScrollStaggerItem>

          <ScrollStaggerItem>
            <p className="mt-6 max-w-lg leading-relaxed text-[#132B3F]/75">
              Great work happens on great days. That&rsquo;s why we back you with
              real flexibility, room to grow, and benefits that show up when it
              counts - not just on paper.
            </p>
          </ScrollStaggerItem>

          <ScrollStaggerItem>
            <ul className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2">
              {CAREER_BENEFITS.map(({ title, description }) => (
                <li key={title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#FF8A5C] shadow-sm">
                    <Check
                      aria-hidden="true"
                      className="size-3 text-white"
                      strokeWidth={4}
                    />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#132B3F]">{title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#132B3F]/65">
                      {description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </ScrollStaggerItem>
        </ScrollStagger>

        <ScrollStaggerItem y={30}>
          <div
            aria-hidden="true"
            className="relative hidden overflow-hidden rounded-[2rem] border-2 border-dashed border-[#132B3F]/20 bg-white/60 sm:min-h-[440px] sm:block lg:min-h-[520px]"
          >
            <div
              className="absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  "radial-gradient(#132B3F 1px, transparent 1px)",
                backgroundSize: "14px 14px",
              }}
            />
            <div className="absolute -top-24 -right-16 size-72 rounded-full bg-[#FFD84D]/40 blur-3xl" />
            <div className="absolute -bottom-24 -left-16 size-72 rounded-full bg-[#FF8A5C]/25 blur-3xl" />

            <div className="absolute inset-0 flex items-center justify-center">
              <Image
                src="/logo.avif"
                alt=""
                width={200}
                height={200}
                className="object-contain sm:h-32 sm:w-32 md:h-36 md:w-36 lg:h-32 lg:w-32 xl:h-40 xl:w-40"
              />
            </div>

            {CAREER_BENEFITS.map(({ icon: Icon, title }, index) => (
              <div
                key={title}
                className={`absolute flex size-14 items-center justify-center rounded-2xl border-2 border-dashed border-[#132B3F]/15 bg-white shadow-lg motion-safe:hover:-rotate-3 [animation-duration:3.5s] motion-reduce:animate-none ${FLOAT_POSITIONS[index % FLOAT_POSITIONS.length]}`}
              >
                <Icon className="size-6 text-[#132B3F]" />
              </div>
            ))}
          </div>
        </ScrollStaggerItem>
      </div>
    </section>
  );
}
