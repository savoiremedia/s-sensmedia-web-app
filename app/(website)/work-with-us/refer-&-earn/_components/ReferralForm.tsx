"use client";

import { Check, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  COMMISSION_LABEL,
  COMMISSION_RATE,
  REFERRAL_EMAIL,
  SERVICE_OPTIONS,
} from "@/lib/constant/refer";

const inputClassName =
  "w-full rounded-2xl border border-border bg-background px-4 py-3 text-base outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:py-2.5 sm:text-sm";

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const digitGroupFormatter = new Intl.NumberFormat("en-IN");

export default function ReferralForm() {
  const [yourName, setYourName] = useState("");
  const [yourEmail, setYourEmail] = useState("");
  const [yourPhone, setYourPhone] = useState("");
  const [theirName, setTheirName] = useState("");
  const [theirCompany, setTheirCompany] = useState("");
  const [theirContact, setTheirContact] = useState("");
  const [service, setService] = useState("");
  const [budget, setBudget] = useState(""); // digits only
  const [submitted, setSubmitted] = useState(false);

  // Live commission preview - updates as the budget is typed.
  const commission = budget ? Number(budget) * COMMISSION_RATE : 0;
  const budgetDisplay = budget
    ? digitGroupFormatter.format(Number(budget))
    : "";

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // TODO: send referral details to your backend or email service
    // (e.g. a server action, Formspree, or an API route) - for now this
    // only shows a confirmation state.
    setSubmitted(true);
  };

  const resetForm = () => {
    setYourName("");
    setYourEmail("");
    setYourPhone("");
    setTheirName("");
    setTheirCompany("");
    setTheirContact("");
    setService("");
    setBudget("");
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <section
        id="referral-form"
        className="border-t bg-muted/30  py-16 md:px-10"
      >
        <div className="mx-auto max-w-xl rounded-3xl border border-border bg-background p-6 text-center sm:p-10">
          <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-foreground text-background">
            <Check aria-hidden="true" className="size-6" />
          </span>
          <h2 className="mt-5 text-2xl font-semibold tracking-tight">
            Referral sent.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Thanks{yourName ? `, ${yourName.split(" ")[0]}` : ""} - we&rsquo;ve
            got your referral{theirName ? ` for ${theirName}` : ""}. We&rsquo;ll
            get in touch with them within a working day and confirm your{" "}
            {COMMISSION_LABEL} payout once they sign.
          </p>
          <p className="mt-4 text-xs text-muted-foreground">
            In a hurry? Email us directly at{" "}
            <Link
              href={`mailto:${REFERRAL_EMAIL}`}
              className="underline underline-offset-4 hover:text-foreground"
            >
              {REFERRAL_EMAIL}
            </Link>
            .
          </p>
          <Button
            type="button"
            variant="outline"
            className="mt-6"
            onClick={resetForm}
          >
            Send another referral
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section
      id="referral-form"
      className="border-t sm:bg-muted/30 sm:px-6 py-16 md:px-10"
    >
      <div className="mx-auto max-w-3xl">
        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          Send a referral
        </h2>
        <p className="mt-3 max-w-[62ch] text-muted-foreground">
          Tell us who they are and how to reach them. Fields marked{" "}
          <span className="text-destructive">*</span> are required.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 grid gap-8">
          <div className="grid gap-5">
            <h3 className="text-sm font-semibold">About you</h3>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="referral-name" className="text-sm font-medium">
                  Full name <span className="text-destructive">*</span>
                </label>
                <input
                  id="referral-name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={yourName}
                  onChange={(event) => setYourName(event.target.value)}
                  className={`${inputClassName} mt-2`}
                />
              </div>
              <div>
                <label htmlFor="referral-email" className="text-sm font-medium">
                  Email <span className="text-destructive">*</span>
                </label>
                <input
                  id="referral-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="Enter your email"
                  value={yourEmail}
                  onChange={(event) => setYourEmail(event.target.value)}
                  className={`${inputClassName} mt-2`}
                />
              </div>
              <div>
                <label htmlFor="referral-phone" className="text-sm font-medium">
                  Phone <span className="text-destructive">*</span>
                </label>
                <input
                  id="referral-phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="+91 "
                  value={yourPhone}
                  onChange={(event) => setYourPhone(event.target.value)}
                  className={`${inputClassName} mt-2`}
                />
              </div>
            </div>
          </div>

          <div className="grid gap-5 border-t pt-6">
            <h3 className="text-sm font-semibold">
              Who you&rsquo;re referring
            </h3>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="referral-their-name"
                  className="text-sm font-medium"
                >
                  Their name <span className="text-destructive">*</span>
                </label>
                <input
                  id="referral-their-name"
                  type="text"
                  required
                  placeholder="Enter their full name"
                  value={theirName}
                  onChange={(event) => setTheirName(event.target.value)}
                  className={`${inputClassName} mt-2`}
                />
              </div>
              <div>
                <label
                  htmlFor="referral-their-company"
                  className="text-sm font-medium"
                >
                  Company / brand <span className="text-destructive">*</span>
                </label>
                <input
                  id="referral-their-company"
                  type="text"
                  required
                  autoComplete="organization"
                  placeholder="Enter their company or brand"
                  value={theirCompany}
                  onChange={(event) => setTheirCompany(event.target.value)}
                  className={`${inputClassName} mt-2`}
                />
              </div>
              <div>
                <label
                  htmlFor="referral-their-contact"
                  className="text-sm font-medium"
                >
                  Their email or phone{" "}
                  <span className="text-destructive">*</span>
                </label>
                <input
                  id="referral-their-contact"
                  type="text"
                  required
                  placeholder="Enter their email or phone"
                  value={theirContact}
                  onChange={(event) => setTheirContact(event.target.value)}
                  className={`${inputClassName} mt-2`}
                />
              </div>
              <div>
                <label
                  htmlFor="referral-service"
                  className="text-sm font-medium"
                >
                  What do they need? <span className="text-destructive">*</span>
                </label>
                <div className="relative mt-2">
                  <select
                    id="referral-service"
                    required
                    value={service}
                    onChange={(event) => setService(event.target.value)}
                    className={`${inputClassName} appearance-none pr-10`}
                  >
                    <option value="" disabled>
                      Select one
                    </option>
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted-foreground"
                  />
                </div>
              </div>
              <div className="sm:col-span-2">
                <label
                  htmlFor="referral-budget"
                  className="text-sm font-medium"
                >
                  Roughly, what do they want to spend?{" "}
                  <span className="font-normal text-muted-foreground">
                    (optional)
                  </span>
                </label>
                <div className="relative mt-2">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-sm text-muted-foreground"
                  >
                    ₹
                  </span>
                  <input
                    id="referral-budget"
                    type="text"
                    inputMode="numeric"
                    placeholder="Enter estimated budget"
                    value={budgetDisplay}
                    onChange={(event) =>
                      setBudget(event.target.value.replace(/\D/g, ""))
                    }
                    className={`${inputClassName} pl-8`}
                  />
                </div>
                <output
                  htmlFor="referral-budget"
                  className="mt-2 block text-sm text-muted-foreground"
                >
                  {commission > 0 ? (
                    <>
                      You&rsquo;d earn{" "}
                      <span className="font-semibold text-foreground">
                        {currencyFormatter.format(commission)}
                      </span>{" "}
                      from this referral.
                    </>
                  ) : (
                    <>Enter an estimated budget to see what you&rsquo;d earn.</>
                  )}
                </output>
              </div>
            </div>
          </div>

          <div className="grid gap-2">
            <p className="text-sm leading-relaxed text-muted-foreground">
              You earn {COMMISSION_LABEL} of the first project they book with
              us. We confirm the exact payout once they sign.
            </p>
            <p className="text-xs text-muted-foreground">
              Prefer email? Write to{" "}
              <Link
                href={`mailto:${REFERRAL_EMAIL}`}
                className="underline underline-offset-4 hover:text-foreground"
              >
                {REFERRAL_EMAIL}
              </Link>
              .
            </p>
          </div>

          <Button
            type="submit"
            className="w-full cursor-pointer  px-6 sm:w-auto"
          >
            Send a referral
          </Button>
        </form>
      </div>
    </section>
  );
}
