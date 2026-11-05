"use client";

import { cn } from "cn";
import Link from "next/link";
import { Squiggle } from "@/app/(website)/_components/Doodles";
import LeadForm from "@/components/LeadForm";
import { CONTACT_EMAIL, RESPONSE_TIME } from "@/lib/constant/contact";

export default function ContactForm() {
  return (
    <div
      id="contact-form"
      className={cn(
        "relative overflow-hidden rounded-[2rem] border-2 border-[#132B3F]/10 bg-white p-6 shadow-xl shadow-[#132B3F]/10 sm:p-10",
      )}
    >
      <div
        aria-hidden="true"
        className="hero-dots hero-dots--fade absolute inset-0"
      />

      <div className="relative">
        <h2 className="text-[clamp(1.75rem,3vw,2.25rem)] leading-tight font-black tracking-tight text-[#132B3F]">
          Begin the conversation
        </h2>
        <Squiggle aria-hidden="true" className="mt-3 w-32 text-[#FF8A5C]" />
        <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-[#132B3F]/70 md:text-base">
          Tell us a little about what you need - we usually reply{" "}
          {RESPONSE_TIME}. Fields marked{" "}
          <span className="text-[#FF8A5C]">*</span> are required.
        </p>

        <LeadForm source="contact" />

        <p className="mt-6 text-xs text-[#132B3F]/50">
          In a hurry? Email us directly at{" "}
          <Link
            href={`mailto:${CONTACT_EMAIL}`}
            className="underline underline-offset-4 hover:text-[#132B3F]"
          >
            {CONTACT_EMAIL}
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
