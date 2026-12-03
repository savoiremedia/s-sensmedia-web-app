import Link from "next/link";
import ScrollShape from "@/components/ScrollShape";
import Reveal from "@/components/Reveal";
import RollingText from "@/components/RollingText";
import { Sparkle } from "@/app/(website)/_components/Doodles";
import { buttonVariants } from "@/components/ui/button";

function isExternalUrl(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

type CtaBandAction = {
  label: string;
  href: string;
};

type CtaBandProps = {
  heading: string;
  description?: string;
  primary: CtaBandAction;
  secondary?: CtaBandAction;
  // decor?: boolean;
};

export default function CtaBand({
  heading,
  description,
  primary,
  secondary,
  // decor = false,
}: CtaBandProps) {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <div className="relative overflow-hidden rounded-4xl bg-foreground px-6 py-14 text-center md:px-10">
        <div
            aria-hidden="true"
            className="hero-dots hero-dots--primary absolute inset-0"
          />
        {/* {decor ? ( */}
          <>
            <ScrollShape
              rotate={70}
              drift={0.18}
              className="absolute top-8 left-8 size-16 text-primary/50 md:size-24"
            >
              <Sparkle className="size-full" />
            </ScrollShape>
            <ScrollShape
              rotate={-56}
              drift={-0.14}
              className="absolute right-10 bottom-10 size-10 text-background/30 md:size-16"
            >
              <Sparkle className="size-full" />
            </ScrollShape>
          </>
        {/* ) : null} */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 size-72 -translate-x-1/2 rounded-full bg-primary/30 blur-3xl"
        />

        <Reveal delay={0.08}>
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight text-background">
              {heading}
            </h2>
            {description ? (
              <p className="mx-auto mt-3 max-w-xl leading-relaxed text-background/70">
                {description}
              </p>
            ) : null}

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href={primary.href}
                target={isExternalUrl(primary.href) ? "_blank" : undefined}
                rel={isExternalUrl(primary.href) ? "noopener noreferrer" : undefined}
                className={buttonVariants({ variant: "default", size: "lg" })}
              >
                <RollingText>{primary.label}</RollingText>
              </Link>
              {secondary ? (
                <Link
                  href={secondary.href}
                  target={isExternalUrl(secondary.href) ? "_blank" : undefined}
                  rel={isExternalUrl(secondary.href) ? "noopener noreferrer" : undefined}
                  className={buttonVariants({
                    variant: "outline",
                    size: "lg",
                    className:
                      "border-background/20 bg-background/5 text-background hover:bg-background/10 hover:text-background",
                  })}
                >
                  {secondary.label}
                </Link>
              ) : null}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
