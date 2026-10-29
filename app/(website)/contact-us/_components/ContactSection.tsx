import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import Reveal from "@/components/Reveal";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { SOCIALS } from "@/lib/constant";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_TEL,
  OFFICE_HOURS,
  RESPONSE_TIME,
  STUDIO_ADDRESS,
  STUDIO_MAPS_HREF,
} from "@/lib/constant/contact";
import { cn } from "@/lib/utils";
import { DoodleLayer, PlusGrid, Sparkle } from "../../_components/Doodles";
import ContactForm from "./ContactForm";

const DETAIL_STYLE = [
  "bg-primary text-primary-foreground",
  "bg-[#FFD84D] text-[#132B3F]",
  "bg-[#FF8A5C] text-white",
  "bg-foreground text-background",
] as const;

type Detail = {
  label: string;
  icon: ComponentType<{ className?: string }>;
  children: ReactNode;
  inline?: boolean;
};

const linkClassName =
  "rounded-sm outline-none underline-offset-4 transition-colors hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50";

function CircleTextBadge({
  id,
  words,
  textClass,
  size,
  className,
  duration = 18,
  reverse = false,
  children,
}: {
  id: string;
  words: string;
  textClass: string;
  size: string;
  className: string;
  duration?: number;
  reverse?: boolean;
  children?: ReactNode;
}) {
  const loops = `${words} ${words} ${words} ${words}`;

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute", size, className)}
    >
      <svg
        viewBox="0 0 120 120"
        className="size-full animate-spin motion-reduce:paused"
        style={{
          animationDuration: `${duration}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        <defs>
          <path
            id={id}
            fill="none"
            d="M 60 60 m -34 0 a 34 34 0 1 1 68 0 a 34 34 0 1 1 -68 0"
          />
        </defs>
        <text
          className={cn("uppercase ", textClass)}
          fontSize="11"
          fontWeight="800"
          letterSpacing="1.8"
        >
          <textPath href={`#${id}`}>{loops}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <Sparkle className="doodle-drift size-6 text-[#FF8A5C]" />
      </div>
    </div>
  );
}

export default function ContactSection() {
  const details: Detail[] = [
    {
      label: "Phone",
      icon: Phone,
      children: (
        <Link href={CONTACT_TEL} className={linkClassName}>
          {CONTACT_PHONE}
        </Link>
      ),
    },
    {
      label: "Email",
      icon: Mail,
      children: (
        <Link href={`mailto:${CONTACT_EMAIL}`} className={linkClassName}>
          {CONTACT_EMAIL}
        </Link>
      ),
    },
    {
      label: "Office Hours",
      icon: Clock,
      children: OFFICE_HOURS,
    },
    {
      label: "Visit Us",
      icon: MapPin,
      children: (
        <Link
          href={STUDIO_MAPS_HREF}
          target="_blank"
          rel="noreferrer"
          className={linkClassName}
        >
          {STUDIO_ADDRESS}
        </Link>
      ),
    },
  ];

  return (
    <section className="relative overflow-hidden rounded-2xl md:bg-[#FFF4DE] pb-16 md:px-10 md:pb-20">
      <CircleTextBadge
        id="circle-lets-talk"
        words="Let's talk • "
        textClass="fill-[#132B3F]"
        size="size-40"
        className="-top-14  -left-20 hidden md:block "
        duration={16}
      />
      <CircleTextBadge
        id="circle-replies"
        words={`Replies ${RESPONSE_TIME} • `}
        textClass="fill-primary"
        size="size-40"
        className="-top-14 -right-20 hidden md:block"
        duration={20}
        reverse
      />



      <DoodleLayer>
        <PlusGrid className="absolute bottom-10 right-[8%] hidden size-14 text-[#132B3F]/10 lg:block" />
        <ScrollShape
          rotate={38}
          drift={0.06}
          className="absolute top-1/2 left-[3%] hidden size-5 text-[#FF8A5C]/60 md:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
        <Sparkle
          aria-hidden="true"
          className="doodle-drift absolute bottom-12 left-[46%] hidden size-3 text-[#132B3F]/25 lg:block"
          style={{ animationDelay: "3s" }}
        />
      </DoodleLayer>

      <div className="relative mx-auto flex max-w-7xl flex-wrap items-start gap-x-6 gap-y-4 pt-10 md:hidden">
        <p className="inline-flex -rotate-2 items-center rounded-full border-4 border-dashed border-[#FFD84D] px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.18em] text-primary uppercase">
          Let&rsquo;s talk
        </p>
        <p className="inline-flex rotate-1 rounded-full border-b-4 border-r-2 border-primary px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.16em] text-primary uppercase">
          {`Replies ${RESPONSE_TIME}`}
        </p>
      </div>

      <div className="relative mx-auto grid max-w-7xl items-start gap-10 pt-8 md:pt-12 lg:grid-cols-12 lg:gap-x-14">
        <ScrollStagger className="lg:col-span-5">
          <ScrollStaggerItem>
            <h1
              aria-label="Time to make contact?"
              className="max-w-xl text-[clamp(2.25rem,5.5vw,4.25rem)] leading-[1.05] font-black tracking-tight text-[#132B3F]"
            >
              <span aria-hidden="true">Time t</span>
              <Sparkle
                aria-hidden="true"
                className=" inline-block size-[1em] animate-spin -mx-1 -mt-2 -rotate-12 text-[#FF8A5C]"
              />
              <span aria-hidden="true"> make contact?</span>
            </h1>
            <p className="mt-6 max-w-[58ch] leading-relaxed text-[#132B3F]/75">
              Questions, briefs, half-formed ideas - send them over. Use the
              form or reach us directly.
            </p>
          </ScrollStaggerItem>

          <ScrollStaggerItem>
            <dl className="mt-10 flex flex-col gap-4">
              {details.map(({ label, icon: Icon, children }, index) => (
                <div key={label} className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex size-11 shrink-0 items-center justify-center rounded-2xl shadow-sm",
                      DETAIL_STYLE[index % DETAIL_STYLE.length],
                    )}
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <dt className="text-[0.65rem] font-bold tracking-[0.18em] text-[#132B3F]/60 uppercase">
                      {label}
                    </dt>
                    <dd className="mt-1 text-sm text-[#132B3F]">{children}</dd>
                  </span>
                </div>
              ))}

              <div className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-white text-[#132B3F] shadow-sm"
                >
                  <span className="text-xs leading-none font-black tracking-tight">
                    @
                  </span>
                </span>
                <span>
                  <dt className="text-[0.65rem] font-bold tracking-[0.18em] text-[#132B3F]/60 uppercase">
                    Connect With Us
                  </dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {SOCIALS.slice(0, 3).map(({ name, href, icon: Icon }) => (
                      <Link
                        key={name}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="flex size-9 items-center justify-center rounded-full border border-[#132B3F]/20 text-[#132B3F]/70 transition-all hover:-translate-y-0.5 hover:border-[#132B3F]/40 hover:text-[#132B3F] focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
                      >
                        <span className="sr-only">{name}</span>
                        <Icon aria-hidden="true" className="size-4" />
                      </Link>
                    ))}
                  </dd>
                </span>
              </div>
            </dl>
          </ScrollStaggerItem>
        </ScrollStagger>

        {/* The form as a dealt sticker card - straightens while in use */}
        <Reveal y={30} className="lg:col-span-7">
          <div className="motion-safe:rotate-0 md:-rotate-1 transition-transform duration-300 ease-out focus-within:rotate-0">
            <ContactForm />
          </div>
        </Reveal>
      </div>

      <CircleTextBadge
        id="circle-lets-talk"
        words="Let's talk • "
        textClass="fill-[#132B3F]"
        size="size-40"
        className="-bottom-14  -right-20 hidden md:block "
        duration={16}
      />
      <CircleTextBadge
        id="circle-replies"
        words={`Replies ${RESPONSE_TIME} • `}
        textClass="fill-primary"
        size="size-40"
        className="-bottom-14 -left-20 hidden md:block"
        duration={20}
        reverse
      />
    </section>
  );
}
