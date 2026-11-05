import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { STORY_STATS } from "@/lib/constant/story";
import CountUp from "./CountUp";
import { DoodleLayer, Orbit, Sparkle, Squiggle, Star } from "./Doodles";

const SKINS = [
  {
    bg: "#FFD84D",
    fg: "#132B3F",
    num: "#132B3F",
    star: "#FF8A5C",
    rotate: "rotate-[-2.5deg]",
  },
  {
    bg: "#FF8A5C",
    fg: "#FFF4DE",
    num: "#FFF4DE",
    star: "#FFD84D",
    rotate: "rotate-[1.8deg]",
  },
  {
    bg: "#132B3F",
    fg: "#FFF4DE",
    num: "#FFD84D",
    star: "#FF8A5C",
    rotate: "rotate-[-1.6deg]",
  },
  {
    bg: "#FFF4DE",
    fg: "#132B3F",
    num: "#132B3F",
    star: "#FF8A5C",
    rotate: "rotate-[2.4deg]",
  },
] as const;

export default function StatsBand() {
  return (
    <section className="relative overflow-hidden border-t bg-[#FFF4DE] px-5 py-12 md:px-10 md:py-14">
      <div
        aria-hidden="true"
        className="hero-dots absolute inset-0 opacity-60"
      />

      <DoodleLayer>
        <Sparkle className="hero-sticker absolute top-5 right-3 size-5 text-[#FF8A5C]/70 md:size-6" />
        <Star
          className="doodle-drift absolute top-14 left-4 hidden size-5 text-[#FFD84D] md:block"
          style={{ animationDelay: "1.4s" }}
        />
        <Squiggle className="absolute right-[7%] bottom-4 hidden w-24 text-[#132B3F]/20 lg:block" />
        <Orbit className="absolute bottom-6 left-[5%] hidden size-16 text-[#FF8A5C]/35 lg:block" />
      </DoodleLayer>

      <ScrollStagger className="relative z-10">
     

        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
          {STORY_STATS.map((stat, index) => {
            const skin = SKINS[index % SKINS.length];

            return (
              <ScrollStaggerItem key={stat.label} y={50} className="h-full">
                <div
                  className={`hero-sticker relative flex h-full flex-col justify-between gap-6 border-[3px] border-[#132B3F] px-5 py-6 shadow-[7px_7px_0_0_#132B3F] transition-transform duration-300 hover:-translate-y-1.5 motion-reduce:transition-none ${skin.rotate}`}
                  style={{
                    background: skin.bg,
                    color: skin.fg,
                    animationDelay: `${index * 0.45}s`,
                  }}
                >
                  <Star
                    className="absolute -top-3 -right-3 size-6"
                    style={{ color: skin.star }}
                  />
                  <span className="block" style={{ color: skin.num }}>
                    <CountUp
                      value={stat.value}
                      delay={index * 0.5}
                      duration={5}
                      className="block text-[clamp(2rem,4vw,3rem)] leading-none font-black tracking-tight"
                    />
                  </span>
                  <p className="text-[0.7rem] leading-snug font-extrabold tracking-[0.14em] uppercase opacity-75">
                    {stat.label}
                  </p>
                </div>
              </ScrollStaggerItem>
            );
          })}
        </div>
      </ScrollStagger>
    </section>
  );
}
