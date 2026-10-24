import Reveal from "@/components/Reveal";
import { BRAND_NAMES } from "@/lib/constant/story";

export default function BrandCarousel() {
  const names = BRAND_NAMES.map((name) => (
    <li
      key={name}
      className="text-lg font-semibold tracking-tight text-muted-foreground/70 md:text-xl xl:text-3xl"
    >
      {name}
    </li>
  ));

  return (
    <section className="border-t py-12 md:px-10 md:py-14">
      <Reveal>
        <div className="group mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex w-max animate-[brand-marquee_40s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
            <ul className="flex shrink-0 items-center gap-12 pr-12 md:gap-16 md:pr-16">
              {names}
            </ul>
            <ul
              aria-hidden="true"
              className="flex shrink-0 items-center gap-12 pr-12 md:gap-16 md:pr-16"
            >
              {names}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
