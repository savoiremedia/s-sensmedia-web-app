import Reveal from "@/components/Reveal";
import { MISSION, VISION } from "@/lib/constant/story";

function Pillar({
  label,
  statement,
  detail,
}: {
  label: string;
  statement: string;
  detail: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
      <h2 className="mt-4 text-balance text-[clamp(1.75rem,3.5vw,2.75rem)] leading-[1.15] font-medium tracking-tight">
        {statement}
      </h2>
      <p className="mx-auto mt-5 max-w-[52ch] leading-relaxed text-muted-foreground">
        {detail}
      </p>
    </div>
  );
}

export default function MissionVision() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <Pillar
          label="Our mission"
          statement={MISSION.statement}
          detail={MISSION.detail}
        />

        <div
          aria-hidden="true"
          className="mx-auto mt-14 flex items-center justify-center gap-2"
        >
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="size-1.5 rounded-full bg-foreground" />
          ))}
          <span className="h-px w-14 bg-foreground/40" />
        </div>

        <div className="mt-14">
          <Pillar
            label="Our vision"
            statement={VISION.statement}
            detail={VISION.detail}
          />
        </div>
      </Reveal>
    </section>
  );
}
