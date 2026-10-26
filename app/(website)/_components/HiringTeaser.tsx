import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import RollingText from "@/components/RollingText";
import {
  ScrollStagger,
  ScrollStaggerItem,
} from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { OPEN_POSITIONS } from "@/lib/constant/careers";
import { DoodleLayer, PlusGrid, Sparkle } from "./Doodles";

const FEATURED_ROLES = OPEN_POSITIONS.slice(0, 3);

export default function HiringTeaser() {
  return (
    <section
      className="relative border-t py-16 md:px-10 md:py-20"
      aria-label="Open positions"
    >
      <DoodleLayer>
        <PlusGrid className="doodle-drift absolute top-8 right-2 hidden size-16 text-primary/20 lg:block" />
        <ScrollShape
          rotate={-44}
          drift={0.06}
          className="absolute top-1/3 right-[30%] hidden size-4 text-primary/40 md:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
        <Sparkle
          className="doodle-drift absolute bottom-10 left-1/2 hidden size-3 text-foreground/20 lg:block"
          style={{ animationDelay: "3s" }}
        />
      </DoodleLayer>
      <Reveal y={20}>
        <div className="relative flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <div>
            <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] leading-tight font-semibold tracking-tight">
              We&rsquo;re hiring.
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {`${OPEN_POSITIONS.length} roles open right now - creative, marketing and tech, on-site in Ambernath.`}
            </p>
          </div>

          <Link
            href="/work-with-us/careers"
            className="group inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            <RollingText className="w-auto">See all open roles</RollingText>
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
          </Link>
        </div>
      </Reveal>

      <ScrollStagger className="mt-8 border-b border-border md:mt-10">
        <ul>
          {FEATURED_ROLES.map((role) => (
            <li key={role.id} className="border-t border-border">
              <ScrollStaggerItem className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 py-4">
                <p className="font-medium">{role.title}</p>
                <p className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted-foreground">
                  <span>{role.department}</span>
                  <span>{role.location}</span>
                  <span>{role.type}</span>
                </p>
              </ScrollStaggerItem>
            </li>
          ))}
        </ul>
      </ScrollStagger>
    </section>
  );
}
