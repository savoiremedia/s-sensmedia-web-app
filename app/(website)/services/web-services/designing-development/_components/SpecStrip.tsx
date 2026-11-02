import { Sparkle } from "@/app/(website)/_components/Doodles";

const SPEC_LINE = ["Responsive", "Fast", "Editable", "Accessible"] as const;

export default function SpecStrip() {
  return (
    <section
      aria-label="Design, build, ship"
      className="relative overflow-hidden border-t md:px-10"
    >
      <div className="flex flex-col gap-3.5 py-4 md:flex-row md:items-center md:justify-between md:gap-6">
        <p className="flex items-center gap-2 font-mono text-[0.65rem] font-extrabold tracking-[0.22em] text-primary uppercase">
          <Sparkle
            aria-hidden="true"
            className="size-3 shrink-0 text-[#FF8A5C]"
          />
          Design &rarr; Build &rarr; Ship
        </p>
        <ul className="flex flex-wrap items-center gap-2">
          {SPEC_LINE.map((item) => (
            <li
              key={item}
              className="rounded-full border border-dashed border-foreground/30 px-3 py-1 font-mono text-[0.62rem] font-semibold tracking-[0.16em] text-foreground/70 uppercase"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
