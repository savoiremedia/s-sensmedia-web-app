import Link from "next/link";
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
    <section className="pt-16 pb-14 md:px-10 md:pt-24 md:pb-16">
      <div className="max-w-5xl">
        <h1 className="text-[clamp(2.25rem,6vw,4.5rem)] leading-[1.04] font-semibold tracking-tight">
          {title}
        </h1>

        <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-muted-foreground">
          {description}
        </p>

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
      </div>
    </section>
  );
}
