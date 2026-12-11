"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowRightIcon } from "@/components/icons";
import { submitApplication } from "./actions";
import { experienceOptions, maxResumeBytes, positionTitle, resumeErrorMessage, resumeExtension } from "./application";

const positions = [
  {
    title: positionTitle,
    description: "Fresher to 1 year of experience. Knowledge of manual testing, web and mobile testing, API testing, and bug reporting.",
    icon: "M16 16l5 5M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z",
    featured: true,
  },
];

const inputClass = "w-full rounded-lg border border-[#c9d3e3] bg-white px-3.5 py-2.5 text-sm font-normal text-[#14213b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0648db]";
const underlineClass = "mt-3 h-1 w-16 rounded-full bg-[#0748de]";

function Icon({ path, className }: { path: string; className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={path} />
    </svg>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: ReactNode }) {
  return (
    <label className="grid gap-1.5 text-sm font-semibold">
      <span>{label}{required && <span aria-hidden="true" className="ml-1 text-red-700">*</span>}</span>
      {children}
    </label>
  );
}

export default function CareersOpenings() {
  const [position, setPosition] = useState("");
  const [resume, setResume] = useState<File>();
  const [resumeError, setResumeError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const positionInput = useRef<HTMLSelectElement>(null);

  function selectResume(file?: File) {
    if (file && (!resumeExtension(file) || !file.size || file.size > maxResumeBytes)) {
      setResume(undefined);
      setResumeError(resumeErrorMessage);
      return;
    }
    setResume(file);
    setResumeError("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setSubmitted(false);
    setSubmitError("");
    if (!resume) {
      setResumeError(resumeErrorMessage);
      return;
    }

    const form = event.currentTarget;
    const data = new FormData(form);
    data.set("resume", resume);
    setPending(true);

    try {
      const result = await submitApplication(data);
      if (result.error) {
        setSubmitError(result.error);
        return;
      }
      form.reset();
      setPosition("");
      setResume(undefined);
      setSubmitted(true);
    } catch {
      setSubmitError("We couldn't send your application. Please try again later.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="mx-auto grid max-w-[1440px] items-start gap-10 px-6 py-12 sm:px-10 lg:grid-cols-[1.35fr_1fr] lg:px-14 lg:py-14">
      <section aria-labelledby="open-positions">
        <h2 id="open-positions" className="text-4xl font-bold tracking-tight lg:text-[2.65rem]">Open Positions</h2>
        <div className={underlineClass} />
        <ul className="mt-8 grid gap-4">
          {positions.map((job) => (
            <li key={job.title}>
              <button
                type="button"
                aria-label={`Apply for ${job.title}`}
                disabled={pending}
                onClick={() => {
                  setPosition(job.title);
                  positionInput.current?.focus();
                }}
                className="group relative flex w-full items-start gap-3 rounded-2xl border border-[#d2dff6] bg-white/70 p-4 text-left transition-colors hover:border-[#7ca6ee] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0648db] sm:gap-5 sm:p-6"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#e3edff] text-[#0648db] sm:size-[68px]">
                  <Icon path={job.icon} className="size-7 sm:size-9" />
                </span>
                <span className="min-w-0 grow">
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="text-xl leading-tight font-bold tracking-tight sm:text-2xl">{job.title}</span>
                    {job.featured && <span className="rounded-full bg-[#0754db] px-3 py-1 text-xs font-semibold text-white">Featured</span>}
                  </span>
                  <span className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[#25314d]">
                    <span className="flex items-center gap-1.5">
                      <Icon path="M3 8h18v12H3zM8 8V5h8v3M3 12h18" className="size-4" />
                      Full-time
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Icon path="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0ZM14 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z" className="size-4" />
                      On-site (India)
                    </span>
                  </span>
                  <span className="mt-2 block text-sm leading-relaxed text-[#25314d] sm:text-base">{job.description}</span>
                </span>
                <span className="grid size-8 shrink-0 self-center place-items-center rounded-full bg-[#e7efff] text-[#0648db] group-hover:bg-[#dbe8ff]">
                  <ArrowRightIcon className="size-4" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section id="apply" aria-labelledby="application-heading" className="scroll-mt-28 rounded-2xl border border-[#d2dff6] bg-gradient-to-br from-white to-[#f1f5fc] p-5 shadow-sm sm:p-7">
        <h2 id="application-heading" className="text-3xl font-bold tracking-tight">Apply for a Position</h2>
        <div className={underlineClass} />
        <form className="mt-5" onSubmit={handleSubmit}>
          <fieldset disabled={pending} className="grid min-w-0 gap-3.5">
            <Field label="Full Name" required>
              <input className={inputClass} name="fullName" autoComplete="name" placeholder="Enter your full name" maxLength={100} required />
            </Field>
            <Field label="Email Address" required>
              <input className={inputClass} type="email" name="email" autoComplete="email" placeholder="Enter your email address" maxLength={254} required />
            </Field>
            <Field label="Phone Number" required>
              <span className="flex gap-2">
                <span className="grid shrink-0 place-items-center rounded-lg border border-[#c9d3e3] bg-white px-3 font-medium">+91</span>
                <input className={inputClass} type="tel" name="phone" autoComplete="tel-national" placeholder="Enter your 10-digit phone number" maxLength={20} required />
              </span>
            </Field>
            <Field label="Position Applying For" required>
              <select ref={positionInput} className={inputClass} name="position" value={position} onChange={(event) => setPosition(event.target.value)} required>
                <option value="">Select a position</option>
                {positions.map(({ title }) => <option key={title}>{title}</option>)}
              </select>
            </Field>
            <Field label="Experience">
              <select className={inputClass} name="experience" defaultValue="">
                <option value="">Select experience</option>
                {experienceOptions.map((option) => <option key={option}>{option}</option>)}
              </select>
            </Field>
            <div>
              <span className="text-sm font-semibold">Upload CV <span className="text-red-700">*</span></span>
              <label
                className="relative mt-1.5 grid cursor-pointer justify-items-center gap-2 rounded-xl border border-dashed border-[#91a9d1] bg-[#f2f6fe] px-4 py-5 text-center text-sm focus-within:outline-2 focus-within:outline-[#0648db]"
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();
                  if (!pending) selectResume(event.dataTransfer.files[0]);
                }}
              >
                <input
                  type="file"
                  aria-label="Choose CV"
                  accept=".pdf,.doc,.docx"
                  className="absolute inset-0 size-full cursor-pointer opacity-0"
                  onChange={(event) => {
                    selectResume(event.target.files?.[0]);
                    event.target.value = "";
                  }}
                />
                <Icon path="M7 18H6a4 4 0 0 1-1-7.9 7 7 0 0 1 13.6 0A4 4 0 0 1 18 18h-1m-5 3V11m-4 4 4-4 4 4" className="size-9 text-[#0648db]" />
                {resume ? <span className="max-w-full font-medium break-all" role="status">{resume.name}</span> : (
                  <span>Drag and drop your resume or <span className="font-semibold text-[#0648db] underline">browse files</span></span>
                )}
                <span className="text-xs text-[#43516c]">PDF, DOC or DOCX (max 5 MB)</span>
              </label>
              {resumeError && <p role="alert" className="mt-2 text-sm text-red-700">{resumeError}</p>}
            </div>
            <button type="submit" className="mt-2 flex items-center justify-center gap-3 rounded-xl bg-[#0648db] px-4 py-3.5 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70">
              {pending ? "Submitting…" : "Submit Application"} <ArrowRightIcon className="size-5" />
            </button>
          </fieldset>
          {submitError && <p role="alert" className="mt-3 text-sm text-red-700">{submitError}</p>}
          {submitted && <p role="status" className="mt-3 text-sm text-green-800">Thank you. Your application has been submitted.</p>}
        </form>
      </section>
    </div>
  );
}
