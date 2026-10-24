import { Check } from "lucide-react";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { CAREER_BENEFITS } from "@/lib/constant/careers";

const FLOAT_POSITIONS = [
  "top-[9%] left-[12%] [animation-delay:0s]",
  "top-[7%] right-[13%] [animation-delay:0.6s]",
  "top-[40%] left-[5%] [animation-delay:1.2s]",
  "bottom-[13%] left-[19%] [animation-delay:0.3s]",
  "bottom-[9%] right-[18%] [animation-delay:0.9s]",
  "top-[38%] right-[6%] [animation-delay:1.5s]",
];

export default function Benefits() {
  return (
    <section className="border-t  py-16 md:px-10 md:py-24">
      <Reveal>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-muted-foreground">
              Why join us
            </p>

            <h2 className="mt-4 text-[clamp(1.875rem,4.5vw,3.25rem)] leading-[1.08] font-semibold tracking-tight">
              <span className="block">Perks you&rsquo;ll</span>
              <span className="block text-muted-foreground">
                actually love.
              </span>
            </h2>

            <div aria-hidden="true" className="mt-6 flex items-center gap-2">
              {[0, 1, 2].map((dot) => (
                <span
                  key={dot}
                  className="size-1.5 rounded-full bg-foreground"
                />
              ))}
              <span className="h-px w-14 bg-foreground/40" />
            </div>

            <p className="mt-6 max-w-lg leading-relaxed text-muted-foreground">
              Great work happens on great days. That&rsquo;s why we back you
              with real flexibility, room to grow, and benefits that show up
              when it counts - not just on paper.
            </p>

            <ul className="mt-10 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {CAREER_BENEFITS.map(({ title, description }) => (
                <li key={title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-foreground">
                    <Check
                      aria-hidden="true"
                      className="size-2.5 text-background"
                      strokeWidth={4}
                    />
                  </span>
                  <div>
                    <p className="text-sm font-medium">{title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                      {description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div
            aria-hidden="true"
            className="relative hidden sm:block overflow-hidden rounded-4xl border bg-linear-to-br from-muted/70 via-background to-muted/50 sm:min-h-[440px] lg:min-h-[520px]"
          >
            {/* Dot-grid */}
            <div
              className="absolute inset-0 opacity-[0.05]"
              style={{
                backgroundImage:
                  "radial-gradient(var(--foreground) 1px, transparent 1px)",
                backgroundSize: "14px 14px",
              }}
            />
            {/*  glows */}
            <div className="absolute -top-24 -right-16 size-72 rounded-full bg-foreground/5 blur-3xl" />
            <div className="absolute -bottom-24 -left-16 size-72 rounded-full bg-muted blur-3xl" />

            <div className="absolute inset-0 flex items-center justify-center">
              <Image
                src="/logo.avif"
                alt="Company Logo"
                width={200}
                height={200}
                className="object-contain sm:h-32 sm:w-32 md:h-36 md:w-36 lg:h-32 lg:w-32 xl:h-40 xl:w-40 "
              />
            </div>

            {CAREER_BENEFITS.map(({ icon: Icon, title }, index) => (
              <div
                key={title}
                className={`absolute flex size-14 items-center justify-center rounded-2xl border border-border bg-background shadow-lg animate-pulse [animation-duration:3.5s] transition-transform duration-300 hover:scale-110 ${FLOAT_POSITIONS[index % FLOAT_POSITIONS.length]}`}
              >
                <Icon className="size-6 text-foreground" />
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
