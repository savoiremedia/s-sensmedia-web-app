import { CheckCheck } from "lucide-react";
import Link from "next/link";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import ParallaxImage from "@/components/ParallaxImage";
import { FEATURED_LEADER } from "@/lib/constant/team";
import { DoodleLayer, Sparkle, Squiggle } from "@/app/(website)/_components/Doodles";

export default function FeaturedLeadership() {
  const { name, role, bio, highlights, socials, photo, initials } =
    FEATURED_LEADER;

  return (
    <section
      id="founder"
      className="relative overflow-hidden py-16 md:px-10 md:py-24"
      aria-label="Meet the founder"
    >
      <DoodleLayer>
        <ScrollShape
          rotate={36}
          drift={0.06}
          className="absolute top-14 right-[6%] hidden size-5 text-[#FFD84D] md:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
        <ScrollShape
          rotate={-28}
          drift={-0.06}
          className="absolute bottom-16 left-[4%] hidden size-4 text-[#FF8A5C]/50 lg:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
      </DoodleLayer>

      <div className="relative grid items-center gap-12 lg:mx-auto lg:max-w-7xl lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-20">
        <ScrollStaggerItem y={30}>
          <div className="relative mx-auto w-full max-w-md lg:mx-0">
            <div className="relative aspect-4/5 overflow-hidden rounded-3xl border-4 border-white bg-[#FFF4DE] shadow-xl shadow-[#132B3F]/10">
              {photo ? (
                <ParallaxImage
                  src={photo}
                  alt={name}
                  amount={10}
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className="size-full"
                  imageClassName="object-top grayscale"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="absolute top-16 size-64 rounded-[60%_40%_55%_45%/55%_45%_60%_40%] bg-[#132B3F] md:top-32 md:size-72"
                  />
                  <span className="relative text-[7rem] leading-none font-black text-[#FFF4DE] md:text-[8.5rem]">
                    {initials}
                  </span>
                </div>
              )}
              <span className="absolute top-5 left-5 -rotate-2 rounded-full border-2 border-dashed border-[#132B3F] bg-[#FFD84D] px-3 py-1 text-[0.65rem] font-extrabold tracking-[0.16em] text-[#132B3F] uppercase shadow-sm">
                {role}
              </span>
            </div>

            <span className="absolute -bottom-6 -left-3 inline-flex rotate-[-6deg] flex-col gap-0.5 bg-[#FF8A5C] px-5 py-3 shadow-lg md:-left-8">
              <span className="text-[0.65rem] font-bold tracking-[0.18em] text-white/80 uppercase">
                {role}
              </span>
              <span className="text-xl leading-tight font-black tracking-tight text-[#132B3F] uppercase">
                {name}
              </span>
            </span>
          </div>
        </ScrollStaggerItem>

        <ScrollStagger>
          <ScrollStaggerItem>
            <p className="inline-flex rotate-1 items-center rounded-full bg-[#FF8A5C] px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.2em] text-white uppercase shadow-md">
              Meet the founder
            </p>
            <h2 className="mt-5 text-[clamp(1.875rem,4.5vw,3rem)] leading-tight font-black tracking-tight text-[#132B3F]">
              {name}
            </h2>
            <Squiggle aria-hidden="true" className="mt-4 w-28 text-[#FF8A5C]" />
          </ScrollStaggerItem>

          <ScrollStaggerItem>
            <p className="mt-6 max-w-[62ch] leading-relaxed text-[#132B3F]/75">
              {bio}
            </p>
          </ScrollStaggerItem>

          <ScrollStaggerItem>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {socials.map(({ name: socialName, href, icon: Icon }) => (
                <Link
                  key={socialName}
                  href={href}
                  className="flex size-10 items-center justify-center rounded-full border-2 border-dashed border-[#132B3F]/20 bg-white text-[#132B3F]/70 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF8A5C] hover:text-[#FF8A5C]"
                >
                  <span className="sr-only">{socialName}</span>
                  <Icon aria-hidden="true" className="size-4" />
                </Link>
              ))}
            </div>
          </ScrollStaggerItem>

          <ScrollStaggerItem>
            <div className="mt-10 border-t border-dashed border-[#132B3F]/25 pt-8">
              <h3 className="text-[0.65rem] font-bold tracking-[0.18em] text-[#132B3F]/60 uppercase">
                Experience
              </h3>
              <ul className="mt-4 grid gap-3">
                {highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3">
                    <CheckCheck
                      aria-hidden="true"
                      className="mt-0.5 size-5 shrink-0 text-[#FF8A5C]"
                    />
                    <span className="text-sm leading-relaxed text-[#132B3F]/75">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollStaggerItem>
        </ScrollStagger>
      </div>
    </section>
  );
}
