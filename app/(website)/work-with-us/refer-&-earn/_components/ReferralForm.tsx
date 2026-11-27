"use client";

import { Check, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Sparkle, Squiggle } from "@/app/(website)/_components/Doodles";
import { Button } from "@/components/ui/button";
import {
  COMMISSION_LABEL,
  COMMISSION_RATE,
  REFERRAL_EMAIL,
  SERVICE_OPTIONS,
} from "@/lib/constant/refer";
import { submitLead } from "@/lib/lead";

const inputClassName =
  "w-full rounded-2xl border-2 border-[#132B3F]/15 bg-[#FFF4DE] px-4 py-3 text-base text-[#132B3F] outline-none transition-colors placeholder:text-[#132B3F]/35 focus-visible:border-[#132B3F]/50 focus-visible:ring-[3px] focus-visible:ring-[#132B3F]/20";

const labelClassName =
  "text-[0.65rem] font-bold tracking-[0.18em] text-[#132B3F]/70 uppercase";

const asteriskClassName = "text-[#FF8A5C]";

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

  const commission = budget ? Number(budget) * COMMISSION_RATE : 0;
  const budgetDisplay = budget
    ? digitGroupFormatter.format(Number(budget))
    : "";

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await submitLead("refer", {
      refer: {
        yourName,
        yourEmail,
        yourPhone,
        theirName,
        theirCompany,
        theirContact,
        service,
        budget,
      },
    });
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
        className="border-t border-dashed border-[#132B3F]/20 md:bg-[#FFF4DE] py-16 md:px-10 md:py-24"
      >
        <div className="relative overflow-hidden rounded-[2rem] border-2 border-[#132B3F]/10 bg-white p-6 text-center shadow-xl shadow-[#132B3F]/10 sm:p-10">
          <div
            aria-hidden="true"
            className="hero-dots hero-dots--fade absolute inset-0"
          />
          <div className="relative flex min-h-96 flex-col items-center justify-center text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md">
              <Check aria-hidden="true" className="size-6" />
            </span>
            <h2 className="mt-5 text-2xl font-semibold tracking-tight text-[#132B3F]">
              Referral sent.
            </h2>
            <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-[#132B3F]/70">
              Thanks{yourName ? `, ${yourName.split(" ")[0]}` : ""} -
              we&rsquo;ve got your referral
              {theirName ? ` for ${theirName}` : ""}. We&rsquo;ll get in touch
              with them within a working day and confirm your {COMMISSION_LABEL}{" "}
              payout once they sign.
            </p>
            <p className="mt-4 text-xs text-[#132B3F]/50">
              In a hurry? Email us directly at{" "}
              <p className="underline underline-offset-4 text-[#132B3F]">
                {REFERRAL_EMAIL}
              </p>
              .
            </p>
            <Button
              type="button"
              className="mt-6 cursor-pointer bg-transparent py-2 px-4 text-[#132B3F] hover:-rotate-3 active:scale-95 transition-all duration-300 border-4 border-dashed border-[#FF8A5C]"
              onClick={resetForm}
            >
              Send another referral
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="referral-form"
      className="border-t border-dashed border-[#132B3F]/20 md:bg-[#FFF4DE] py-16 md:px-10 md:py-24"
    >
      <div className="relative overflow-hidden rounded-[2rem] border-2 border-[#132B3F]/10 bg-white p-6 shadow-xl shadow-[#132B3F]/10 sm:p-10">
        <div
          aria-hidden="true"
          className="hero-dots hero-dots--fade absolute inset-0"
        />

        <div className="relative">
          <h2 className="text-[clamp(1.75rem,3vw,2.25rem)] leading-tight font-black tracking-tight text-[#132B3F]">
            Send a referral
          </h2>
          <Squiggle aria-hidden="true" className="mt-3 w-32 text-[#FF8A5C]" />
          <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-[#132B3F]/70 md:text-base">
            Tell us who they are and how to reach them. Fields marked{" "}
            <span className={asteriskClassName}>*</span> are required.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 grid gap-5 sm:grid-cols-2"
          >
            <div>
              <label htmlFor="referral-name" className={labelClassName}>
                Full name <span className={asteriskClassName}>*</span>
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
              <label htmlFor="referral-email" className={labelClassName}>
                Email <span className={asteriskClassName}>*</span>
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
              <label htmlFor="referral-phone" className={labelClassName}>
                Phone <span className={asteriskClassName}>*</span>
              </label>
              <input
                id="referral-phone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="+91"
                value={yourPhone}
                onChange={(event) => setYourPhone(event.target.value)}
                className={`${inputClassName} mt-2`}
              />
            </div>

            <div className="grid gap-5 border-t border-dashed border-[#132B3F]/15 pt-5 sm:col-span-2">
              <h3 className="text-[0.65rem] font-extrabold tracking-[0.2em] text-[#132B3F] uppercase">
                Who you&rsquo;re referring
              </h3>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="referral-their-name"
                    className={labelClassName}
                  >
                    Their name <span className={asteriskClassName}>*</span>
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
                    className={labelClassName}
                  >
                    Company / brand <span className={asteriskClassName}>*</span>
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
                    className={labelClassName}
                  >
                    Their email or phone{" "}
                    <span className={asteriskClassName}>*</span>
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
                  <label htmlFor="referral-service" className={labelClassName}>
                    What do they need?{" "}
                    <span className={asteriskClassName}>*</span>
                  </label>
                  <div className="relative mt-2">
                    <select
                      id="referral-service"
                      required
                      value={service}
                      onChange={(event) => setService(event.target.value)}
                      className={`${inputClassName} appearance-none pr-10`}
                    >
                      <option
                        value=""
                        disabled
                        className="bg-background text-foreground"
                      >
                        Select one
                      </option>
                      {SERVICE_OPTIONS.map((option) => (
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
                  <label htmlFor="referral-budget" className={labelClassName}>
                    Roughly, what do they want to spend?{" "}
                    <span className="font-normal normal-case tracking-normal text-[#132B3F]/50">
                      (optional)
                    </span>
                  </label>
                  <div className="relative mt-2">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-sm text-[#132B3F]/45"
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
                    className="mt-2 block text-sm text-[#132B3F]/60"
                  >
                    {commission > 0 ? (
                      <>
                        You&rsquo;d earn{" "}
                        <span className="font-black text-[#132B3F]">
                          {currencyFormatter.format(commission)}
                        </span>{" "}
                        from this referral.
                      </>
                    ) : (
                      <>
                        Enter an estimated budget to see what you&rsquo;d earn.
                      </>
                    )}
                  </output>
                </div>
              </div>
            </div>

            <div className="grid gap-2 border-t border-dashed border-[#132B3F]/15 pt-5 sm:col-span-2">
              <p className="text-sm leading-relaxed text-[#132B3F]/70">
                You earn {COMMISSION_LABEL} of the first project they book with
                us. We confirm the exact payout once they sign.
              </p>
              <p className="text-xs text-[#132B3F]/50">
                Prefer email? Write to{" "}
                <span className="underline underline-offset-4 text-[#132B3F]">
                  {REFERRAL_EMAIL}
                </span>
                .
              </p>
            </div>

            <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
              <Button
                type="submit"
                className="h-12 flex-1 cursor-pointer bg-[#132B3F] px-8 text-sm font-bold tracking-[0.14em] text-[#FFF4DE] uppercase shadow-lg transition-colors hover:bg-[#FF8A5C] sm:flex-none"
              >
                Send a referral
              </Button>

              <Sparkle
                aria-hidden="true"
                className="doodle-drift ml-auto hidden size-4 text-[#FF8A5C]/70 sm:block"
              />
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
