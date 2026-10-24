import Image from "next/image";
import Reveal from "@/components/Reveal";
import {
  DELIVERABLES,
  WORKSTATION_IMAGE,
} from "@/lib/constant/graphic-designing";

const [design, video, awareness, connection] = DELIVERABLES;

export default function DeliverablesPoster() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          What you get from us
        </h2>
        <p className="mt-4  leading-relaxed text-muted-foreground">
          Design and video, plus the reach they earn.
        </p>

        <div className="mt-10 grid  gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          <div className="relative aspect-[16/9] bg-muted sm:col-span-2">
            <Image
              src={WORKSTATION_IMAGE.src}
              alt={WORKSTATION_IMAGE.alt}
              fill
              sizes="(max-width: 1024px) 92vw, 768px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-end bg-foreground px-6 py-8 text-background">
            <h3 className="text-xl font-semibold tracking-tight md:text-2xl">
              {video.title}
            </h3>
            <p className="mt-3 leading-relaxed text-background/70">
              {video.description}
            </p>
          </div>

          <div className="bg-background px-6 py-8">
            <h3 className="text-lg font-semibold tracking-tight">
              {design.title}
            </h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              {design.description}
            </p>
          </div>

          <div className="bg-background px-6 py-8">
            <h3 className="text-lg font-semibold tracking-tight">
              {awareness.title}
            </h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              {awareness.description}
            </p>
          </div>

          <div className="bg-background px-6 py-8">
            <h3 className="text-lg font-semibold tracking-tight">
              {connection.title}
            </h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              {connection.description}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
