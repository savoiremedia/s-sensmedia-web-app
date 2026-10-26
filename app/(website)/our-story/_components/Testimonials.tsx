import Reveal from "@/components/Reveal";
import FanTestimonials from "@/components/FanTestimonials";
import ScrollShape from "@/components/ScrollShape";
import { STORY_STATS, TESTIMONIALS } from "@/lib/constant/story";
import { cn } from "@/lib/utils";
import { DoodleLayer, PlusGrid, Sparkle } from "../../_components/Doodles";



const INK = "text-[#132B3F]";

export default function Testimonials() {
  const projectStat =
    STORY_STATS.find((stat) => /project/i.test(stat.label))?.value ?? "120+";

  return (
    <section
      className="border-t py-16 md:px-4 md:py-20"
      aria-label="Client testimonials"
    >
      <div className="relative overflow-hidden rounded-4xl bg-[#FFF4DE] px-6 py-14 md:px-10 md:py-20">
        <DoodleLayer>
          <PlusGrid className="absolute right-4 bottom-8 hidden size-14 text-[#132B3F]/10 lg:block" />
          <ScrollShape
            rotate={40}
            drift={0.05}
            className="absolute top-8 right-[12%] hidden size-5 text-[#132B3F]/25 md:block"
          >
            <Sparkle className="doodle-drift size-full" />
          </ScrollShape>
          <ScrollShape
            rotate={-34}
            drift={-0.07}
            className="absolute bottom-24 left-6 hidden size-4 text-[#132B3F]/20 lg:block"
          >
            <Sparkle className="doodle-drift size-full" />
          </ScrollShape>
        </DoodleLayer>

        <Reveal y={20}>
          <div className="relative max-w-3xl">
          
            <h2
              className={cn(
                "mt-2 text-[clamp(2.5rem,7vw,5.25rem)] leading-[0.95] font-black tracking-tight uppercase",
                INK,
              )}
            >
              <span className="block">Trusted by</span>
              <span className="block">{projectStat} brands</span>
            </h2>
          </div>
        </Reveal>

        <FanTestimonials items={TESTIMONIALS} className="mt-10 md:mt-16" />
      </div>
    </section>
  );
}
