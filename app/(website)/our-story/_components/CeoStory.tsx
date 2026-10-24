import Reveal from "@/components/Reveal";
import { FOUNDER_STORY } from "@/lib/constant/story";

export default function CeoStory() {
  const { initial, name, role, paragraphs } = FOUNDER_STORY;
  const [opening, ...rest] = paragraphs;

  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          {/* Letterhead: the section title sits in its own rail */}
          <div>
            <h2 className="max-w-[16ch] text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
              From the founder
            </h2>
          </div>

          {/* The letter */}
          <div>
            <p className="max-w-[38ch] text-[clamp(1.375rem,2.6vw,1.875rem)] leading-[1.35] font-medium tracking-tight">
              {opening}
            </p>

            <div className="mt-7 max-w-[64ch] space-y-5 leading-relaxed text-muted-foreground">
              {rest.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>

            {/* Signature closes the letter */}
            <footer className="mt-10 flex items-center gap-4 border-t border-border pt-6">
              {/* TODO: swap the monogram for a headshot once one is available. */}
              <div
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-2xl border border-border bg-muted text-base font-semibold"
              >
                {initial}
              </div>
              <div>
                <p className="font-medium">{name}</p>
                <p className="text-sm text-muted-foreground">{role}</p>
              </div>
            </footer>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
