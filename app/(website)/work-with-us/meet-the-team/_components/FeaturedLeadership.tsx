import { CheckCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { FEATURED_LEADER } from "@/lib/constant/team";

export default function FeaturedLeadership() {
  const { name, role, bio, highlights, socials, photo, initials } =
    FEATURED_LEADER;

  return (
    <section className=" py-16 md:px-10">
      <Reveal>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative mx-auto w-full max-w-md lg:mx-0">
            <div className="relative aspect-4/5 overflow-hidden rounded-4xl border border-border bg-muted/40">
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
                    className="absolute top-16 md:top-32 sm:right-20 sm:bottom-32 size-64 rounded-[60%_40%_55%_45%/55%_45%_60%_40%] bg-foreground/90 blur-[0.5px] md:size-72"
                  />
                  <span className="relative text-[7rem] leading-none font-black text-background md:text-[8.5rem]">
                    {initials}
                  </span>
                </div>
              )}
              <span className="absolute top-5 left-5 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium shadow-sm">
                {role}
              </span>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-muted-foreground">
              Meet the founder
            </p>
            <h2 className="mt-3 text-[clamp(1.875rem,4.5vw,3rem)] leading-tight font-semibold tracking-tight">
              {name}
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{bio}</p>

            <div className="mt-6 flex items-center gap-3">
              {socials.map(({ name: socialName, href, icon: Icon }) => (
                <Link
                  key={socialName}
                  href={href}
                  className="flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/40 hover:text-foreground"
                >
                  <span className="sr-only">{socialName}</span>
                  <Icon aria-hidden="true" className="size-4" />
                </Link>
              ))}
            </div>

            <div className="mt-8 border-t pt-8">
              <h3 className="font-semibold">Experience</h3>
              <ul className="mt-4 grid gap-3">
                {highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3">
                    <CheckCheck className="size-5 shrink-0 text-foreground" />
                    <span className="text-sm leading-relaxed text-muted-foreground">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
