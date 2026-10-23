"use client";

import Autoplay from "embla-carousel-autoplay";
import {
  ArrowUpRight,
  ChevronLeftIcon,
  ChevronRightIcon,
  Send,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import HeroBackdrop from "@/components/HeroBackdrop";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import {
  getProject,
  getServiceBySlug,
  type Project,
} from "@/lib/constant/portfolio";
import { cn } from "@/lib/utils";

const HERO_SLIDES = [
  "aurelia-jewels-search",
  "nest-and-nook-social",
  "saffron-and-sage-video",
  "urban-tadka-influencers",
  "lumen-interiors-brand",
]
  .map(getProject)
  .filter((project): project is Project => Boolean(project));

const SLIDE_MS = 5500;

export default function HomeHero() {
  const [api, setApi] = useState<CarouselApi>();
  const [index, setIndex] = useState(0);
  const count = HERO_SLIDES.length;

  const autoplay = useRef(
    Autoplay({
      delay: SLIDE_MS,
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

  const slide = HERO_SLIDES[index];
  const service = slide ? getServiceBySlug(slide.service) : undefined;

  if (!slide) return null;

  return (
    <div className="pb-4 ">
      <Carousel
        setApi={setApi}
        plugins={[autoplay]}
        opts={{ align: "center", loop: true }}
        aria-label="Featured client work"
        className="overflow-hidden rounded-4xl bg-foreground"
      >
        <div
          className="absolute inset-0 **:data-[slot=carousel-content]:h-full"
          aria-hidden="true"
        >
          <CarouselContent className="ml-0 h-full">
            {HERO_SLIDES.map((item, i) => (
              <CarouselItem key={item.slug} className="relative h-full pl-0">
                <Image
                  src={item.cover.src}
                  alt={item.cover.alt || item.client}
                  fill
                  sizes="100vw"
                  priority={i === 0}
                  className="object-cover"
                />
              </CarouselItem>
            ))}
          </CarouselContent>
        </div>

        <div
          className="absolute inset-0 bg-linear-to-r from-foreground via-foreground/85 to-foreground/35"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-foreground/30 md:bg-transparent"
          aria-hidden="true"
        />
        {/* Dots ride above the photo/gradient layers - the content block below
            is positioned, so it still paints over them. */}
        <HeroBackdrop tone="primary" stack="flow" />

        <div className="relative flex min-h-[38rem] flex-col justify-end px-6 pt-16 pb-6 sm:px-8 md:min-h-[44rem] md:px-14 md:pt-20 md:pb-8 lg:min-h-[46rem]">
          <h1 className="max-w-lg text-[clamp(2.25rem,5.5vw,4.5rem)] leading-[1.06] font-semibold tracking-tight text-balance text-background">
            One studio for the brand - and everything it does next.
          </h1>

          <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-background/80">
            S-Sense Media is a creative and marketing studio in Mumbai. We build
            the brand, run the campaigns behind it, and design the website it
            lives in - one team for the whole journey.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/contact-us"
              className={buttonVariants({
                variant: "default",
                size: "lg",
                className: "gap-3",
              })}
            >
              Send us a message <Send className="size-4" />
            </Link>
            <Link
              href="/portfolio/case-studies"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className:
                  "gap-3 border-background/20 bg-background/5 text-background hover:bg-background/10 hover:text-background",
              })}
            >
              See our case studies <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-t border-background/15 pt-5">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 min-w-0">
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((item, i) => (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => api?.scrollTo(i)}
                    aria-label={`Go to slide ${i + 1}: ${item.client}`}
                    aria-current={i === index || undefined}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background/60 motion-reduce:transition-none",
                      i === index
                        ? "w-8 bg-background"
                        : "w-2 bg-background/25 hover:bg-background/50",
                    )}
                  />
                ))}
              </div>

              <p className="text-sm tabular-nums text-background/60">
                <span className="font-semibold text-background">
                  {String(index + 1).padStart(2, "0")}
                </span>{" "}
                / {String(count).padStart(2, "0")}
              </p>

              <Link
                href={`/portfolio/case-studies/${slide.slug}`}
                className="group/case inline-flex items-center gap-2 text-sm text-background/85 hover:text-background transition-colors min-w-0"
                title={`View case study: ${slide.client}`}
              >
                <span className="truncate font-medium underline-offset-4 group-hover/case:underline">
                  {slide.client}
                  {service ? ` - ${service.name}` : ""}
                </span>
                <ArrowUpRight className="size-3.5 opacity-60 group-hover/case:opacity-100 transition-opacity shrink-0" />
                {slide.stats?.[0] && (
                  <span className="hidden md:inline-flex items-center rounded-full bg-background/10 border border-background/15 px-2.5 py-0.5 text-xs font-normal text-background/90">
                    {slide.stats[0].value} {slide.stats[0].label}
                  </span>
                )}
              </Link>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <Button
                variant="outline"
                size="icon"
                className="size-9 rounded-full border-background/20 bg-background/5 text-background/80 hover:bg-background/10 hover:text-background cursor-pointer focus-visible:ring-background/50"
                onClick={() => api?.scrollPrev()}
                aria-label="Previous slide"
              >
                <ChevronLeftIcon className="size-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="size-9 rounded-full border-background/20 bg-background/5 text-background/80 hover:bg-background/10 hover:text-background cursor-pointer focus-visible:ring-background/50"
                onClick={() => api?.scrollNext()}
                aria-label="Next slide"
              >
                <ChevronRightIcon className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      </Carousel>
    </div>
  );
}
