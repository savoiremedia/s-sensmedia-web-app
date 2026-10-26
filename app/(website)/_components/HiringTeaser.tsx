import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import RollingText from "@/components/RollingText";
import {
  ScrollStagger,
  ScrollStaggerItem,
} from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { OPEN_POSITIONS } from "@/lib/constant/careers";
import { cn } from "@/lib/utils";
import { DoodleLayer, PlusGrid, Sparkle } from "./Doodles";

/**
 * Open-positions teaser, built to pixelfrog's sun-yellow band treatment:
 * full-bleed vivid yellow with navy ink, the featured roles as rotated
 * white sticker cards with fixed-ink department chips, and a rotated
 * location tag. Straightens on hover, inks are fixed per colour so it
 * is safe in any mode. Sits between two white sections, so the band
 * carries the rhythm flip.
 */

const FEATURED_ROLES = OPEN_POSITIONS.slice(0, 3);

const DEPARTMENT_CHIP: Record<string, string> = {
  "Digital Marketing": "bg-primary text-primary-foreground",
  Creative: "bg-[#FF8A5C] text-white",
  Technology: "bg-[#132B3F] text-[#FFF4DE]",
};

const CARD_ROTATIONS = [
  "md:-rotate-2",
  "md:rotate-1.5",
  "md:-rotate-1",
];

export default function HiringTeaser() {
  return (
    <section
      className="relative border-y border-[#132B3F]/10 bg-[#FFD84D] py-16 md:py-20"
      aria-label="Open positions"
    >
      <DoodleLayer>
        <PlusGrid className="absolute top-8 left-[3%] hidden size-14 text-[#132B3F]/15 lg:block" />
        <ScrollShape
          rotate={-40}
          drift={0.06}
          className="absolute top-1/3 right-[12%] hidden size-5 text-[#FF8A5C]/70 md:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
        <Sparkle
          aria-hidden="true"
          className="doodle-drift absolute bottom-16 left-[10%] hidden size-4 text-[#132B3F]/30 lg:block"
          style={{ animationDelay: "3s" }}
        />
      </DoodleLayer>

      <div className="relative px-6 md:px-10 lg:mx-auto lg:max-w-7xl">
        <ScrollStagger>
          <ScrollStaggerItem className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <p className="inline-flex -rotate-2 items-center rounded-full bg-[#132B3F] px-4 py-2 text-[0.65rem] font-bold tracking-[0.18em] text-[#FFD84D] uppercase shadow-md">
              We&rsquo;re hiring
            </p>
            <p className="inline-flex rotate-1 rounded-full bg-[#FFF4DE] px-3 py-1.5 text-[0.65rem] font-bold tracking-[0.16em] text-[#132B3F] uppercase shadow-sm">
              On-site in Ambernath
            </p>
          </ScrollStaggerItem>

          <ScrollStaggerItem className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <h2 className="mt-6 text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05] font-black tracking-tight text-[#132B3F]">
              {`${OPEN_POSITIONS.length} roles open right now.`}
              <span className="text-[#132B3F]/50 block">
                Creative, marketing and tech.
              </span>
            </h2>

            <Link
              href="/work-with-us/careers"
              className="group motion-safe:hover:-rotate-1 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out mt-6 inline-flex items-center gap-2 rounded-full bg-[#132B3F] px-6 py-3.5 text-sm font-bold tracking-wide text-[#FFF4DE] uppercase shadow-lg focus-visible:ring-[3px] focus-visible:ring-ring/60 focus-visible:outline-none motion-reduce:hover:rotate-0"
            >
              <RollingText className="w-auto">
                {`See all ${OPEN_POSITIONS.length} roles`}
              </RollingText>
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
              />
            </Link>
          </ScrollStaggerItem>
        </ScrollStagger>

        {/* Featured roles as a hand of dealt sticker cards */}
        <ScrollStagger gap={0.12}>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {FEATURED_ROLES.map((role, index) => (
              <ScrollStaggerItem key={role.id} className="list-none">
                <li
                  className={cn(
                    "motion-safe:hover:rotate-0 group flex h-full flex-col justify-between gap-6 rounded-[1.75rem] bg-white p-7 shadow-xl shadow-[#132B3F]/15 transition-transform duration-300 ease-out md:p-8",
                    CARD_ROTATIONS[index % CARD_ROTATIONS.length],
                  )}
                >
                  <div>
                    <p className="flex flex-wrap items-center gap-2">
                      <span
                        className={cn(
                          "inline-flex rounded-full px-3 py-1 text-[0.6rem] font-bold tracking-[0.14em] uppercase",
                          DEPARTMENT_CHIP[role.department] ??
                            "bg-[#132B3F] text-[#FFF4DE]",
                        )}
                      >
                        {role.department}
                      </span>
                      <span className="inline-flex rounded-full bg-[#FFF4DE] px-3 py-1 text-[0.6rem] font-bold tracking-[0.14em] text-[#132B3F] uppercase">
                        {role.type}
                      </span>
                    </p>
                    <h3 className="mt-4 text-xl leading-snug font-bold tracking-tight text-[#132B3F]">
                      {role.title}
                    </h3>
                    <p className="mt-3 max-w-[42ch] text-sm leading-relaxed text-[#132B3F]/70">
                      {role.description}
                    </p>
                  </div>
                  <p className="flex items-center justify-between border-t border-[#132B3F]/10 pt-4 text-xs font-semibold tracking-wide text-[#132B3F]/80 uppercase">
                    <span>{`${role.experience} · ${role.location.split(",")[0]}`}</span>
                    <span className="flex size-9 items-center justify-center rounded-full bg-[#FFD84D] text-[#132B3F] shadow-sm transition-transform duration-300 ease-out group-hover:rotate-45 motion-reduce:transition-none">
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    </span>
                  </p>
                </li>
              </ScrollStaggerItem>
            ))}
          </ul>
        </ScrollStagger>
      </div>
    </section>
  );
}
