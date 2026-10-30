import Reveal from "@/components/Reveal";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import ParallaxImage from "@/components/ParallaxImage";
import { FOUNDER_STORY } from "@/lib/constant/story";
import { STORY_MEDIA } from "@/lib/media";
import { DoodleLayer, Sparkle } from "../../_components/Doodles";
import TypingText from "@/components/TypingText";

export default function CeoStory() {
  const { initial, name, role, paragraphs } = FOUNDER_STORY;
  const [opening, ...rest] = paragraphs;

  return (
    <section
      className="relative overflow-hidden py-16 md:py-24"
      aria-label="From the founder"
    >
      <DoodleLayer>
        <ScrollShape
          rotate={36}
          drift={0.06}
          className="absolute top-14 right-[6%] hidden size-5 text-[#FFD84D]/70 md:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
        <ScrollShape
          rotate={-28}
          drift={-0.06}
          className="absolute bottom-16 left-[4%] hidden size-4 text-[#FF8A5C]/50 lg:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
      </DoodleLayer>

      <div className="relative grid items-center gap-12 px-6 md:px-10 lg:mx-auto lg:max-w-7xl lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-20">
        <Reveal y={30} className="relative mx-auto w-full max-w-md">
          <div className="relative">
            <ParallaxImage
              src={STORY_MEDIA.founder.src}
              alt={STORY_MEDIA.founder.alt}
              amount={10}
              sizes="(min-width: 1024px) 30rem, 90vw"
              className="aspect-2/2 rounded-3xl border-4 border-white shadow-xl"
            />
            <span className="absolute -bottom-6 -left-3 inline-flex -rotate-6 flex-col gap-0.5 bg-[#FF8A5C] px-5 py-3 shadow-lg md:-left-8">
              <span className="text-[0.65rem] font-bold tracking-[0.18em] text-white uppercase">
                {role}
              </span>
              <span className="text-xl leading-tight font-black tracking-tight text-[#132B3F] uppercase">
                {name}
              </span>
            </span>
          </div>
        </Reveal>

        <ScrollStagger>
          <ScrollStaggerItem>
            <p className="text-xs font-semibold tracking-[0.22em] text-primary uppercase">
              From the founder
            </p>
            <blockquote className="mt-4 flex items-start gap-3 text-[clamp(1.3rem,2.6vw,1.6rem)] leading-tight font-black tracking-tight text-[#FF8A5C] uppercase">
               
              <TypingText  delay={0.012}>
                {opening}
              </TypingText>
               
            </blockquote>
          </ScrollStaggerItem>

          {rest.map((paragraph) => (
            <ScrollStaggerItem key={paragraph.slice(0, 40)}>
              <p className="mt-5 max-w-[62ch] leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            </ScrollStaggerItem>
          ))}

          <ScrollStaggerItem>
            <footer className="mt-8 flex items-center gap-4 border-t border-border pt-6">
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-[#FFD84D] text-base font-bold text-[#132B3F]"
              >
                {initial}
              </span>
              <span>
                <span className="block font-medium">{name}</span>
                <span className="block text-sm text-muted-foreground">
                  {role}
                </span>
              </span>
            </footer>
          </ScrollStaggerItem>
        </ScrollStagger>
      </div>
    </section>
  );
}
