import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import ServiceHero from "@/components/ServiceHero";
import BuildTimeline from "./_components/BuildTimeline";
import SiteSkeleton from "./_components/SiteSkeleton";
import WhatYouGet from "./_components/WhatYouGet";
import WhyChoose from "./_components/WhyChoose";

export const metadata: Metadata = {
  title: "Website Designing & Development - S-Sense Media",
  description:
    "A functional, attractive website is no longer a luxury. We design, build and maintain sites that lift your brand, captivate your audience and produce results.",
};

export default function DesigningDevelopment() {
  return (
    <>
      <ServiceHero
        title="Your customers judge you by your website. Build one that holds up."
        description="A site that's slow, dated or hard to edit costs you work you never hear about. We design yours, build it properly and keep it running - so the first place people check you out becomes the reason they get in touch."
        primary={{ label: "Get a free quote", href: "/contact-us" }}
        secondary={{
          label: "See our case studies",
          href: "/portfolio/case-studies",
        }}
      />
      <SiteSkeleton />
      <WhyChoose />
      <BuildTimeline />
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
        description="Tell us what you're working with today - an idea, a redesign, or a site that's holding you back. The first conversation is free."
        primary={{ label: "Get a free quote", href: "/contact-us" }}
      />
    </>
  );
}
