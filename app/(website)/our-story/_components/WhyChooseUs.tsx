import { Send } from "lucide-react";
import Link from "next/link";
import {
  ScrollStagger,
  ScrollStaggerItem,
} from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { buttonVariants } from "@/components/ui/button";
import { WHY_CHOOSE_US } from "@/lib/constant/story";
import { cn } from "@/lib/utils";
import { DoodleLayer, PlusGrid, Sparkle } from "../../_components/Doodles";

/**
 * "Why teams choose us", restyled to the sticker-card composition
 * (pixelfrog's yellow-band treatment): rotated white cards on a cream
 * band, each with its own vivid number chip, straightening on hover.
 * Fixed ink per chip colour, safe in any mode.
 */

const CHIP_STYLES = [
  "bg-primary text-primary-foreground",
  "bg-[#FFD84D] text-[#132B3F]",
  "bg-[#FF8A5C] text-white",
  "bg-[#FFF0D1] text-[#132B3F]",
];

const CARD_ROTATIONS = [
  "md:-rotate-1",
  "md:rotate-1",
  "md:-rotate-1",
  "md:rotate-1",
];

export default function WhyChooseUs() {
  return (
    <section
      className="relative border-y border-border bg-[#FFF4DE] py-16 md:py-20"
      aria-label="Why teams choose us"
    >
      <DoodleLayer>
        <PlusGrid className="absolute bottom-8 left-4 hidden size-14 text-[#132B3F]/10 lg:block" />
        <ScrollShape
          rotate={34}
          drift={0.05}
          className="absolute top-14 right-[7%] hidden size-5 text-[#FF8A5C]/60 md:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
      </DoodleLayer>

      <ScrollStagger className="relative px-6 md:px-10">
        <ScrollStaggerItem>
        
          <h2 className="mt-4 text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight text-[#132B3F]">
            Why teams choose us
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-[#132B3F]/75">
            Plenty of studios can make it look good. These are the reasons the
            work performs - and why clients tend to stay.
          </p>
        </ScrollStaggerItem>

        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {WHY_CHOOSE_US.map(({ title, description }, index) => (
            <ScrollStaggerItem key={title} className="list-none">
              <li
                className={cn(
                  "motion-safe:hover:rotate-0 group h-full rounded-[1.75rem]  p-7 shadow-lg transition-transform duration-300 ease-out md:p-8",
                  CARD_ROTATIONS[index % CARD_ROTATIONS.length],
                  CHIP_STYLES[index % CHIP_STYLES.length],
                )}
              >
              
                <h3 className="mt-4 text-xl font-semibold tracking-tight ">
                  {title}
                </h3>
                <p className="mt-3 max-w-[46ch] leading-relaxed ">
                  {description}
                </p>
              </li>
            </ScrollStaggerItem>
          ))}
        </ul>

        <ScrollStaggerItem>
          <div className="mt-10">
            <Link
              href="/contact-us"
              className={
                buttonVariants({  size: "lg" }) +
                "flex items-center gap-3"
              }
            >
              Send us a message <Send />
            </Link>
          </div>
        </ScrollStaggerItem>
      </ScrollStagger>
    </section>
  );
}
