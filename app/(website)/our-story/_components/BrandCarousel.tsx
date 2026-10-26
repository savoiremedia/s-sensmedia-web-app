import { BRAND_NAMES } from "@/lib/constant/story";
import Reveal from "@/components/Reveal";
import { Sparkle } from "../../_components/Doodles";

/**
 * Brand marquee restyled as pixelfrog's coloured ribbon treatment: a
 * full-bleed vivid band with big uppercase names and sparkle separators,
 * time-driven with hover-pause and reduced-motion off.
 */
export default function BrandCarousel() {
  const names = BRAND_NAMES.map((name, index) => (
    <li
      key={name}
      className="flex items-center gap-8 text-xl font-black tracking-tight whitespace-nowrap uppercase md:gap-10 md:text-3xl"
    >
      {name}
      <Sparkle
        aria-hidden="true"
        className="size-4 opacity-70 md:size-5"
      />
    </li>
  ));

  return (
    <section
      className="border-t py-12 md:py-16"
      aria-label="Brands we work with"
    >
      <Reveal y={20}>
        <div className="overflow-hidden">
          <div className="group -rotate-1 bg-[#FF8A5C] py-4 text-white md:py-5">
            <div className="flex w-max overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
              <div className="flex w-max animate-[brand-marquee_40s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
                <ul className="flex shrink-0 items-center gap-8 pr-8 md:gap-10 md:pr-10">
                  {names}
                </ul>
                <ul
                  aria-hidden="true"
                  className="flex shrink-0 items-center gap-8 pr-8 md:gap-10 md:pr-10"
                >
                  {names}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
