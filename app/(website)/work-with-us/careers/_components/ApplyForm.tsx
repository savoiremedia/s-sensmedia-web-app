"use client";

import { Check, ChevronDown, Paperclip, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import {
  CAREERS_EMAIL,
  type Job,
  OPEN_POSITIONS,
} from "@/lib/constant/careers";

const OTHER_OPTION = "__other__";
const MAX_RESUME_MB = 5;

const inputClassName =
  "w-full rounded-2xl border border-border bg-background px-4 py-3 text-base outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:py-2.5 sm:text-sm";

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

  // Keep the position select in sync when "Apply" is clicked on a job card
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
      <section id="apply-form" className="border-t bg-muted/30  py-16 md:px-10">
        <Reveal>
          <div className="mx-auto max-w-xl rounded-3xl border border-border bg-background p-6 text-center sm:p-10">
            <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-foreground text-background">
              <Check aria-hidden="true" className="size-6" />
            </span>
            <h2 className="mt-5 text-2xl font-semibold tracking-tight">
              Application received!
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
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
            <p className="mt-4 text-xs text-muted-foreground">
              In a hurry? Email your resume directly to{" "}
              <Link
                href={`mailto:${CAREERS_EMAIL}`}
                className="underline underline-offset-4 hover:text-foreground"
              >
                {CAREERS_EMAIL}
              </Link>
              .
            </p>
          </div>
        </Reveal>
      </section>
    );
  }

  return (
    <section
      id="apply-form"
      className="border-t sm:bg-muted/30  py-16 sm:px-10"
    >
      <div className="mx-auto max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-muted-foreground">
          Apply now
        </p>
        <h2 className="mt-3 text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          Tell us about yourself
        </h2>
        <p className="mt-3 text-muted-foreground">
          Don&rsquo;t see your role? Choose &ldquo;Other&rdquo; below and tell
          us what you&rsquo;re looking for.
        </p>

        {selectedJob && (
          <div className="mt-8 flex items-center justify-between gap-3 rounded-2xl border border-border bg-background px-4 py-3 text-sm">
            <p className="min-w-0 break-words">
              Applying for{" "}
              <span className="font-semibold">{selectedJob.title}</span>
            </p>
            <button
              type="button"
              aria-label="Clear selected position"
              onClick={clearSelectedJob}
              className="shrink-0 rounded-full p-1.5 text-muted-foreground transition-colors hover:text-foreground"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="apply-name" className="text-sm font-medium">
                Full name <span className="text-destructive">*</span>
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
              <label htmlFor="apply-email" className="text-sm font-medium">
                Email <span className="text-destructive">*</span>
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
              <label htmlFor="apply-phone" className="text-sm font-medium">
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
              <label htmlFor="apply-portfolio" className="text-sm font-medium">
                Portfolio / LinkedIn{" "}
                <span className="font-normal text-muted-foreground">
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
            <label htmlFor="apply-position" className="text-sm font-medium">
              Position <span className="text-destructive">*</span>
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
                className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted-foreground"
              />
            </div>
          </div>

          {position === OTHER_OPTION && (
            <div>
              <label htmlFor="apply-other-role" className="text-sm font-medium">
                What role are you looking for?{" "}
                <span className="text-destructive">*</span>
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
            <label htmlFor="apply-message" className="text-sm font-medium">
              Why you&rsquo;d be a great fit{" "}
              <span className="font-normal text-muted-foreground">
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
            <span className="text-sm font-medium">
              CV / Resume{" "}
              <span className="font-normal text-muted-foreground">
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
            <div className="mt-2 flex items-center gap-3 rounded-2xl border border-dashed border-border bg-background px-4 py-3.5 text-sm transition-colors focus-within:border-ring/50 hover:border-ring/50">
              <Paperclip
                aria-hidden="true"
                className="size-4 shrink-0 text-muted-foreground"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="min-w-0 flex-1 truncate text-left"
              >
                {resume ? (
                  resume.name
                ) : (
                  <span className="text-muted-foreground">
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
                  className="-m-1.5 shrink-0 rounded-full p-1.5 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <X aria-hidden="true" className="size-4" />
                </button>
              )}
            </div>
            {resumeError && (
              <p className="mt-1.5 text-xs text-destructive">{resumeError}</p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full justify-self-stretch px-6 sm:w-auto sm:justify-self-start"
          >
            Submit application
          </Button>
        </form>
      </div>
    </section>
  );
}
