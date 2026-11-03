import {
  ScrollStagger,
  ScrollStaggerItem,
} from "@/components/ScrollReveal";
import { STORY_STATS } from "@/lib/constant/story";
import CountUp from "./CountUp";
import { DoodleLayer, Sparkle } from "./Doodles";

export default function StatsBand() {
  return (
    <section className="relative border-t py-12 md:px-10 md:py-14">
      <DoodleLayer>
        <Sparkle className="hero-sticker absolute top-4 right-2 size-4 text-primary/50 md:size-6" />
      </DoodleLayer>
      <ScrollStagger>
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
          {STORY_STATS.map((stat, index) => (
            <ScrollStaggerItem
              key={stat.label}
              y={50}
              className="border-t border-border pt-5"
            >
              <CountUp
                value={stat.value}
                delay={index * 0.5}
                duration={5}
                className="block text-[clamp(1.75rem,3vw,2.5rem)] leading-none font-semibold tracking-tight"
              />
              <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
            </ScrollStaggerItem>
          ))}
        </div>
      </ScrollStagger>
    </section>
  );
}
