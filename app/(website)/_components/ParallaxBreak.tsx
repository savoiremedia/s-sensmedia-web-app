import ParallaxImage from "@/components/ParallaxImage";
import ScrollReveal from "@/components/ScrollReveal";
import { HOME_MEDIA } from "@/lib/media";


export default function ParallaxBreak({
  image = HOME_MEDIA.showreel,
  eyebrow = "S-Sense Media",
  statement = "One team for the whole journey - brand, campaigns, website.",
}: {
  image?: { src: string; alt: string };
  eyebrow?: string;
  statement?: string;
}) {
  return (
    <section className="relative overflow-hidden border-t">
      <div className="relative h-[66vh] min-h-96 md:h-[82vh]">
        <ParallaxImage
          src={image.src}
          alt={image.alt}
          className="absolute inset-0"
          amount={16}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-foreground/60"
        />
        <ScrollReveal className="absolute inset-0 flex flex-col justify-end px-4 pb-10 md:px-10 md:pb-14">
          <p className="text-xs font-semibold tracking-[0.22em] text-background/70 uppercase md:text-sm">
            {eyebrow}
          </p>
          <p className="mt-4 max-w-4xl text-[clamp(1.5rem,4.2vw,3rem)] leading-[1.08] font-black tracking-tight text-background text-balance uppercase">
            {statement}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
