import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { STORY_PARAGRAPHS, STORY_STATS } from "@/lib/constant/story";
import CountUp from "../../_components/CountUp";

export default function ExperienceStory() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
              How we got here
            </h2>
            <div className="mt-6 max-w-[65ch] space-y-5 leading-relaxed text-muted-foreground">
              {STORY_PARAGRAPHS.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/work-with-us/meet-the-team"
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                Meet the team <ArrowUpRight />
              </Link>
            </div>
          </div>

          <dl className="border-b border-border">
            {STORY_STATS.map(({ value, label }, i) => (
              <div
                key={label}
                className="flex items-baseline justify-between gap-6 border-t border-border py-5"
              >
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="text-3xl font-semibold tracking-tight">
                  <CountUp value={value} delay={i * 0.1}  duration={3} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </section>
  );
}
