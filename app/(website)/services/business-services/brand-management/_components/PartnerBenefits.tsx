import ParallaxImage from "@/components/ParallaxImage";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import TypingText from "@/components/TypingText";
import { BENEFITS, IDENTITY_RAIL } from "@/lib/constant/brand-management";

export type PartnerBenefitsData = {
  heading: string;
  description: string;
  identityRail: typeof IDENTITY_RAIL;
  benefits: typeof BENEFITS;
};

export const DEFAULT_DATA: PartnerBenefitsData = {
  heading: "Benefits of partnering with us",
  description: "What working with S-Sense Media actually gives you.",
  identityRail: IDENTITY_RAIL,
  benefits: BENEFITS,
};

export default function PartnerBenefits({
  data = DEFAULT_DATA,
}: {
  data?: PartnerBenefitsData;
}) {
  const { heading, description, identityRail, benefits } = data;
  return (
    <section
      className="relative overflow-hidden border-t py-16 md:px-10 md:py-20"
      aria-label="Benefits of partnering with us"
    >
      <div className="relative">
        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-x-14">
          <ScrollStagger className="lg:col-span-7">
            <ScrollStaggerItem y={24}>
              <h2 className="max-w-xl text-[clamp(2.5rem,5.5vw,4.25rem)] leading-[0.98] font-black tracking-tight text-[#132B3F] text-balance">
                <TypingText speed={0.05}>{heading}</TypingText>
              </h2>
              <div className="mt-5 h-1 w-20 -rotate-2 rounded-full bg-[#FF8A5C]" />
            </ScrollStaggerItem>
            <ScrollStaggerItem y={24}>
              <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-muted-foreground">
                {description}
              </p>
            </ScrollStaggerItem>
          </ScrollStagger>

          <ScrollStagger className="lg:col-span-5">
            <ScrollStaggerItem y={24}>
              <div className="relative aspect-16/10 overflow-hidden rounded-3xl bg-[#FFF4DE]">
                <ParallaxImage
                  src={identityRail.src}
                  alt={identityRail.alt}
                  className="size-full"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  amount={7}
                  imageClassName="object-top"
                />
              </div>
            </ScrollStaggerItem>
          </ScrollStagger>
        </div>

        <ScrollStagger className="mt-12 grid gap-x-12 lg:grid-cols-2">
          {benefits.map(({ title, description }) => (
            <ScrollStaggerItem key={title} y={22}>
              <div className="grid gap-2 hover:bg-gray-50 border-t border-[#132B3F]/20 py-5 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] sm:gap-5">
                <dt className="text-lg font-semibold tracking-tight text-[#132B3F]">
                  {title}
                </dt>
                <dd className="leading-relaxed text-muted-foreground">
                  {description}
                </dd>
              </div>
            </ScrollStaggerItem>
          ))}
        </ScrollStagger>
      </div>
    </section>
  );
}
