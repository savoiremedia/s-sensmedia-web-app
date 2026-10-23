import { STORY_STATS } from "@/lib/constant/story";

export default function StatsBand() {
  return (
    <section className="border-t py-12 md:px-10 md:py-14">
      <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
        {STORY_STATS.map((stat) => (
          <div key={stat.label} className="border-t border-border pt-5">
            <p className="text-[clamp(1.75rem,3vw,2.5rem)] leading-none font-semibold tabular-nums tracking-tight">
              {stat.value}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
