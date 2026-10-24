import { Send } from "lucide-react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { WHY_CHOOSE_US } from "@/lib/constant/story";

export default function WhyChooseUs() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          Why teams choose us
        </h2>
        <p className="mt-4 max-w-[58ch] leading-relaxed text-muted-foreground">
          Plenty of studios can make it look good. These are the reasons the
          work performs - and why clients tend to stay.
        </p>

        <dl className="mt-10 max-w-6xl">
          {WHY_CHOOSE_US.map(({ title, description }) => (
            <div
              key={title}
              className="grid gap-1 border-t border-border py-6 md:grid-cols-12 md:gap-x-10"
            >
              <dt className="text-base font-medium md:col-span-5 lg:text-lg">
                {title}
              </dt>
              <dd className="leading-relaxed text-muted-foreground md:col-span-7">
                {description}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-8">
          <Link
            href="/contact-us"
            className={
              buttonVariants({ variant: "outline", size: "lg" }) +
              "flex items-center gap-3"
            }
          >
            Send us a message <Send />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
