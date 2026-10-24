"use client";

import Autoplay from "embla-carousel-autoplay";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { BRAND_NAMES, TESTIMONIALS } from "@/lib/constant/story";
import { cn } from "@/lib/utils";
import { DoodleLayer, PlusGrid, Sparkle } from "./Doodles";

const QUOTE_MS = 4000;

export default function ClientVoice() {
  const [api, setApi] = useState<CarouselApi>();
  const [index, setIndex] = useState(0);
  const count = TESTIMONIALS.length;

  const autoplay = useRef(
    Autoplay({
      delay: QUOTE_MS,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
      stopOnFocusIn: true,
      playOnInit:
        typeof window === "undefined" ||
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    }),
  ).current;

  // Keep active index in sync on scroll and on re-init
  useEffect(() => {
    if (!api) return;
    const onSelect = () => setIndex(api.selectedScrollSnap());
    api.on("select", onSelect);
    api.on("reInit", onSelect);
    onSelect();
    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  const names = BRAND_NAMES.map((name) => (
    <li
      key={name}
      className="font-medium tracking-tight text-muted-foreground/60"
    >
      {name}
    </li>
  ));

  return (
    <section
      className="relative border-t py-16 md:px-10 md:py-20"
      aria-label="Client testimonials"
    >
      <DoodleLayer>
        <Sparkle className="doodle-drift absolute top-6 right-4 hidden size-5 text-primary/40 md:block" />
        <Sparkle
          className="doodle-drift absolute bottom-28 left-6 hidden size-4 text-foreground/20 lg:block"
          style={{ animationDelay: "2.2s" }}
        />
        <PlusGrid className="absolute bottom-4 right-0 hidden size-14 text-primary/15 lg:block" />
      </DoodleLayer>
      <Carousel
        setApi={setApi}
        plugins={[autoplay]}
        opts={{
          align: "center",
          loop: true,
        }}
        className="w-full"
      >
        <Reveal y={20}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Testimonials
              </p>
              <h2 className="mt-1 text-[clamp(1.75rem,3.5vw,2.75rem)] leading-tight font-semibold tracking-tight">
                In their words.
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <p
                aria-hidden="true"
                className="mr-1 text-sm tabular-nums text-muted-foreground"
              >
                <span className="font-semibold text-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>{" "}
                / {String(count).padStart(2, "0")}
              </p>

              <div className="flex items-center gap-1.5">
                <Button
                  variant="outline"
                  size="icon"
                  className="size-9 rounded-full hover:bg-accent cursor-pointer"
                  onClick={() => api?.scrollPrev()}
                  aria-label="Previous testimonial"
                >
                  <ChevronLeftIcon className="size-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="size-9 rounded-full hover:bg-accent cursor-pointer"
                  onClick={() => api?.scrollNext()}
                  aria-label="Next testimonial"
                >
                  <ChevronRightIcon className="size-4" />
                </Button>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 md:mt-14">
            <CarouselContent>
              {TESTIMONIALS.map(({ quote, name, role }) => {
                const initials = name
                  .split(" ")
                  .map((part) => part[0])
                  .join("");

                return (
                  <CarouselItem key={name} className="basis-full">
                    <div className="mx-auto flex max-w-3xl flex-col items-center text-center px-4 py-2">
                      <blockquote className="min-h-28 md:min-h-32 flex items-center justify-center text-[clamp(1.35rem,2.8vw,2.15rem)] leading-snug font-normal tracking-tight text-foreground">
                        &ldquo;{quote}&rdquo;
                      </blockquote>

                      <figcaption className="mt-8 flex flex-col items-center gap-3">
                        <div
                          aria-hidden="true"
                          className="flex size-10 shrink-0 items-center justify-center rounded-2xl border border-border bg-muted font-semibold text-sm tracking-tight text-foreground"
                        >
                          {initials}
                        </div>
                        <div>
                          <cite className="not-italic block font-semibold text-base text-foreground">
                            {name}
                          </cite>
                          <span className="block text-sm text-muted-foreground mt-0.5">
                            {role}
                          </span>
                        </div>
                      </figcaption>
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-8 flex items-center justify-center gap-2">
            {TESTIMONIALS.map((item, i) => (
              <button
                key={item.name}
                type="button"
                onClick={() => api?.scrollTo(i)}
                aria-label={`Go to testimonial ${i + 1} (${item.name})`}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  index === i
                    ? "w-8 bg-foreground"
                    : "w-2 bg-muted-foreground/25 hover:bg-muted-foreground/50",
                )}
              />
            ))}
          </div>
        </Reveal>
      </Carousel>

      <Reveal>
        <div className="group mt-14 overflow-hidden text-base md:text-lg mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex w-max animate-[brand-marquee_40s_linear_infinite] group-hover:paused motion-reduce:animate-none">
            <ul className="flex shrink-0 items-center gap-10 pr-10 md:gap-14 md:pr-14">
              {names}
            </ul>
            <ul
              aria-hidden="true"
              className="flex shrink-0 items-center gap-10 pr-10 md:gap-14 md:pr-14"
            >
              {names}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
