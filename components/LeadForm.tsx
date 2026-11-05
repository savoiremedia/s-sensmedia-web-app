"use client";

import { Check, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Sparkle } from "@/app/(website)/_components/Doodles";
import { Button } from "@/components/ui/button";
import {
  CONTACT_EMAIL,
  RESPONSE_TIME,
  SUBJECT_OPTIONS,
} from "@/lib/constant/contact";
import { SERVICE_OPTIONS } from "@/lib/constant/leads";
import { type LeadSource, submitLead } from "@/lib/lead";

const inputClassName =
  "w-full rounded-2xl border-2 border-[#132B3F]/15 bg-[#FFF4DE] px-4 py-3 text-base text-[#132B3F] outline-none transition-colors placeholder:text-[#132B3F]/35 focus-visible:border-[#132B3F]/50 focus-visible:ring-[3px] ";

const labelClassName =
  "text-[0.65rem] font-bold tracking-[0.18em] text-[#132B3F]/70 uppercase";

const asteriskClassName = "text-[#FF8A5C]";


function MultiSelect({
  id,
  label,
  options,
  selected,
  onChange,
  open,
  setOpen,
}: {
  id: string;
  label: string;
  options: string[];
  selected: string[];
  onChange: (value: string) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, setOpen]);

  return (
    <div ref={containerRef} className="relative mt-2">
      <button
        id={id}
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={`${inputClassName} flex cursor-pointer items-center justify-between text-left`}
      >
        <span
          className={
            selected.length
              ? "truncate text-[#132B3F]"
              : "truncate text-[#132B3F]/35"
          }
        >
          {selected.length === 0
            ? label
            : selected.length <= 2
              ? selected.join(", ")
              : `${selected.length} services selected`}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`size-4 shrink-0 text-[#132B3F]/50 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute top-full left-0 z-30 mt-1 max-h-56 w-full overflow-y-auto rounded-2xl border-2 border-[#132B3F]/15 bg-white p-1.5 shadow-xl shadow-[#132B3F]/15">
          {options.map((option) => {
            const checked = selected.includes(option);
            return (
              <label
                key={option}
                className={`flex cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-sm transition-colors ${
                  checked
                    ? "bg-[#FF8A5C]/15 text-[#FF8A5C]"
                    : "text-[#132B3F] hover:bg-[#FFF4DE]"
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onChange(option)}
                  className="size-4 rounded border-[#132B3F]/40 text-[#FF8A5C] accent-[#FF8A5C] focus-visible:ring-2 focus-visible:ring-[#FF8A5C]/50"
                />
                {option}
              </label>
            );
          })}
        </div>
      )}
    </div>
  );
}


export default function LeadForm({ source }: { source: LeadSource }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [services, setServices] = useState<string[]>([]);
  const [servicesError, setServicesError] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (value: string) => {
    setServicesError(false);
    setServices((prev) =>
      prev.includes(value) ? prev.filter((s) => s !== value) : [...prev, value],
    );
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (services.length === 0) {
      setServicesError(true);
      return;
    }
    setServicesError(false);
    await submitLead(source, {
      name,
      email,
      phone,
      subject,
      message,
      services,
    });
    setSubmitted(true);
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setPhone("");
    setSubject("");
    setMessage("");
    setServices([]);
    setServicesError(false);
    setServicesOpen(false);
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="relative flex min-h-80 flex-col items-center justify-center text-center">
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
          className="mt-6 cursor-pointer hover:bg-transparent py-2 px-4 bg-transparent hover:-rotate-3 active:scale-95 transition-all duration-300 text-[#132B3F] border-4 border-dashed border-[#FF8A5C]"
          onClick={resetForm}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="lead-name" className={labelClassName}>
          Full name <span className={asteriskClassName}>*</span>
        </label>
        <input
          id="lead-name"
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
        <label htmlFor="lead-email" className={labelClassName}>
          Email <span className={asteriskClassName}>*</span>
        </label>
        <input
          id="lead-email"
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
        <label htmlFor="lead-phone" className={labelClassName}>
          Phone
        </label>
        <input
          id="lead-phone"
          type="tel"
          autoComplete="tel"
          placeholder="+91"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          className={`${inputClassName} mt-2`}
        />
      </div>
      <div>
        <label htmlFor="lead-subject" className={labelClassName}>
          What is this about? <span className={asteriskClassName}>*</span>
        </label>
        <div className="relative mt-2">
          <select
            id="lead-subject"
            required
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            className={`${inputClassName} appearance-none pr-10`}
          >
            <option value="" disabled className="bg-background text-foreground">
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
        <label htmlFor="lead-services" className={labelClassName}>
          Which services do you need?{" "}
          <span className={asteriskClassName}>*</span>
        </label>
        <MultiSelect
          id="lead-services"
          label="Select services"
          options={SERVICE_OPTIONS}
          selected={services}
          onChange={toggleService}
          open={servicesOpen}
          setOpen={setServicesOpen}
        />
        {servicesError && (
          <p className="mt-1 text-xs text-[#FF8A5C]/80">
            Please select at least one service.
          </p>
        )}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="lead-message" className={labelClassName}>
          Message <span className={asteriskClassName}>*</span>
        </label>
        <textarea
          id="lead-message"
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
  );
}
