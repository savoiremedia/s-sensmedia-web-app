import type { Metadata } from "next";
import { RESPONSE_TIME } from "@/lib/constant/contact";
import ContactFaq from "./_components/ContactFaq";
import ContactSection from "./_components/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us - S-Sense Media",
  description: `Questions, briefs or half-formed ideas - email, call or send a message. S-Sense Media usually replies ${RESPONSE_TIME}.`,
};

export default function ContactUs() {
  return (
    <>
      <ContactSection />
      <ContactFaq />
    </>
  );
}
