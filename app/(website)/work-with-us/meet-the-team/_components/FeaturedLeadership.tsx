"use client";
import { motion } from "framer-motion";
import { CheckCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  DoodleLayer,
  Halftone,
  Sparkle,
} from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { FEATURED_LEADER } from "@/lib/constant/team";

export default function FeaturedLeadership() {
  const { name, role, bio, highlights, socials, photo, initials } =
    FEATURED_LEADER;

  return (
    <section className="relative py-16 md:px-10 md:py-24">
      <DoodleLayer>
        <Halftone className="absolute top-10 right-[6%] hidden size-14 text-[#FF8A5C]/20 lg:block" />
        <ScrollShape
          rotate={38}
          drift={0.06}
          className="absolute top-10 left-[6%] hidden size-5 text-[#FF8A5C]/60 md:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
      </DoodleLayer>

      <ScrollStagger className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <ScrollStaggerItem>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative mx-auto w-full max-w-md lg:mx-0">
              <div className="relative aspect-4/5 overflow-hidden rounded-[2rem] border border-[#FFF4DE]/10 bg-[#132B3F] shadow-2xl shadow-[#132B3F]/30">
                {photo ? (
                  <Image
                    src={photo}
                    alt={name}
                    fill
                    sizes="(max-width: 1024px) 90vw, 40vw"
                    className="object-cover object-top grayscale"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      aria-hidden="true"
                      className="absolute top-16 md:top-32 sm:right-20 sm:bottom-32 size-64 rounded-[60%_40%_55%_45%/55%_45%_60%_40%] bg-[#FF8A5C]/30 blur-[0.5px] md:size-72"
                    />
                    <span className="relative text-[7rem] leading-none font-black text-[#FFF4DE] md:text-[8.5rem]">
                      {initials}
                    </span>
                  </div>
                )}
                <span className="absolute top-5 left-5 rounded-full bg-[#FF8A5C] px-3 py-1 text-xs font-bold text-white">
                  {role}
                </span>
              </div>
            </div>
          </motion.div>
        </ScrollStaggerItem>

        <ScrollStaggerItem>
          <div className="rounded-[2rem] border border-[#132B3F]/10 bg-white p-6 shadow-lg shadow-[#132B3F]/5 sm:p-10">
            <p className="text-[0.65rem] font-extrabold tracking-[0.2em] text-[#FF8A5C] uppercase">
              Meet the founder
            </p>
            <h2 className="mt-3 text-[clamp(1.875rem,4.5vw,3rem)] leading-tight font-black tracking-tight text-[#132B3F]">
              {name}
            </h2>
            <p className="mt-4 leading-relaxed text-[#132B3F]/70">{bio}</p>

            <div className="mt-6 flex items-center gap-3">
              {socials.map(({ name: socialName, href, icon: Icon }) => (
                <Link
                  key={socialName}
                  href={href}
                  className="flex size-10 items-center justify-center rounded-full border border-[#132B3F]/15 text-[#132B3F]/60 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#132B3F] hover:text-[#132B3F]"
                >
                  <span className="sr-only">{socialName}</span>
                  <Icon className="size-4" />
                </Link>
              ))}
            </div>

            <div className="mt-8 border-t border-dashed border-[#132B3F]/15 pt-8">
              <h3 className="text-sm font-black tracking-[0.18em] text-[#132B3F] uppercase">
                Experience
              </h3>
              <ul className="mt-4 grid gap-3">
                {highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3">
                    <CheckCheck className="size-5 shrink-0 text-[#FF8A5C]" />
                    <span className="text-sm leading-relaxed text-[#132B3F]/70">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ScrollStaggerItem>
      </ScrollStagger>
    </section>
  );
}
