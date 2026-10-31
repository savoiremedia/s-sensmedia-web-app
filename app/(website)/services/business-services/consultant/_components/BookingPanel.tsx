import CircleTextBadge from "@/app/(website)/_components/CircleTextBadge";
import ParallaxImage from "@/components/ParallaxImage";
import Reveal from "@/components/Reveal";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { buttonVariants } from "@/components/ui/button";
import {
  BOOKING_IMAGE,
  CONSULTATION_CALENDLY_URL,
  CONSULTATION_NOTE,
} from "@/lib/constant/consultant";

export default function BookingPanel() {
  return (
    <section
      className="border-t py-16 md:px-10 md:py-20"
      aria-label="Book a consultation"
    >
      <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <ScrollStagger>
          <ScrollStaggerItem y={24}>
            <h2 className="text-[clamp(1.875rem,4.5vw,3.25rem)] leading-[1.08] font-semibold tracking-tight text-balance">
              Start with a 30-minute conversation.
            </h2>
          </ScrollStaggerItem>

          <ScrollStaggerItem y={24}>
            <p className="mt-5 max-w-[46ch] border-l border-border pl-5 leading-relaxed text-muted-foreground">
              {CONSULTATION_NOTE}
            </p>
          </ScrollStaggerItem>

          <ScrollStaggerItem y={24}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={CONSULTATION_CALENDLY_URL}
                target="_blank"
                rel="noreferrer"
                className={buttonVariants({ variant: "default", size: "lg" })}
              >
                Book a 30-minute call
              </a>
              <span className="text-sm text-muted-foreground">
                Opens Calendly in a new tab.
              </span>
            </div>
          </ScrollStaggerItem>
        </ScrollStagger>

        {/* The photo runs off the right edge of the page - the panel's one bold move */}
        <Reveal y={36} className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-4xl border border-border bg-muted lg:aspect-[3/2] lg:-mr-15 lg:rounded-r-none">
            <ParallaxImage
              src={BOOKING_IMAGE.src}
              alt={BOOKING_IMAGE.alt}
              className="size-full"
              sizes="(max-width: 1024px) 92vw, 52vw"
              amount={10}
            />
            {/* Subtle scrim so the photo sits calmly against the page */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-foreground/10 to-transparent"
            />
          </div>

          {/* Distinct moment: a slow ring carrying the free 30-minute promise */}
          <CircleTextBadge
            id="circle-30-minute"
            words="30-Minute Conversation • First Call Free • "
            textClass="fill-primary"
            size="size-32 md:size-40"
            className="-top-8 -left-6 z-10 hidden md:block"
            duration={22}
          />
        </Reveal>
      </div>
    </section>
  );
}
