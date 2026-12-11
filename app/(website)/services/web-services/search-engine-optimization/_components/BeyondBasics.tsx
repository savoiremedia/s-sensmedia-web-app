import {
  Halftone,
  Orbit,
  Sparkle,
  Squiggle,
} from "@/app/(website)/_components/Doodles";
import { ScrollStaggerItem } from "@/components/ScrollReveal";
import { BEYOND_BASES } from "@/lib/constant/search-engine-optimization";
import { cn } from "@/lib/utils";
import LedgerHead from "./LedgerHead";

const TILES = [
  {
    bg: "bg-[#FF8A5C]",
    text: "text-white",
    soft: "text-white/75",
    num: "text-white/40",
  },
  {
    bg: "bg-[#FFD84D]",
    text: "text-[#132B3F]",
    soft: "text-[#132B3F]/70",
    num: "text-[#132B3F]/30",
  },
  {
    bg: "bg-[#132B3F]",
    text: "text-[#FFF4DE]",
    soft: "text-[#FFF4DE]/70",
    num: "text-[#FFF4DE]/20",
  },
  {
    bg: "bg-primary",
    text: "text-white",
    soft: "text-white/75",
    num: "text-white/40",
  },
] as const;

const TILE_DOODLES = [
  { Icon: Sparkle, className: "text-white/60" },
  { Icon: Squiggle, className: "text-[#132B3F]/40" },
  { Icon: Orbit, className: "text-[#FFF4DE]/50" },
  { Icon: Halftone, className: "text-white/30" },
] as const;

export type BeyondBasicsData = {
  headTitle: string;
  headSupport: string;
  items: typeof BEYOND_BASES;
};

export const DEFAULT_DATA: BeyondBasicsData = {
  headTitle: "Beyond the basics",
  headSupport:
    " Three specialised services, for when the fundamentals are already\n            handled and you want the edge.",
  items: BEYOND_BASES,
};

export default function BeyondBasics({
  data = DEFAULT_DATA,
}: {
  data?: BeyondBasicsData;
}) {
  const { headTitle, headSupport, items } = data;

  return (
    <section
      className="relative border-t py-16 md:px-10 md:py-20"
      aria-label="Beyond the basics"
    >
      <LedgerHead data={{ title: headTitle, support: headSupport }} />

      <div className="mt-10 grid gap-px overflow-hidden rounded-4xl border border-border bg-border md:grid-cols-2">
        {items.map(({ title, detail }, index) => {
          const tile = TILES[index % TILES.length];
          const { Icon, className: doodleClass } =
            TILE_DOODLES[index % TILE_DOODLES.length];

          return (
            <ScrollStaggerItem key={title} y={20} className={tile.bg}>
              <div
                className={cn(
                  "relative h-full overflow-hidden rounded-3xl px-6 py-8 transition-all duration-300 ease-out",
                  "hover:-translate-y-1.5 hover:shadow-2xl motion-reduce:transition-none motion-reduce:hover:translate-y-0",
                )}
              >
                <Icon
                  aria-hidden="true"
                  className={cn("absolute top-5 right-5 size-7", doodleClass)}
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    "block text-[4rem] font-black leading-none tabular-nums",
                    tile.num,
                  )}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3
                  className={cn("mt-3 font-semibold tracking-tight", tile.text)}
                >
                  {title}
                </h3>
                <p className={cn("mt-2 text-sm leading-relaxed", tile.soft)}>
                  {detail}
                </p>
              </div>
            </ScrollStaggerItem>
          );
        })}
      </div>
    </section>
  );
}
