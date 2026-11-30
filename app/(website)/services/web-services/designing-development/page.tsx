import type { Metadata } from "next";
import { openGraphPage, twitterPage } from "../../../_lib/meta";
import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import BuildSpec from "./_components/BuildSpec";
import BuildTimeline from "./_components/BuildTimeline";
import SiteSkeleton from "./_components/SiteSkeleton";
import SpecStrip from "./_components/SpecStrip";
import WhatYouGet from "./_components/WhatYouGet";
import WhyChoose from "./_components/WhyChoose";

export const metadata: Metadata = {
  title:
    "Website Designing & Development Company in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best website designing & development company in Ambernath - a functional, attractive website that lifts your brand, captivates your audience and produces results.",
  keywords: [
    "Website Designing & Development best company in Ambernath",
    "website designing company in Ambernath",
    "best company in Ambernath",
  ],
  openGraph: openGraphPage({
    title:
      "Website Designing & Development Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best website designing & development company in Ambernath - a functional, attractive website that lifts your brand, captivates your audience and produces results.",
    url: "/services/web-services/designing-development",
  }),
  twitter: twitterPage({
    title:
      "Website Designing & Development Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best website designing & development company in Ambernath - a functional, attractive website that lifts your brand, captivates your audience and produces results.",
  }),
};

export default function DesigningDevelopment() {
  return (
    <>
      <BusinessServiceHero
        title="Your customers judge you by your website. Build one that holds up."
        description="Partner with the website designing & development best company in Ambernath - a site that's slow, dated or hard to edit costs you work you never hear about. We design yours, build it properly and keep it running - so the first place people check you out becomes the reason they get in touch."
        primaryText="Get a free quote"
        primaryLink="/contact-us"
        secondaryText="See our case studies"
        secondaryLink="/portfolio/"
      />
      <SpecStrip />
      <SiteSkeleton />
      <WhyChoose />
      <BuildTimeline />
      <BuildSpec />
      <WhatYouGet />
      <RelatedServices
        current="/services/web-services/designing-development"
        group={{
          prefix: "/services/web-services/",
          label: "Other web services",
        }}
      />
      <CtaBand
        heading="Ready to take your brand online?"
        description="Tell us what you're working with today - an idea, a redesign, or a site that's holding you back. The first conversation is free. Partner with Ambernath's best company for website designing & development."
        primary={{ label: "Get a free quote", href: "/contact-us" }}
      />
    </>
  );
}
