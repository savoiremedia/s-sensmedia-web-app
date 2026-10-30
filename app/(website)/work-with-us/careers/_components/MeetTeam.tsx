import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import ParallaxImage from "@/components/ParallaxImage";
import { buttonVariants } from "@/components/ui/button";
import { DoodleLayer, PlusGrid, Sparkle, Squiggle } from "@/app/(website)/_components/Doodles";

export default function MeetTeam() {
  return (
    <section
      id="meet-the-team"
      className="relative overflow-hidden py-16 md:px-10 md:py-24"
      aria-label="Meet the team"
    >
      <DoodleLayer>
        <PlusGrid className="absolute top-16 left-[5%] hidden size-14 text-[#132B3F]/10 lg:block" />
        <ScrollShape
          rotate={-32}
          drift={-0.05}
          className="absolute top-24 right-[7%] hidden size-5 text-[#FF8A5C]/60 md:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
        <Sparkle
          aria-hidden="true"
          className="doodle-drift absolute bottom-20 left-[42%] hidden size-3 text-[#FFD84D] lg:block"
          style={{ animationDelay: "2.2s" }}
        />
      </DoodleLayer>

      <div className="relative grid items-start gap-12 lg:mx-auto lg:max-w-7xl lg:grid-cols-2 lg:gap-16">
        <ScrollStagger>
          <ScrollStaggerItem>
            <p className="inline-flex -rotate-1 items-center rounded-full border-2 border-dashed border-[#132B3F] bg-[#FFD84D] px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.2em] text-[#132B3F] uppercase shadow-md">
              The studio
            </p>
          </ScrollStaggerItem>

          <ScrollStaggerItem>
            <h2 className="mt-6 text-[clamp(1.875rem,4.5vw,3.25rem)] leading-[1.08] font-black tracking-tight text-[#132B3F]">
              <span className="block">Meet the team working</span>
              <span className="block text-[#132B3F]/40">
                behin d our success.
              </span>
            </h2>
            <Squiggle aria-hidden="true" className="mt-5 w-32 text-[#FF8A5C]" />
          </ScrollStaggerItem>

          <ScrollStaggerItem>
            <p className="mt-6 max-w-md leading-relaxed text-[#132B3F]/75">
              Our team is a group of talents solving real customer problems with
              sincerity. Every member brings their own craft to the table -
              smart, skilled, and genuinely invested in the work we put out.
            </p>
          </ScrollStaggerItem>

          <ScrollStaggerItem>
            <Link
              href="/work-with-us/meet-the-team"
              className={buttonVariants({ size: "lg", className: "mt-8" })}
            >
              See who you&rsquo;d work with
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </ScrollStaggerItem>
        </ScrollStagger>

        <ScrollStaggerItem y={30}>
          <div className="relative">
            <ParallaxImage
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1800&q=75"
              alt="The S-Sense Media team collaborating around a desk in the studio"
              amount={10}
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="aspect-16/10 rounded-[2rem] border-4 border-white shadow-xl shadow-[#132B3F]/10 sm:aspect-[16/9] lg:aspect-[4/3]"
              imageClassName="grayscale-[0.15]"
            />
            <span className="absolute -bottom-5 -left-2 inline-flex rotate-[-4deg] flex-col gap-0.5 bg-[#FFD84D] px-5 py-3 shadow-lg md:-left-6">
              <span className="text-[0.65rem] font-bold tracking-[0.18em] text-[#132B3F]/70 uppercase">
                One team
              </span>
              <span className="text-xl leading-tight font-black tracking-tight text-[#132B3F] uppercase">
                Every craft
              </span>
            </span>
          </div>
        </ScrollStaggerItem>
      </div>
    </section>
  );
}
