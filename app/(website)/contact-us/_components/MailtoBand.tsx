import { Phone } from "lucide-react";
import Link from "next/link";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { SOCIALS } from "@/lib/constant";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_TEL,
} from "@/lib/constant/contact";
import { cn } from "@/lib/utils";
import { Sparkle, Squiggle } from "../../_components/Doodles";

const SOCIAL_CARDS = [
  { card: "bg-primary", ink: "text-primary-foreground border-[#FFF4DE]/70" },
  { card: "bg-[#132B3F]", ink: "text-[#FFF4DE] border-[#FFF4DE]/60" },
  { card: "bg-[#FF8A5C]", ink: "text-white border-[#FFF4DE]/80" },
];

export default function MailtoBand() {
  return (
    <section
      className="relative overflow-hidden bg-[#FFD84D] py-20 md:py-24"
      aria-label="Write to us"
    >
      <div
        aria-hidden="true"
        className="hero-dots hero-dots--fade absolute inset-0"
      />

      <ScrollShape
        rotate={-40}
        drift={0.06}
        className="absolute top-14 left-[7%] hidden size-5 text-[#FF8A5C]/80 md:block"
      >
        <Sparkle className="doodle-drift size-full" />
      </ScrollShape>
      <ScrollShape
        rotate={32}
        drift={-0.06}
        className="absolute right-[8%] bottom-20 hidden size-4 text-[#132B3F]/40 lg:block"
      >
        <Sparkle className="doodle-drift size-full" />
      </ScrollShape>

      <ScrollStagger className="relative px-6 md:px-10">
        <ScrollStaggerItem>
          <p className="text-center  font-bold tracking-[0.22em] text-[#132B3F]/60 uppercase">
            Faster than a form
          </p>
          <span className="mt-6 block text-center text-[clamp(1.9rem,6.5vw,5.75rem)] leading-tight font-black tracking-tight break-words text-[#132B3F] transition-colors hover:text-[#FF8A5C] focus-visible:ring-[3px] focus-visible:ring-ring/60 focus-visible:outline-none">
            <span
              className="relative mt-3 flex justify-center"
              aria-hidden="true"
            >
              <Squiggle className="w-52 text-[#FF8A5C] md:w-80" />
            </span>
            <span className="block">{CONTACT_EMAIL}</span>
            <span
              className="relative mt-4 flex justify-center"
              aria-hidden="true"
            >
              <Squiggle className="w-36 text-[#FF8A5C] md:w-56" />
            </span>
          </span>
        </ScrollStaggerItem>

        <ScrollStaggerItem className="mt-8 flex justify-center">
          <Link
            href={CONTACT_TEL}
            className="relative group  z-10 inline-flex overflow-hidden hover:text-white items-center gap-2 rounded-full border border-[#132B3F] px-6 py-3 text-sm font-semibold tracking-wide text-[#132B3F]/90 uppercase transition-colors   focus-visible:ring-[3px] focus-visible:ring-ring/60 focus-visible:outline-none"
          >
            <Phone aria-hidden="true" className="size-4" />

            <span className="bg-primary w-full h-full rounded-full absolute left-0 -bottom-12 group-hover:bottom-0 -z-10 transition-all duration-300" />
            {CONTACT_PHONE}
          </Link>
        </ScrollStaggerItem>

        <ScrollStaggerItem className="mt-12">
          <ul className="flex flex-wrap justify-center gap-4">
            {SOCIALS.slice(0, 3).map(({ name, href }, index) => {
              const style = SOCIAL_CARDS[index % SOCIAL_CARDS.length];

              return (
                <li key={name}>
                  <Link
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(
                      "block rounded-3xl p-1.5 shadow-lg transition-transform duration-300 ease-out motion-safe:hover:-rotate-2 focus-visible:ring-[3px] focus-visible:ring-ring/60 focus-visible:outline-none",
                      style.card,
                    )}
                  >
                    <span
                      className={cn(
                        "block rounded-2xl border-2 border-dashed px-8 py-5 text-sm leading-none font-black tracking-[0.12em] uppercase md:text-base",
                        style.ink,
                      )}
                    >
                      {name}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </ScrollStaggerItem>
      </ScrollStagger>
    </section>
  );
}
