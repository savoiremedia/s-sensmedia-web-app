import Link from "next/link";
import type { ReactNode } from "react";
import HeroBackdrop from "@/components/HeroBackdrop";
import Reveal from "@/components/Reveal";
import { SOCIALS } from "@/lib/constant";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_TEL,
  OFFICE_HOURS,
  STUDIO_ADDRESS,
  STUDIO_MAPS_HREF,
} from "@/lib/constant/contact";
import ContactForm from "./ContactForm";

function DetailRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="border-t border-border py-4">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-1 text-sm">{children}</dd>
    </div>
  );
}

const linkClassName =
  "rounded-sm outline-none underline-offset-4 transition-colors hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50";

export default function ContactSection() {
  return (
    <section className="relative isolate overflow-hidden pb-16 md:px-10 md:pb-20">
      <Reveal>
        <HeroBackdrop accent />
        <div className="relative grid items-start gap-10 lg:grid-cols-12 lg:gap-x-14">
          <div className="lg:col-span-5">
            <h1 className="max-w-xl text-[clamp(2.25rem,5.5vw,4.25rem)] leading-[1.05] font-semibold tracking-tight">
              Tell us what you need.
            </h1>
            <p className="mt-6 max-w-[58ch] leading-relaxed text-muted-foreground">
              Questions, briefs, half-formed ideas - send them over. Use the
              form or reach us directly.
            </p>

            <dl className="mt-10">
              <DetailRow label="Phone">
                <Link href={CONTACT_TEL} className={linkClassName}>
                  {CONTACT_PHONE}
                </Link>
              </DetailRow>
              <DetailRow label="Email">
                <Link
                  href={`mailto:${CONTACT_EMAIL}`}
                  className={linkClassName}
                >
                  {CONTACT_EMAIL}
                </Link>
              </DetailRow>
              <DetailRow label="Office Hours">{OFFICE_HOURS}</DetailRow>
              <DetailRow label="Visit Us">
                <Link
                  href={STUDIO_MAPS_HREF}
                  target="_blank"
                  rel="noreferrer"
                  className={linkClassName}
                >
                  {STUDIO_ADDRESS}
                </Link>
              </DetailRow>
              <DetailRow label="Connect With Us">
                <span className="flex flex-wrap gap-2">
                  {SOCIALS.slice(0, 3).map(({ name, href, icon: Icon }) => (
                    <Link
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-foreground/40 hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
                    >
                      <span className="sr-only">{name}</span>
                      <Icon aria-hidden="true" className="size-4" />
                    </Link>
                  ))}
                </span>
              </DetailRow>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
