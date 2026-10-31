import Image from "next/image";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import {
  DELIVERABLES,
  WORKSTATION_IMAGE,
} from "@/lib/constant/graphic-designing";

const [design, video, awareness, connection] = DELIVERABLES;

export default function DeliverablesPoster() {
  return (
    <section
      className="border-t py-16 md:px-10 md:py-20"
      aria-label="What you get from us"
    >
      <ScrollStagger>
        <ScrollStaggerItem y={20}>
          <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight text-balance">
            What you get from us
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Design and video, plus the reach they earn.
          </p>
        </ScrollStaggerItem>

        <div className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          <ScrollStaggerItem y={24} className="relative bg-muted sm:col-span-2">
            <div className="relative aspect-[16/9]">
              <Image
                src={WORKSTATION_IMAGE.src}
                alt={WORKSTATION_IMAGE.alt}
                fill
                sizes="(max-width: 1024px) 92vw, 768px"
                className="object-cover"
              />
            </div>
          </ScrollStaggerItem>

          <ScrollStaggerItem y={24} className="bg-foreground">
            <div className="flex h-full flex-col justify-end px-6 py-8 text-background">
              <h3 className="text-xl font-semibold tracking-tight md:text-2xl">
                {video.title}
              </h3>
              <p className="mt-3 leading-relaxed text-background/70">
                {video.description}
              </p>
            </div>
          </ScrollStaggerItem>

          {[{ item: design }, { item: awareness }, { item: connection }].map(
            ({ item }) => (
              <ScrollStaggerItem
                key={item.title}
                y={24}
                className="bg-background"
              >
                <div className="h-full bg-background px-6 py-8 transition-colors duration-300 hover:bg-muted/50 motion-reduce:transition-none">
                  <h3 className="text-lg font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </ScrollStaggerItem>
            ),
          )}
        </div>
      </ScrollStagger>
    </section>
  );
}
