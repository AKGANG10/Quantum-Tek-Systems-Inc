"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { inquiryLabel, inquiryTypes, limits, validateContact, type ContactData, type ContactErrors, type ContactField } from "@/lib/validation/contact";

type Status = "idle" | "submitting" | "success" | "error";

const empty: ContactData = { name: "", company: "", email: "", phone: "", type: "", project: "", message: "" };
const order: ContactField[] = ["name", "email", "company", "phone", "type", "project", "message"];
const fieldNames: Record<ContactField, string> = { name: "Name", email: "Email", company: "Company", phone: "Phone", type: "Topic", project: "Project details", message: "Message" };

function mailLink(d: ContactData) {
  const subject = `${inquiryLabel(d.type)}: ${d.name}`;
  const body = `${d.message}\n\n${d.name}${d.company ? `, ${d.company}` : ""}\n${d.email}${d.phone ? `\n${d.phone}` : ""}`;
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.slice(0, 1500))}`;
}

export function ContactFormWithParams() {
  const type = useSearchParams().get("type") ?? "";
  return <ContactForm initialType={inquiryTypes.some((t) => t.value === type) ? type : ""} />;
}

export function ContactForm({ initialType = "" }: { initialType?: string }) {
  const [values, setValues] = useState<ContactData>({ ...empty, type: initialType });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [problem, setProblem] = useState("");
  const openedAt = useRef(0);
  const trap = useRef<HTMLInputElement>(null);
  const summary = useRef<HTMLDivElement>(null);
  const result = useRef<HTMLDivElement>(null);

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);
  useEffect(() => {
    if (status === "success" || status === "error") result.current?.focus();
  }, [status]);

  const set = (field: ContactField) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const next = { ...values, [field]: e.target.value };
    setValues(next);
    // Once a field shows an error, re-check it as the person fixes it.
    if (errors[field]) setErrors({ ...errors, [field]: validateContact(next).errors[field] });
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;
    const check = validateContact(values);
    setErrors(check.errors);
    if (!check.ok) {
      setStatus("idle");
      requestAnimationFrame(() => summary.current?.focus());
      return;
    }
    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...check.data, website: trap.current?.value ?? "", elapsed: Date.now() - openedAt.current }),
      });
      const body = (await response.json().catch(() => ({}))) as { ok?: boolean; message?: string; errors?: ContactErrors };
      if (response.ok && body.ok) {
        setStatus("success");
        setValues(empty);
        return;
      }
      if (body.errors) setErrors(body.errors);
      setProblem(body.message ?? "Something went wrong on our side.");
      setStatus("error");
    } catch {
      setProblem("We could not reach the server. Check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div ref={result} tabIndex={-1} role="status" className="rounded-[24px] bg-[#e8f6ee] p-8 outline-none">
        <svg viewBox="0 0 64 64" width="64" height="64" className="success-mark" fill="none" stroke="#0a6b3d" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="4" y="4" width="56" height="56" rx="18" pathLength={1} />
          <path d="m20 33 9 9 16-19" pathLength={1} />
        </svg>
        <h2 className="h2 mt-5 text-navy">Your message is on its way.</h2>
        <p className="mt-4 text-slate">We sent it to our team at {site.email}. We will reply to the email address you gave.</p>
        <button type="button" className="btn btn-outline mt-7" onClick={() => setStatus("idle")}>
          Send another message
        </button>
      </div>
    );
  }

  const problems = order.filter((f) => errors[f]);
  const props = (field: ContactField) => ({
    id: `contact-${field}`,
    name: field,
    value: values[field],
    onChange: set(field),
    className: "field",
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
  });

  return (
    <form onSubmit={submit} noValidate className="grid gap-6">
      {problems.length > 0 && (
        <div ref={summary} tabIndex={-1} role="alert" className="rounded-2xl border-2 border-bad bg-white p-5">
          <p className="font-bold text-bad">Please fix {problems.length === 1 ? "this field" : `these ${problems.length} fields`}:</p>
          <ul className="mt-2 list-disc pl-5">
            {problems.map((f) => (
              <li key={f}>
                <a href={`#contact-${f}`} className="underline">
                  {fieldNames[f]}: {errors[f]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field field="name" label="Name" error={errors.name}>
          <input {...props("name")} autoComplete="name" required maxLength={limits.name} />
        </Field>
        <Field field="email" label="Email" error={errors.email}>
          <input {...props("email")} type="email" autoComplete="email" required maxLength={limits.email} />
        </Field>
        <Field field="company" label="Company" optional error={errors.company}>
          <input {...props("company")} autoComplete="organization" maxLength={limits.company} />
        </Field>
        <Field field="phone" label="Phone" optional error={errors.phone}>
          <input {...props("phone")} type="tel" autoComplete="tel" maxLength={limits.phone} />
        </Field>
      </div>
      <Field field="type" label="What is this about?" error={errors.type}>
        <select {...props("type")} required>
          <option value="">Choose one</option>
          {inquiryTypes.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </Field>
      <Field field="project" label="Budget, timing, or other project details" optional error={errors.project}>
        <input {...props("project")} maxLength={limits.project} />
      </Field>
      <Field field="message" label="Message" error={errors.message}>
        <textarea {...props("message")} rows={6} required maxLength={limits.message} />
      </Field>

      {/* Hidden from people. Automated spam tools tend to fill it in. */}
      <div className="absolute left-[-9999px]" aria-hidden="true">
        <label>
          Leave this empty
          <input ref={trap} name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {status === "error" && (
        <div ref={result} tabIndex={-1} role="alert" className="rounded-2xl border-2 border-bad bg-white p-5">
          <p className="font-bold text-bad">Your message was not sent.</p>
          <p className="mt-1 text-slate">{problem} Your text is still here.</p>
          <a href={mailLink(values)} className="link mt-3">
            Send it from your email app instead
          </a>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" className="btn btn-primary" disabled={status === "submitting"}>
          {status === "submitting" && <span className="spinner" aria-hidden="true" />}
          {status === "submitting" ? "Sending..." : status === "error" ? "Try again" : "Send message"}
          <span className="tail" aria-hidden="true" />
        </button>
        <p className="text-[0.9375rem] text-slate">
          See how we use this information on our{" "}
          <a href="/privacy" className="font-semibold text-blue underline">
            privacy page
          </a>
          .
        </p>
      </div>
      <p className="sr-only" role="status">
        {status === "submitting" ? "Sending your message" : ""}
      </p>
    </form>
  );
}

function Field({ field, label, optional, error, children }: { field: ContactField; label: string; optional?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={`contact-${field}`} className="label mb-2 block text-navy">
        {label} {optional && <span className="font-normal text-slate">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`contact-${field}-error`} className="mt-2 text-[0.9375rem] font-semibold text-bad">
          {error}
        </p>
      )}
    </div>
  );
}
