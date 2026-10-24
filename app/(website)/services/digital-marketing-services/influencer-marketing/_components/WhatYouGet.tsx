import Link from "next/link";
import Reveal from "@/components/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { DELIVERABLES } from "@/lib/constant/influencer-marketing";

export default function WhatYouGet() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          What you get from S-Sense Media
        </h2>

        <div className="mt-10 grid  gap-x-14 gap-y-10 md:grid-cols-2">
          {DELIVERABLES.map(({ title, description }, index) => (
            <div
              key={title}
              className={`border-t border-border pt-5 ${
                index % 2 === 1 ? "md:mt-12" : ""
              }`}
            >
              <span
                aria-hidden="true"
                className="mb-4 block size-2.5 rounded-sm bg-primary"
              />
              <h3 className="text-lg font-semibold tracking-tight md:text-xl">
                {title}
              </h3>
              <p className="mt-2 max-w-[52ch] leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-2xl bg-linear-to-br from-primary/5 to-primary/10 p-8 md:p-12">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-2xl font-bold tracking-tight md:text-3xl">
              Want this run for your brand?
            </p>
            <p className="mt-3 text-base text-muted-foreground md:text-lg">
              Transform your influencer marketing strategy with data-driven
              campaigns
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact-us"
                className={buttonVariants({
                  size: "lg",
                  className: "w-full sm:w-auto",
                })}
              >
                Get a free trial
              </Link>
              <Link
                href="/portfolio/case-studies"
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className: "w-full sm:w-auto",
                })}
              >
                See our case studies
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
