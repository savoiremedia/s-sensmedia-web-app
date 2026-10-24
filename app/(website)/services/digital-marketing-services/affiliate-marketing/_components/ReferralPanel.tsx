import Link from "next/link";
import Reveal from "@/components/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { REFERRAL_LINK } from "@/lib/constant/affiliate-marketing";

export default function ReferralPanel() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <div className="grid items-center gap-10 rounded-4xl bg-foreground px-6 py-14 md:px-12 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight text-background">
              Share a link. Earn on every sale.
            </h2>
            <p className="mt-4 max-w-[46ch] leading-relaxed text-background/70">
              {REFERRAL_LINK.caption}
            </p>
            <Link
              href="/contact-us"
              className={buttonVariants({
                variant: "default",
                size: "lg",
                className: "mt-8",
              })}
            >
              Become an affiliate
            </Link>
          </div>

          <div className="rounded-3xl border border-background/15 bg-background/5 px-6 py-8">
            <p className="text-xs text-background/50">Your referral link</p>
            <p className="mt-3 text-[clamp(1.25rem,2.5vw,1.75rem)] font-semibold tracking-tight break-all">
              <span className="text-background">{REFERRAL_LINK.example}</span>
              <span className="text-background/50">
                {REFERRAL_LINK.parameter}
              </span>
              <span className="text-primary">{REFERRAL_LINK.slug}</span>
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
