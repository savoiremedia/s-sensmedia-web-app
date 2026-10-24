import Link from "next/link";
import HeroBackdrop from "@/components/HeroBackdrop";
import Reveal from "@/components/Reveal";
import { buttonVariants } from "@/components/ui/button";

type ServiceHeroAction = {
  label: string;
  href: string;
};

type ServiceHeroProps = {
  title: string;
  description: string;
  primary: ServiceHeroAction;
  secondary: ServiceHeroAction;
};

export default function ServiceHero({
  title,
  description,
  primary,
  secondary,
}: ServiceHeroProps) {
  return (
    <section className="relative isolate overflow-hidden pb-14 md:px-10 md:pb-16">
      <HeroBackdrop accent />
      <div className="relative max-w-5xl">
        <Reveal y={20}>
          <h1 className="text-[clamp(2.25rem,6vw,4.5rem)] leading-[1.04] font-semibold tracking-tight">
            {title}
          </h1>
        </Reveal>

        <Reveal
          delay={0.08}
          className="mt-6 max-w-[58ch] text-lg leading-relaxed text-muted-foreground"
        >
          <p>{description}</p>
        </Reveal>

        <Reveal delay={0.16}>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={primary.href}
              className={buttonVariants({ variant: "default", size: "lg" })}
            >
              {primary.label}
            </Link>
            <Link
              href={secondary.href}
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              {secondary.label}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
