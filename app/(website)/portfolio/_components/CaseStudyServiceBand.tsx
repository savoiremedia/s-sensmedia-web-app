import { ArrowRight } from "lucide-react";
import Link from "next/link";
import {
  DoodleLayer,
  Halftone,
  Sparkle,
} from "@/app/(website)/_components/Doodles";
import Reveal from "@/components/Reveal";
import RollingText from "@/components/RollingText";
import ScrollShape from "@/components/ScrollShape";

type CaseStudyServiceBandProps = {
  serviceName?: string;
  serviceHref: string;
};

export default function CaseStudyServiceBand({
  serviceName,
  serviceHref,
}: CaseStudyServiceBandProps) {
  return (
    <section className="mx-auto mt-14 max-w-5xl md:mt-20">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-[#132B3F] px-6 py-10 md:px-12 md:py-14">
          <div
            aria-hidden="true"
            className="hero-dots hero-dots--light absolute inset-0 opacity-35"
          />

          <DoodleLayer>
            <Halftone className="absolute top-6 right-[6%] hidden size-14 text-[#FFF4DE]/15 lg:block" />
            <ScrollShape
              rotate={38}
              drift={0.06}
              className="absolute bottom-6 left-[4%] hidden size-5 text-[#FF8A5C]/80 md:block"
            >
              <Sparkle className="size-full" />
            </ScrollShape>
          </DoodleLayer>

          <div className="relative flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="text-[0.65rem] font-extrabold tracking-[0.2em] text-[#FFD84D] uppercase">
                Keep reading
              </p>
              <p className="mt-3 text-[clamp(1.5rem,3.2vw,2.25rem)] leading-[1.1] font-black tracking-tight text-[#FFF4DE]">
                {serviceName ? `More ${serviceName} work` : "More case studies"}
              </p>
            </div>

            <Link
              href={serviceHref}
              className="group inline-flex items-center gap-2 rounded-full bg-[#FFF4DE] px-5 py-3 text-xs font-extrabold tracking-[0.16em] text-[#132B3F] uppercase shadow-lg transition-colors duration-300 hover:bg-[#FFD84D]"
            >
              <RollingText>View {serviceName ?? "all work"}</RollingText>
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
