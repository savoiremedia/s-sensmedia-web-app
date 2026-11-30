import type { Metadata } from "next";
import CrossedRibbons from "@/components/CrossedRibbons";
import { RESPONSE_TIME } from "@/lib/constant/contact";
import { openGraphPage, twitterPage } from "../_lib/meta";
import ContactFaq from "./_components/ContactFaq";
import ContactSection from "./_components/ContactSection";
import MailtoBand from "./_components/MailtoBand";

export const metadata: Metadata = {
  title: "Contact Us - S-Sense Media",
  description: `Questions, briefs or half-formed ideas - email, call or send a message. S-Sense Media usually replies ${RESPONSE_TIME}.`,
  openGraph: openGraphPage({
    title: "Contact Us - S-Sense Media",
    description: `Questions, briefs or half-formed ideas - email, call or send a message. S-Sense Media usually replies ${RESPONSE_TIME}.`,
    url: "/contact-us",
    type: "website",
  }),
  twitter: twitterPage({
    title: "Contact Us - S-Sense Media",
    description: `Questions, briefs or half-formed ideas - email, call or send a message. S-Sense Media usually replies ${RESPONSE_TIME}.`,
  }),
};

export default function ContactUs() {
  return (
    <>
      <ContactSection />
      <CrossedRibbons
        words={[
          "Let's contact now",
          "We reply fast",
          "Your success starts here",
          "Let's build something great",
          "We're here to help",
          "Ideas into reality",
        ]}
      />
      <ContactFaq />
      <MailtoBand />
    </>
  );
}
