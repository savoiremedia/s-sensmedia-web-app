"use client";

import { Check, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Squiggle, Sparkle } from "../../_components/Doodles";
import {
  CONTACT_EMAIL,
  RESPONSE_TIME,
  SUBJECT_OPTIONS,
} from "@/lib/constant/contact";

const inputClassName =
  "w-full rounded-2xl border-2 border-[#132B3F]/15 bg-[#FFF4DE] px-4 py-3 text-base text-[#132B3F] outline-none transition-colors placeholder:text-[#132B3F]/35 focus-visible:border-[#132B3F]/50 focus-visible:ring-[3px] ";

const labelClassName =
  "text-[0.65rem] font-bold tracking-[0.18em] text-[#132B3F]/70 uppercase";

const asteriskClassName = "text-[#FF8A5C]";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // TODO: send the message to your backend or email service
    // (e.g. a server action, Formspree, or an API route) - for now this
    // only shows a confirmation state.
    setSubmitted(true);
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setPhone("");
    setSubject("");
    setMessage("");
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div
        id="contact-form"
        className="relative overflow-hidden rounded-[2rem] border-2 border-[#132B3F]/10 bg-white p-6 shadow-xl shadow-[#132B3F]/10 sm:p-10"
      >
        <div
          aria-hidden="true"
          className="hero-dots hero-dots--fade absolute inset-0"
        />
        <div className="relative flex min-h-96 flex-col items-center justify-center text-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md">
            <Check aria-hidden="true" className="size-6" />
          </span>
          <h2 className="mt-5 text-2xl font-semibold tracking-tight text-[#132B3F]">
            Message sent.
          </h2>
          <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-[#132B3F]/70">
            Thanks{name ? `, ${name.split(" ")[0]}` : ""} - we&rsquo;ve got your
            message. Expect a reply {RESPONSE_TIME}.
          </p>
          <p className="mt-4 text-xs text-[#132B3F]/50">
            In a hurry? Email us directly at{" "}
            <Link
              href={`mailto:${CONTACT_EMAIL}`}
              className="underline underline-offset-4 hover:text-[#132B3F]"
            >
              {CONTACT_EMAIL}
            </Link>
            .
          </p>
          <Button
            type="button"
            className="mt-6 cursor-pointer  hover:bg-transparent py-2 px-4 bg-transparent hover:-rotate-3 active:scale-95 transition-all duration-300 text-[#132B3F]  border-4 border-dashed border-[#FF8A5C] "
            onClick={resetForm}
          >
            Send another message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      id="contact-form"
      className="relative overflow-hidden rounded-[2rem] border-2 border-[#132B3F]/10 bg-white p-6 shadow-xl shadow-[#132B3F]/10 sm:p-10"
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
          <span className={asteriskClassName}>*</span> are required.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 grid gap-5 sm:grid-cols-2"
        >
          <div>
            <label htmlFor="contact-name" className={labelClassName}>
              Full name <span className={asteriskClassName}>*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              required
              autoComplete="name"
              placeholder="Enter your full name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className={`${inputClassName} mt-2`}
            />
          </div>
          <div>
            <label htmlFor="contact-email" className={labelClassName}>
              Email <span className={asteriskClassName}>*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              required
              autoComplete="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={`${inputClassName} mt-2`}
            />
          </div>
          <div>
            <label htmlFor="contact-phone" className={labelClassName}>
              Phone
            </label>
            <input
              id="contact-phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              className={`${inputClassName} mt-2`}
            />
          </div>
          <div>
            <label htmlFor="contact-subject" className={labelClassName}>
              What is this about? <span className={asteriskClassName}>*</span>
            </label>
            <div className="relative mt-2">
              <select
                id="contact-subject"
                required
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
                className={`${inputClassName} appearance-none pr-10`}
              >
                <option
                  value=""
                  disabled
                  className="bg-background text-foreground"
                >
                  Select one
                </option>
                {SUBJECT_OPTIONS.map((option) => (
                  <option
                    key={option}
                    value={option}
                    className="bg-background text-foreground"
                  >
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-[#132B3F]/50"
              />
            </div>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="contact-message" className={labelClassName}>
              Message <span className={asteriskClassName}>*</span>
            </label>
            <textarea
              id="contact-message"
              rows={5}
              required
              placeholder="Tell us about your project, timeline, or just say hello…"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              className={`${inputClassName} mt-2 resize-y`}
            />
          </div>

          <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
            <Button
              type="submit"
              className="h-12 flex-1 cursor-pointer bg-[#132B3F] px-8 text-sm font-bold tracking-[0.14em] text-[#FFF4DE] uppercase shadow-lg transition-colors hover:bg-[#FF8A5C] sm:flex-none"
            >
              Send message
            </Button>

            <Sparkle
              aria-hidden="true"
              className="doodle-drift ml-auto hidden size-4 text-[#FF8A5C]/70 sm:block"
            />
          </div>
        </form>
      </div>
    </div>
  );
}
