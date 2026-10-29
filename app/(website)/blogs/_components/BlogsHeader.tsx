import Reveal from "@/components/Reveal";
import ScrollShape from "@/components/ScrollShape";
import { formatBlogDate } from "@/lib/constant/blogs";
import {
  DoodleLayer,
  Halftone,
  Orbit,
  Sparkle,
  Squiggle,
} from "../../_components/Doodles";

/**
 * Blogs statement band — deliberately NOT the contact look: a deep
 * navy "field notes" slab with cream display type, a yellow flower
 * glyph, dashed-cream meta stickers and halftone/orbit doodles.
 * Contact keeps the cream/yellow/white-card identity.
 */
export default function BlogsHeader({
  total,
  latestDate,
}: {
  total: number;
  latestDate: string;
}) {
  return (
    <header className="relative overflow-hidden rounded-2xl bg-[#132B3F] px-6 py-14 md:px-10 md:py-20">
      <div
        aria-hidden="true"
        className="hero-dots hero-dots--light absolute inset-0 opacity-40"
      />

      <DoodleLayer>
        <Halftone className="absolute top-10 right-[7%] hidden size-14 text-[#FFF4DE]/20 lg:block" />
        <Orbit className="absolute bottom-10 right-[17%] hidden size-16 text-[#FFD84D]/25 lg:block" />
        <ScrollShape
          rotate={38}
          drift={0.06}
          className="absolute top-1/2 left-[4%] hidden size-5 text-[#FF8A5C]/70 md:block"
        >
          <Sparkle className="size-full" />
        </ScrollShape>
        <Sparkle
          aria-hidden="true"
          className="doodle-drift absolute bottom-24 left-[46%] hidden size-3 text-[#FFF4DE]/30 lg:block"
          style={{ animationDelay: "2.4s" }}
        />
      </DoodleLayer>

      <Reveal y={20}>
        <div className="relative">
          <span className="inline-flex -rotate-2 items-center gap-2 rounded-full bg-[#FF8A5C] px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.2em] text-white uppercase shadow-md">
            <Sparkle aria-hidden="true" className="size-3" />
            The s-sense field notes
          </span>
          <div className="mt-6 grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-end md:gap-12">
            <h1 className="text-[clamp(2.4rem,5.5vw,4.25rem)] leading-[1.04] font-black tracking-tight text-[#FFF4DE]">
              <span aria-hidden="true">Ideas we t</span>
              <Sparkle
                aria-hidden="true"
                className="inline-block size-[1em] animate-spin -mx-1 -mt-2 -rotate-12 text-[#FFD84D] motion-reduce:[animation-play-state:paused]"
              />
              <span aria-hidden="true">st, then write down.</span>
            </h1>
            <p className="max-w-xl leading-relaxed text-[#FFF4DE]/75">
              Search, social, creative and the numbers behind them - what
              we&rsquo;re learning on live accounts, written while it&rsquo;s
              still useful. No trend roundups.
            </p>
          </div>
          <Squiggle
            aria-hidden="true"
            className="mt-6 w-40 text-[#FFD84D]"
          />
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <div className="relative mt-10 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center rounded-full bg-primary px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.18em] text-primary-foreground uppercase shadow-md">
            {total} {total === 1 ? "article" : "articles"}
          </span>
          <span className="inline-flex rotate-1 items-center rounded-full border-2 border-dashed border-[#FFF4DE]/50 px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.18em] text-[#FFF4DE] uppercase">
            Most recent {formatBlogDate(latestDate)}
          </span>
          <span className="inline-flex -rotate-1 items-center rounded-full bg-[#FFD84D] px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.18em] text-[#132B3F] uppercase shadow-md">
            Fresh, not trending
          </span>
        </div>
      </Reveal>
    </header>
  );
}
