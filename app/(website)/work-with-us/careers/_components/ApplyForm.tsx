"use client";

import { Check, ChevronDown, Paperclip, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { CAREERS_EMAIL, type Job, OPEN_POSITIONS } from "@/lib/constant/careers";
import { Squiggle, Sparkle } from "@/app/(website)/_components/Doodles"

const OTHER_OPTION = "__other__";
const MAX_RESUME_MB = 5;

const inputClassName =
  "w-full rounded-2xl border-2 border-[#132B3F]/15 bg-[#FFF4DE] px-4 py-3 text-base text-[#132B3F] outline-none transition-colors placeholder:text-[#132B3F]/35 focus-visible:border-[#132B3F]/50 focus-visible:ring-[3px] focus-visible:ring-[#132B3F]/20";

const labelClassName =
  "text-[0.65rem] font-bold tracking-[0.18em] text-[#132B3F]/70 uppercase";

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
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (selectedJob) {
      setPosition(selectedJob.title);
      setOtherRole("");
    }
  }, [selectedJob]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    if (!file) {
      setResume(null);
      setResumeError(null);
      return;
    }
    if (file.size > MAX_RESUME_MB * 1024 * 1024) {
      setResume(null);
      setResumeError(`File is larger than ${MAX_RESUME_MB} MB.`);
      event.target.value = "";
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

  if (submitted) {
    return (
      <section
        id="apply-form"
        className="border-t border-dashed border-[#132B3F]/20 bg-[#FFF4DE] py-16 md:px-10"
      >
        <ScrollStaggerItem>
          <div className="relative mx-auto max-w-xl overflow-hidden rounded-[2rem] border-2 border-[#132B3F]/10 bg-white p-6 text-center shadow-xl shadow-[#132B3F]/10 sm:p-10">
            <div
              aria-hidden="true"
              className="hero-dots hero-dots--fade absolute inset-0"
            />
            <div className="relative">
              <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#FF8A5C] text-white shadow-md">
                <Check aria-hidden="true" className="size-6" />
              </span>
              <h2 className="mt-5 text-2xl font-black tracking-tight text-[#132B3F]">
                Application received!
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#132B3F]/70">
                Thanks{name ? `, ${name.split(" ")[0]}` : ""} - we&rsquo;ve got
                your application
                {position === OTHER_OPTION
                  ? otherRole
                    ? ` for “${otherRole}”`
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
              <Button
                type="button"
                className="mt-6 cursor-pointer bg-transparent py-2 px-4 text-[#132B3F] hover:-rotate-3 hover:bg-transparent active:scale-95 border-4 border-dashed border-[#FF8A5C] transition-all duration-300"
                onClick={() => {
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
                }}
              >
                Send another application
              </Button>
            </div>
          </div>
        </ScrollStaggerItem>
      </section>
    );
  }

  return (
    <section
      id="apply-form"
      className="border-t border-dashed border-[#132B3F]/20 bg-[#FFF4DE] py-16 md:px-10"
    >
      <ScrollStagger className="mx-auto max-w-3xl">
        <ScrollStaggerItem>
          <p className="inline-flex -rotate-2 items-center rounded-full bg-[#FF8A5C] px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.2em] text-white uppercase shadow-md">
            Apply now
          </p>
          <h2 className="mt-5 text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-black tracking-tight text-[#132B3F]">
            Tell us about yourself
          </h2>
          <Squiggle aria-hidden="true" className="mt-4 w-28 text-[#FF8A5C]" />
          <p className="mt-4 max-w-[62ch] leading-relaxed text-[#132B3F]/75">
            Don&rsquo;t see your role? Choose &ldquo;Other&rdquo; below and tell
            us what you&rsquo;re looking for.
          </p>
        </ScrollStaggerItem>

        {selectedJob && (
          <ScrollStaggerItem>
            <div className="mt-8 flex items-center justify-between gap-3 rounded-2xl border-2 border-dashed border-[#FF8A5C] bg-white px-4 py-3 text-sm">
              <p className="min-w-0 break-words text-[#132B3F]">
                Applying for{" "}
                <span className="font-bold">{selectedJob.title}</span>
              </p>
              <button
                type="button"
                aria-label="Clear selected position"
                onClick={clearSelectedJob}
                className="shrink-0 rounded-full p-1.5 text-[#132B3F]/60 transition-colors hover:text-[#FF8A5C]"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            </div>
          </ScrollStaggerItem>
        )}

        <ScrollStaggerItem y={30}>
          <div className="motion-safe:rotate-0 md:-rotate-1 mt-8 transition-transform duration-300 ease-out focus-within:rotate-0">
            <div className="relative overflow-hidden rounded-[2rem] border-2 border-[#132B3F]/10 bg-white p-6 shadow-xl shadow-[#132B3F]/10 sm:p-10">
              <div
                aria-hidden="true"
                className="hero-dots hero-dots--fade absolute inset-0"
              />

              <form
                onSubmit={handleSubmit}
                className="relative grid gap-5"
              >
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

                <div>
                  <label htmlFor="apply-position" className={labelClassName}>
                    Position <span className={asteriskClassName}>*</span>
                  </label>
                  <div className="relative mt-2">
                    <select
                      id="apply-position"
                      required
                      value={position}
                      onChange={(event) => setPosition(event.target.value)}
                      className={`${inputClassName} appearance-none pr-10`}
                    >
                      <option value="" disabled>
                        Select a position
                      </option>
                      {OPEN_POSITIONS.map((job) => (
                        <option key={job.id} value={job.title}>
                          {job.title}
                        </option>
                      ))}
                      <option value={OTHER_OPTION}>
                        Other - not in the list above
                      </option>
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-[#132B3F]/50"
                    />
                  </div>
                </div>

                {position === OTHER_OPTION && (
                  <div>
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
                  <span className={labelClassName}>
                    CV / Resume{" "}
                    <span className="font-normal text-[#132B3F]/45">
                      (PDF, DOC, DOCX - max {MAX_RESUME_MB} MB)
                    </span>
                  </span>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    onChange={handleFileChange}
                    className="sr-only"
                    aria-label="Upload CV or resume"
                  />
                  <div className="mt-2 flex items-center gap-3 rounded-2xl border-2 border-dashed border-[#132B3F]/25 bg-[#FFF4DE] px-4 py-3.5 text-sm text-[#132B3F] transition-colors hover:border-[#FF8A5C]/60 focus-within:border-[#132B3F]/50">
                    <Paperclip
                      aria-hidden="true"
                      className="size-4 shrink-0 text-[#132B3F]/50"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="min-w-0 flex-1 cursor-pointer truncate text-left"
                    >
                      {resume ? (
                        <span className="font-medium">{resume.name}</span>
                      ) : (
                        <span className="text-[#132B3F]/45">
                          Click to upload your CV or resume
                        </span>
                      )}
                    </button>
                    {resume && (
                      <button
                        type="button"
                        aria-label="Remove uploaded resume"
                        onClick={() => {
                          setResume(null);
                          if (fileInputRef.current) fileInputRef.current.value = "";
                        }}
                        className="-m-1.5 shrink-0 cursor-pointer rounded-full p-1.5 text-[#132B3F]/60 transition-colors hover:text-[#FF8A5C]"
                      >
                        <X aria-hidden="true" className="size-4" />
                      </button>
                    )}
                  </div>
                  {resumeError && (
                    <p className="mt-1.5 text-xs text-[#FF8A5C]">
                      {resumeError}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <Button
                    type="submit"
                    className="h-12 flex-1 cursor-pointer bg-[#132B3F] px-8 text-sm font-bold tracking-[0.14em] text-[#FFF4DE] uppercase shadow-lg transition-colors hover:bg-[#FF8A5C] sm:flex-none"
                  >
                    Submit application
                  </Button>

                  <Sparkle
                    aria-hidden="true"
                    className="doodle-drift ml-auto hidden size-4 text-[#FF8A5C]/70 sm:block"
                  />
                </div>
              </form>
            </div>
          </div>
        </ScrollStaggerItem>
      </ScrollStagger>
    </section>
  );
}
