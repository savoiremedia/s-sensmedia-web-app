import Image from "next/image";
import Reveal from "@/components/Reveal";

export default function MeetTeam() {
  return (
    <section id="meet-the-team" className="border-t  py-16 md:px-10 md:py-24">
      <Reveal>
        <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-start md:gap-16">
          <h2 className="text-[clamp(1.875rem,4.5vw,3.25rem)] leading-[1.08] font-semibold tracking-tight">
            <span className="block">Meet the team working</span>
            <span className="block text-muted-foreground">
              behin d our success.
            </span>
          </h2>

          <p className="max-w-md leading-relaxed text-muted-foreground md:mt-2 md:justify-self-end">
            Our team is a group of talents solving real customer problems with
            sincerity. Every member brings their own craft to the table - smart,
            skilled, and genuinely invested in the work we put out.
          </p>
        </div>

        <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-4xl border border-border bg-muted sm:aspect-[16/9] lg:aspect-[21/9]">
          <Image
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1800&q=75"
            alt="The S-Sense Media team collaborating around a desk in the studio"
            fill
            sizes="(max-width: 768px) 100vw, 90vw"
            className="object-cover"
          />
          {/* Subtle scrim so the photo sits calmly against the page */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-t from-foreground/10 to-transparent"
          />
        </div>
      </Reveal>
    </section>
  );
}
