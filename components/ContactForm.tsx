"use client";

import { useState, isValidElement, cloneElement } from "react";
import { CheckCircle2 } from "lucide-react";
import { validateContactForm, formatContactMessage, type ContactFormData } from "@/lib/validation";
import { siteConfig, gmailComposeHref, whatsappHref } from "@/data/site";
import { WhatsAppIcon } from "@/components/icons";
import Button from "@/components/Button";
import { cn } from "@/lib/utils";

const projectTypes = [
  "Embedded System",
  "IoT Device",
  "Mobile Application",
  "Edge AI",
  "TinyML",
  "Product Prototype",
  "Other",
];

const timelines = [
  "Immediate",
  "1–3 Months",
  "3–6 Months",
  "6+ Months",
  "Not Sure Yet",
];

const initialState: ContactFormData = {
  name: "",
  company: "",
  email: "",
  phone: "",
  projectType: "",
  description: "",
  timeline: "",
};

type SentVia = "whatsapp" | "email" | null;

export default function ContactForm() {
  const [form, setForm] = useState<ContactFormData>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [sentVia, setSentVia] = useState<SentVia>(null);

  function update<K extends keyof ContactFormData>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validate() {
    const validationErrors = validateContactForm(form);
    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  }

  function handleSendWhatsApp() {
    if (!validate()) return;
    const message = formatContactMessage(form);
    window.open(whatsappHref(siteConfig.whatsappNumber, message), "_blank", "noopener,noreferrer");
    setSentVia("whatsapp");
    setForm(initialState);
  }

  function handleSendEmail() {
    if (!validate()) return;
    const message = formatContactMessage(form);
    window.open(
      gmailComposeHref(siteConfig.email, "New project inquiry — 360.Invo", message),
      "_blank",
      "noopener,noreferrer",
    );
    setSentVia("email");
    setForm(initialState);
  }

  if (sentVia) {
    return (
      <div className="flex flex-col items-center rounded-3xl border border-emerald/40 bg-emerald/5 p-12 text-center">
        <CheckCircle2 className="h-10 w-10 text-emerald-bright" />
        <h3 className="font-display mt-5 text-2xl font-semibold tracking-tight text-ink">
          {sentVia === "whatsapp" ? "WhatsApp opened." : "Gmail opened."}
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-muted">
          Your project details are pre-filled in a new tab — just hit send there to reach
          us directly.
        </p>
        <button
          type="button"
          onClick={() => setSentVia(null)}
          className="mt-6 text-sm font-semibold text-emerald-bright hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={(e) => e.preventDefault()} noValidate className="grid grid-cols-1 gap-6 sm:grid-cols-2">
      <Field label="Name" htmlFor="name" error={errors.name}>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
          className={inputClass(!!errors.name)}
          aria-invalid={!!errors.name}
        />
      </Field>

      <Field label="Company" htmlFor="company" optional>
        <input
          id="company"
          name="company"
          type="text"
          autoComplete="organization"
          value={form.company}
          onChange={(e) => update("company", e.target.value)}
          className={inputClass(false)}
        />
      </Field>

      <Field label="Email" htmlFor="email" error={errors.email}>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          className={inputClass(!!errors.email)}
          aria-invalid={!!errors.email}
        />
      </Field>

      <Field label="Phone" htmlFor="phone" optional error={errors.phone}>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          value={form.phone}
          onChange={(e) => update("phone", e.target.value)}
          className={inputClass(!!errors.phone)}
        />
      </Field>

      <Field label="Project Type" htmlFor="projectType" error={errors.projectType}>
        <select
          id="projectType"
          name="projectType"
          value={form.projectType}
          onChange={(e) => update("projectType", e.target.value)}
          className={inputClass(!!errors.projectType)}
          aria-invalid={!!errors.projectType}
        >
          <option value="" disabled>
            Select a type
          </option>
          {projectTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Timeline" htmlFor="timeline" error={errors.timeline}>
        <select
          id="timeline"
          name="timeline"
          value={form.timeline}
          onChange={(e) => update("timeline", e.target.value)}
          className={inputClass(!!errors.timeline)}
          aria-invalid={!!errors.timeline}
        >
          <option value="" disabled>
            Select a timeline
          </option>
          {timelines.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </Field>

      <Field
        label="Project Description"
        htmlFor="description"
        error={errors.description}
        className="sm:col-span-2"
      >
        <textarea
          id="description"
          name="description"
          rows={5}
          value={form.description}
          onChange={(e) => update("description", e.target.value)}
          className={cn(inputClass(!!errors.description), "resize-none")}
          aria-invalid={!!errors.description}
        />
      </Field>

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
        <button
          type="button"
          onClick={handleSendWhatsApp}
          className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-emerald px-7 py-4 text-sm font-semibold text-abyss transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Send via WhatsApp
        </button>
        <button
          type="button"
          onClick={handleSendEmail}
          className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-line-strong px-7 py-4 text-sm font-semibold text-ink transition-colors duration-200 hover:border-ink-faint hover:bg-white/[0.03]"
        >
          Send via Email
        </button>
      </div>
      <p className="text-xs text-ink-faint sm:col-span-2">
        Both options open with your project details pre-filled — nothing is sent until you
        confirm on WhatsApp or Gmail.
      </p>
    </form>
  );
}

function inputClass(invalid: boolean) {
  return cn(
    "w-full rounded-xl border bg-navy px-4 py-3 text-sm text-ink placeholder:text-ink-faint transition-colors focus:border-emerald focus:outline-none",
    invalid ? "border-red-500/50" : "border-line-strong",
  );
}

function Field({
  label,
  htmlFor,
  error,
  optional,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  optional?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const errorId = `${htmlFor}-error`;
  const field =
    error && isValidElement(children)
      ? cloneElement(children as React.ReactElement<{ "aria-describedby"?: string }>, {
          "aria-describedby": errorId,
        })
      : children;

  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="flex items-center justify-between text-sm font-medium text-ink">
        {label}
        {optional && <span className="text-xs font-normal text-ink-faint">Optional</span>}
      </label>
      <div className="mt-2">{field}</div>
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}
