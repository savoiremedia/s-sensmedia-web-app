"use client";

import { Check, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  CONTACT_EMAIL,
  RESPONSE_TIME,
  SUBJECT_OPTIONS,
} from "@/lib/constant/contact";

const inputClassName =
  "w-full rounded-2xl border border-background/20 bg-background/5 px-4 py-3 text-base text-background outline-none transition-colors placeholder:text-background/40 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50";

const labelClassName = "text-sm font-medium text-background";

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
        className="relative overflow-hidden rounded-4xl bg-foreground p-6 sm:p-10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-20 size-80 rounded-full bg-primary/30 blur-3xl"
        />
        <div className="relative flex min-h-96 flex-col items-center justify-center text-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-background text-foreground">
            <Check aria-hidden="true" className="size-6" />
          </span>
          <h2 className="mt-5 text-2xl font-semibold tracking-tight text-background">
            Message sent.
          </h2>
          <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-background/60">
            Thanks{name ? `, ${name.split(" ")[0]}` : ""} - we&rsquo;ve got your
            message. Expect a reply {RESPONSE_TIME}.
          </p>
          <p className="mt-4 text-xs text-background/50">
            In a hurry? Email us directly at{" "}
            <Link
              href={`mailto:${CONTACT_EMAIL}`}
              className="underline underline-offset-4 hover:text-background"
            >
              {CONTACT_EMAIL}
            </Link>
            .
          </p>
          <Button
            type="button"
            variant="outline"
            className="mt-6 border-background/15 bg-background/5 text-background hover:bg-background/10 hover:text-background"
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
      className="relative overflow-hidden rounded-4xl bg-foreground p-6 sm:p-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-20 size-80 rounded-full bg-primary/30 blur-3xl"
      />

      <div className="relative">
        <h2 className="text-[clamp(1.75rem,3vw,2.25rem)] leading-tight font-semibold tracking-tight text-background">
          Send us a message
        </h2>
        <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-background/60 md:text-base">
          Tell us a little about what you need - we usually reply{" "}
          {RESPONSE_TIME}. Fields marked{" "}
          <span className="text-destructive">*</span> are required.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
          <div>
            <label htmlFor="contact-name" className={labelClassName}>
              Full name <span className="text-destructive">*</span>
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
              Email <span className="text-destructive">*</span>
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
              What is this about? <span className="text-destructive">*</span>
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
                className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-background/50"
              />
            </div>
          </div>
          <div>
            <label htmlFor="contact-message" className={labelClassName}>
              Message <span className="text-destructive">*</span>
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

          <Button
            type="submit"
            className="mt-auto cursor-pointer h-12 w-full px-6 text-base"
          >
            Send message
          </Button>
        </form>
      </div>
    </div>
  );
}
