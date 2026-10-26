import {
  ScrollStagger,
  ScrollStaggerItem,
} from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { MISSION, VISION } from "@/lib/constant/story";
import { STORY_MEDIA } from "@/lib/media";
import { cn } from "@/lib/utils";
import { Sparkle } from "../../_components/Doodles";



const CARD_STYLES = [
  {
    card: "bg-[#FFF4DE] text-[#132B3F]",
    chip: "bg-primary text-primary-foreground",
    rotate: "md:-rotate-2",
  },
  {
    card: "bg-white text-[#132B3F]",
    chip: "bg-[#FFD84D] text-[#132B3F]",
    rotate: "md:rotate-2",
  },
];

function Pillar({
  label,
  statement,
  detail,
  index,
}: {
  label: string;
  statement: string;
  detail: string;
  index: number;
}) {
  const style = CARD_STYLES[index % CARD_STYLES.length];

  return (
    <figure
      className={cn(
        "motion-safe:hover:rotate-0 hover:skew-3 mx-auto max-w-2xl rounded-[1.75rem] p-8 shadow-2xl transition-transform duration-300 ease-out md:p-10",
        style.card,
        style.rotate,
      )}
    >
      <span
        className={cn(
          "inline-flex rounded-full px-3 py-1.5 text-[0.65rem] font-bold tracking-[0.18em] uppercase",
          style.chip,
        )}
      >
        {label}
      </span>
      <blockquote className="mt-5 text-balance text-[clamp(1.5rem,3vw,2.1rem)] leading-[1.2] font-semibold tracking-tight">
        {statement}
      </blockquote>
      <figcaption className="mt-5 max-w-md leading-relaxed opacity-75">
        {detail}
      </figcaption>
    </figure>
  );
}

export default function MissionVision() {
  return (
    <section
      className="relative overflow-hidden bg-foreground py-16 md:py-24"
      aria-label="Mission and vision"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-90"
        style={{
          backgroundImage: `url(${STORY_MEDIA.pattern})`,
          backgroundRepeat: "repeat",
          backgroundSize: "22rem auto",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-foreground/60"
      />

      <ScrollShape
        rotate={44}
        drift={0.07}
        className="absolute top-16 left-[8%] z-10 hidden size-5 text-[#FFD84D]/70 md:block"
      >
        <Sparkle className="doodle-drift size-full" />
      </ScrollShape>
      <ScrollShape
        rotate={-30}
        drift={-0.06}
        className="absolute right-[9%] bottom-16 z-10 hidden size-4 text-[#FF8A5C]/70 lg:block"
      >
        <Sparkle className="doodle-drift size-full" />
      </ScrollShape>

      <ScrollStagger className="relative flex flex-col items-center gap-10 px-6 md:px-10">
        <ScrollStaggerItem>
          <p
            aria-hidden="true"
            className="mx-auto flex items-center justify-center gap-2 text-background"
          >
            {[0, 1, 2].map((dot) => (
              <span
                key={dot}
                className="size-1.5 rounded-full bg-background/80"
              />
            ))}
            <span className="h-px w-14 bg-background/40" />
          </p>
        </ScrollStaggerItem>

        <ScrollStaggerItem className="w-full">
          <Pillar
            label="Our mission"
            statement={MISSION.statement}
            detail={MISSION.detail}
            index={0}
          />
        </ScrollStaggerItem>

        <ScrollStaggerItem className="w-full">
          <Pillar
            label="Our vision"
            statement={VISION.statement}
            detail={VISION.detail}
            index={1}
          />
        </ScrollStaggerItem>
      </ScrollStagger>
    </section>
  );
}
