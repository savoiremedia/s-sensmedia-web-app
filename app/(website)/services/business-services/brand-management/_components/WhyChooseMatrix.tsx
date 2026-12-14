import Link from "next/link";
import { Orbit, Sparkle, Squiggle } from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { WHY_CHOOSE } from "@/lib/constant/brand-management";
import { cn } from "@/lib/utils";

const TILES = [
  { bg: "bg-[#FF8A5C]", text: "text-white", soft: "text-white/75" },
  { bg: "bg-[#FFD84D]", text: "text-[#132B3F]", soft: "text-[#132B3F]/70" },
  { bg: "bg-[#132B3F]", text: "text-[#FFF4DE]", soft: "text-[#FFF4DE]/70" },
  { bg: "bg-[#FFD84D]", text: "text-[#132B3F]", soft: "text-[#132B3F]/70" },
  { bg: "bg-[#132B3F]", text: "text-[#FFF4DE]", soft: "text-[#FFF4DE]/70" },
] as const;

const TILES_DOODLES = [
  { Icon: Sparkle, className: "text-white/70" },
  { Icon: Squiggle, className: "text-[#132B3F]/50" },
  { Icon: Orbit, className: "text-[#FFF4DE]/60" },
] as const;

export default function WhyChooseMatrix() {
  return (
    <section
      className="relative border-t py-16 md:px-10 md:py-20"
      aria-label="Why choose S-Sense Media"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
      >
        <Orbit className="doodle-drift absolute -top-4 right-5 hidden size-24 text-primary/15 lg:block" />
      </div>

      <ScrollStagger className="relative">
        <ScrollStaggerItem y={20}>
          <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight text-balance">
            Why choose S-Sense Media
          </h2>
          <p className="mt-4 max-w-[58ch] leading-relaxed text-muted-foreground">
            The difference shows up in how we work - not just what we deliver.
          </p>
        </ScrollStaggerItem>

        <div className="mt-10 grid gap-px overflow-hidden rounded-4xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE.map(({ title, description }, index) => {
            const tile = TILES[index % TILES.length];
            const { Icon, className: doodleClassName } =
              TILES_DOODLES[index % TILES_DOODLES.length];

            return (
              <ScrollStaggerItem key={title} y={20} className={tile.bg}>
                <div
                  className={cn(
                    "relative h-full overflow-hidden rounded-3xl px-6 py-8 transition-all duration-300 ease-out motion-reduce:transition-none",
                    "hover:-translate-y-1.5 hover:shadow-2xl motion-reduce:transition-none motion-reduce:hover:translate-y-0",
                  )}
                >
                  <Icon
                    aria-hidden="true"
                    className={cn(
                      "absolute top-5 right-5 size-7 motion-reduce:animate-none",
                      doodleClassName,
                    )}
                  />
                  <h3 className={cn("font-semibold tracking-tight", tile.text)}>
                    {title}
                  </h3>
                  <p className={cn("mt-2 text-sm leading-relaxed", tile.soft)}>
                    {description}
                  </p>
                </div>
              </ScrollStaggerItem>
            );
          })}

          <ScrollStaggerItem y={20} className="bg-primary">
            <div className="relative h-full overflow-hidden rounded-3xl bg-primary px-6 py-8 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-2xl motion-reduce:transition-none motion-reduce:hover:translate-y-0">
              <Sparkle
                aria-hidden="true"
                className="absolute top-5 right-5 size-7 text-primary-foreground/70"
              />
              <Link
                href="/contact-us"
                className="group flex h-full flex-col justify-between text-primary-foreground outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                <span className="font-semibold tracking-tight">
                  Start a project
                </span>
                <span className="mt-2 text-sm text-primary-foreground/80">
                  Tell us what you&rsquo;re building - we&rsquo;ll reply with a
                  plan.
                </span>
              </Link>
            </div>
          </ScrollStaggerItem>
        </div>
      </ScrollStagger>
    </section>
  );
}
