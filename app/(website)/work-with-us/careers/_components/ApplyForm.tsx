"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import {
  CAREERS_EMAIL,
  type Job,
  OPEN_POSITIONS,
} from "@/lib/constant/careers";
import { Sparkle, Squiggle } from "@/app/(website)/_components/Doodles";
import PositionPicker, { OTHER_OPTION } from "./PositionPicker";
import ResumeDrop from "./ResumeDrop";
import SealBadge from "./SealBadge";

const MAX_RESUME_MB = 5;

const STEPS = [
  {
    title: "You send it",
    description: "Form, resume, portfolio link. Two minutes, tops.",
  },
  {
    title: "We read it",
    description: "A human on the team replies within a week.",
  },
  {
    title: "We talk",
    description: "A 30-minute call, then a small paid trial task.",
  },
];

const inputClassName =
  "w-full rounded-2xl border-2 border-[#132B3F]/15 bg-[#FFF4DE] px-4 py-3 text-base text-[#132B3F] outline-none transition-colors placeholder:text-[#132B3F]/35 focus-visible:border-[#132B3F]/50 focus-visible:ring-[3px] focus-visible:ring-[#132B3F]/20";

const labelClassName =
  "text-[0.65rem] font-bold tracking-[0.18em] text-[#132B3F]/70 uppercase";

const legendClassName =
  "mb-5 flex w-full items-center gap-3 text-[0.65rem] font-extrabold tracking-[0.2em] text-[#132B3F] uppercase";

const asteriskClassName = "text-[#FF8A5C]";

export default function ApplyForm({
  selectedJob,
  onClear,
}: {
  selectedJob: Job | null;
  onClear: () => void;
}) {
  const [position, setPosition] = useState("");
  const [otherRole, setOtherRole] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [portfolio, setPortfolio] = useState("");
  const [message, setMessage] = useState("");
  const [resume, setResume] = useState<File | null>(null);
  const [resumeError, setResumeError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const successRef = useRef<HTMLHeadingElement>(null);

  // Keep the position picker in sync when "Apply" is clicked on a role row,
  // then hand focus to the selected chip so keyboard users land in the right place.
  useEffect(() => {
    if (!selectedJob) return;

    setPosition(selectedJob.title);
    setOtherRole("");

    const frame = requestAnimationFrame(() => {
      document.getElementById(`position-${selectedJob.id}`)?.focus({
        preventScroll: true,
      });
    });

    return () => cancelAnimationFrame(frame);
  }, [selectedJob]);

  useEffect(() => {
    if (submitted) successRef.current?.focus();
  }, [submitted]);

  const handleResume = (file: File | null) => {
    if (!file) {
      setResume(null);
      setResumeError(null);
      return;
    }
    if (file.size > MAX_RESUME_MB * 1024 * 1024) {
      setResume(null);
      setResumeError(`That file is larger than ${MAX_RESUME_MB} MB.`);
      return;
    }
    setResume(file);
    setResumeError(null);
  };

  const clearSelectedJob = () => {
    onClear();
    setPosition("");
    setOtherRole("");
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // TODO: send form data + resume to your backend or email service
    // (e.g. a server action, Formspree, or an API route) - for now this
    // only shows a confirmation state.
    setSubmitted(true);
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setPhone("");
    setPortfolio("");
    setMessage("");
    setResume(null);
    setResumeError(null);
    setPosition("");
    setOtherRole("");
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <section
        id="apply-form"
        className="border-t border-dashed border-[#132B3F]/20 md:bg-[#FFF4DE] py-16 md:px-10 md:py-24"
      >
        <Reveal>
          <div
            role="status"
            className="relative mx-auto max-w-xl overflow-hidden rounded-[2rem] border-2 border-[#132B3F]/10 bg-white p-6 text-center shadow-xl shadow-[#132B3F]/10 sm:p-10"
          >
            <div
              aria-hidden="true"
              className="hero-dots hero-dots--fade absolute inset-0"
            />
            <div className="relative">
              <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#FF8A5C] text-white shadow-md">
                <Check aria-hidden="true" className="size-6" />
              </span>
              <h2
                ref={successRef}
                tabIndex={-1}
                className="mt-5 text-2xl font-black tracking-tight text-[#132B3F] outline-none"
              >
                Application received!
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#132B3F]/70">
                Thanks{name ? `, ${name.split(" ")[0]}` : ""} - we&rsquo;ve got
                your application
                {position === OTHER_OPTION
                  ? otherRole
                    ? ` for \u201C${otherRole}\u201D`
                    : ""
                  : position
                    ? ` for ${position}`
                    : ""}
                . We&rsquo;ll review it and get back to you by email.
              </p>
              <p className="mt-4 text-xs text-[#132B3F]/50">
                In a hurry? Email your resume directly to{" "}
                <Link
                  href={`mailto:${CAREERS_EMAIL}`}
                  className="rounded-sm underline underline-offset-4 hover:text-[#132B3F]"
                >
                  {CAREERS_EMAIL}
                </Link>
                .
              </p>
              <button
                type="button"
                className="mt-6 cursor-pointer border-4 border-dashed border-[#FF8A5C] bg-transparent px-5 py-2.5 text-sm font-bold text-[#132B3F] transition-all duration-300 hover:-rotate-3 active:scale-95"
                onClick={resetForm}
              >
                Send another application
              </button>
            </div>
          </div>
        </Reveal>
      </section>
    );
  }

  return (
    <section
      id="apply-form"
      className="relative overflow-hidden border-t border-dashed border-[#132B3F]/20 md:bg-[#FFF4DE] py-16 md:px-10 md:py-24"
    >
      <SealBadge
        id="careers-apply-seal"
        words="Apply now •"
        size="size-28"
        duration={20}
        reverse
        className="-bottom-8 -left-8 hidden md:block"
      />

      <div className="relative mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:col-span-4">
          <p className="inline-flex -rotate-2 items-center rounded-full bg-[#FF8A5C] px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.2em] text-white uppercase shadow-md">
            Apply now
          </p>

          <h2 className="mt-5 text-[clamp(1.875rem,4vw,3rem)] leading-[1.08] font-black tracking-tight text-[#132B3F]">
            Tell us about
            <span className="block text-[#FF8A5C]">yourself.</span>
          </h2>
          <Squiggle aria-hidden="true" className="mt-5 w-28 text-[#FF8A5C]" />

          <p className="mt-5 leading-relaxed text-[#132B3F]/75">
            Don&rsquo;t see your role? Pick &ldquo;Something else&rdquo; and tell
            us what you&rsquo;re looking for.
          </p>

          <ol className="mt-9 border-t border-[#132B3F]/15">
            {STEPS.map((step, index) => (
              <li
                key={step.title}
                className="flex items-start gap-4 border-b border-[#132B3F]/15 py-4"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5  shrink-0 text-base leading-none font-black tabular-nums text-[#FF8A5C]"
                >
                  {index + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-black tracking-tight text-[#132B3F]">
                    {step.title}
                  </p>
                  <p className="mt-0.5 text-sm leading-relaxed text-[#132B3F]/65">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-5 text-xs leading-relaxed text-[#132B3F]/55">
            Prefer email? Send everything to{" "}
            <Link
              href={`mailto:${CAREERS_EMAIL}`}
              className="rounded-sm underline underline-offset-4 transition-colors hover:text-[#132B3F]"
            >
              {CAREERS_EMAIL}
            </Link>
            .
          </p>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-8">
          <div className="relative overflow-hidden rounded-[2rem] border-2 border-[#132B3F]/10 bg-white p-6 shadow-xl shadow-[#132B3F]/10 sm:p-10">
            <div
              aria-hidden="true"
              className="hero-dots hero-dots--fade absolute inset-0"
            />

            <p role="status" className="sr-only">
              {selectedJob ? `Applying for ${selectedJob.title}.` : ""}
            </p>

            {selectedJob && (
              <div className="relative mb-6 flex items-center justify-between gap-3 rounded-2xl border-2 border-dashed border-[#FF8A5C] bg-[#FFF4DE] px-4 py-3 text-sm">
                <p className="min-w-0 wrap-break-word text-[#132B3F]">
                  Applying for{" "}
                  <span className="font-bold">{selectedJob.title}</span>
                </p>
                <button
                  type="button"
                  aria-label="Clear selected position"
                  onClick={clearSelectedJob}
                  className="shrink-0 cursor-pointer rounded-full px-2 py-0.5 text-[0.6rem] font-bold tracking-[0.12em] text-[#132B3F]/60 uppercase transition-colors hover:text-[#FF8A5C] focus-visible:ring-[3px] focus-visible:ring-[#FF8A5C]/40 outline-none"
                >
                  Clear
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="relative grid gap-8">
              <div role="group" aria-labelledby="apply-about-label">
                <p id="apply-about-label" className={legendClassName}>
                
                  About you
                  <span
                    aria-hidden="true"
                    className="hidden h-px flex-1 bg-[#132B3F]/15 sm:block"
                  />
                </p>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="apply-name" className={labelClassName}>
                      Full name <span className={asteriskClassName}>*</span>
                    </label>
                    <input
                      id="apply-name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Jane Doe"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      className={`${inputClassName} mt-2`}
                    />
                  </div>
                  <div>
                    <label htmlFor="apply-email" className={labelClassName}>
                      Email <span className={asteriskClassName}>*</span>
                    </label>
                    <input
                      id="apply-email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      className={`${inputClassName} mt-2`}
                    />
                  </div>
                  <div>
                    <label htmlFor="apply-phone" className={labelClassName}>
                      Phone
                    </label>
                    <input
                      id="apply-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      className={`${inputClassName} mt-2`}
                    />
                  </div>
                  <div>
                    <label htmlFor="apply-portfolio" className={labelClassName}>
                      Portfolio / LinkedIn{" "}
                      <span className="font-normal text-[#132B3F]/45">
                        (optional)
                      </span>
                    </label>
                    <input
                      id="apply-portfolio"
                      type="url"
                      placeholder="https://"
                      value={portfolio}
                      onChange={(event) => setPortfolio(event.target.value)}
                      className={`${inputClassName} mt-2`}
                    />
                  </div>
                </div>
              </div>

              <div
                role="group"
                aria-labelledby="apply-position-label"
                className="border-t border-dashed border-[#132B3F]/15 pt-6"
              >
                <p id="apply-position-label" className={legendClassName}>
                 
                  The role
                  <span className={asteriskClassName}>*</span>
                  <span
                    aria-hidden="true"
                    className="hidden h-px flex-1 bg-[#132B3F]/15 sm:block"
                  />
                </p>

                <PositionPicker
                  value={position}
                  onChange={setPosition}
                  labelledBy="apply-position-label"
                />

                {position === OTHER_OPTION && (
                  <div className="mt-4">
                    <label htmlFor="apply-other-role" className={labelClassName}>
                      What role are you looking for?{" "}
                      <span className={asteriskClassName}>*</span>
                    </label>
                    <input
                      id="apply-other-role"
                      type="text"
                      required
                      placeholder="e.g. Video Editor, Account Manager…"
                      value={otherRole}
                      onChange={(event) => setOtherRole(event.target.value)}
                      className={`${inputClassName} mt-2`}
                    />
                  </div>
                )}
              </div>

              <div
                role="group"
                aria-labelledby="apply-story-label"
                className="border-t border-dashed border-[#132B3F]/15 pt-6"
              >
                <p id="apply-story-label" className={legendClassName}>

                  Your story
                  <span
                    aria-hidden="true"
                    className="hidden h-px flex-1 bg-[#132B3F]/15 sm:block"
                  />
                </p>

                <div className="grid gap-5">
                  <div>
                    <label htmlFor="apply-message" className={labelClassName}>
                      Why you&rsquo;d be a great fit{" "}
                      <span className="font-normal text-[#132B3F]/45">
                        (optional)
                      </span>
                    </label>
                    <textarea
                      id="apply-message"
                      rows={4}
                      placeholder="Tell us about your work, experience, or anything else…"
                      value={message}
                      onChange={(event) => setMessage(event.target.value)}
                      className={`${inputClassName} mt-2 resize-y`}
                    />
                  </div>

                  <div>
                    <span className={labelClassName}>CV / Resume</span>
                    <ResumeDrop
                      file={resume}
                      error={resumeError}
                      onSelect={handleResume}
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 border-t border-dashed border-[#132B3F]/15 pt-5">
                <Button
                  type="submit"
                  className="h-12 cursor-pointer bg-[#132B3F] px-8 text-sm font-bold tracking-[0.14em] text-[#FFF4DE] uppercase shadow-lg transition-colors hover:bg-[#FF8A5C]"
                >
                  Submit application
                </Button>

                <p className="text-xs leading-relaxed text-[#132B3F]/50">
                  We reply to every application within a week.
                </p>

                <Sparkle
                  aria-hidden="true"
                  className="doodle-drift ml-auto hidden size-4 text-[#FF8A5C]/70 sm:block"
                />
              </div>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
