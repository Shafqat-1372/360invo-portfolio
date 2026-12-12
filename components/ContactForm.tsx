"use client";

import { useState, useRef, isValidElement, cloneElement } from "react";
import { CheckCircle2, AlertTriangle, Copy, Check, Mail } from "lucide-react";
import { validateContactForm, formatContactMessage, type ContactFormData } from "@/lib/validation";
import { siteConfig, gmailComposeHref, whatsappHref, mailtoHref } from "@/data/site";
import { WhatsAppIcon } from "@/components/icons";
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

type Channel = "whatsapp" | "email";

/**
 * Outcome of an attempt, never assumed.
 *  - idle      : nothing attempted yet
 *  - opened    : the compose window was verifiably opened
 *  - blocked   : window.open was refused (popup blocker / in-app browser)
 * The form's values are preserved in every state. They are cleared only when
 * the user explicitly starts a new inquiry.
 */
type Status = "idle" | "submitting" | "sent" | "failed" | "opened" | "blocked";

/** Must match the form declared in public/__forms.html. */
const NETLIFY_FORM_NAME = "project-inquiry";

export default function ContactForm() {
  const [form, setForm] = useState<ContactFormData>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [channel, setChannel] = useState<Channel>("whatsapp");
  const [copied, setCopied] = useState(false);
  // Honeypot: real people never see or fill this. A non-empty value means a bot.
  const [botField, setBotField] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  function update<K extends keyof ContactFormData>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validate() {
    const validationErrors = validateContactForm(form);
    setErrors(validationErrors);
    const keys = Object.keys(validationErrors) as (keyof ContactFormData)[];
    if (keys.length > 0) {
      // Move focus to the first invalid field so keyboard and screen-reader
      // users are taken to the problem rather than left at the submit button.
      formRef.current?.querySelector<HTMLElement>(`#${keys[0]}`)?.focus();
      return false;
    }
    return true;
  }

  /**
   * Opens the chosen compose window and reports what ACTUALLY happened.
   * window.open returns null when blocked; some environments return a handle
   * that is already closed. Both are treated as failure.
   */
  function send(target: Channel) {
    if (!validate()) return;

    const message = formatContactMessage(form);
    const url =
      target === "whatsapp"
        ? whatsappHref(siteConfig.whatsappNumber, message)
        : gmailComposeHref(siteConfig.email, "New project inquiry — 360Invo", message);

    setChannel(target);

    let win: Window | null = null;
    try {
      win = window.open(url, "_blank", "noopener,noreferrer");
    } catch {
      win = null;
    }

    if (!win || win.closed) {
      setStatus("blocked");
      return;
    }

    setStatus("opened");
  }

  /**
   * Primary path: POST to Netlify Forms so the enquiry is captured server-side
   * even if the visitor never completes a send in WhatsApp.
   *
   * The target is the static file in public/ that declares the schema —
   * Netlify parses that at deploy time; it cannot see a React-rendered form.
   */
  async function submitToNetlify(event: React.FormEvent) {
    event.preventDefault();
    if (status === "submitting") return;
    if (!validate()) return;

    // Silently succeed for bots: no submission, no signal that it was caught.
    if (botField) {
      setStatus("sent");
      return;
    }

    setStatus("submitting");

    const body = new URLSearchParams({
      "form-name": NETLIFY_FORM_NAME,
      "bot-field": "",
      name: form.name,
      company: form.company,
      email: form.email,
      phone: form.phone,
      projectType: form.projectType,
      timeline: form.timeline,
      description: form.description,
    });

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      // Netlify answers 200 on success; anything else is a real failure and
      // must not be reported to the visitor as sent.
      setStatus(response.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  async function copyDetails() {
    const message = formatContactMessage(form);
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard unavailable (insecure context or denied permission).
      // The message stays on screen in the textarea for manual copying.
      setCopied(false);
    }
  }

  function startOver() {
    setForm(initialState);
    setErrors({});
    setStatus("idle");
  }

  // Captured by Netlify Forms — this one genuinely means "received".
  if (status === "sent") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center rounded-3xl border border-emerald/40 bg-emerald-fill/5 p-12 text-center"
      >
        <CheckCircle2 className="h-10 w-10 text-emerald-bright" />
        <h3 className="font-display mt-5 text-2xl font-semibold tracking-tight text-ink">
          Thank you — we&apos;ve received your enquiry
        </h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-muted">
          Your project details are with us and we&apos;ll be in touch. If it&apos;s
          urgent, you can also reach us on WhatsApp.
        </p>
        <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => send("whatsapp")}
            className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-emerald/50"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Message us on WhatsApp
          </button>
          <button
            type="button"
            onClick={startOver}
            className="text-sm font-semibold text-ink-muted transition-colors hover:text-ink"
          >
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  // Submission failed. Input is preserved and the alternatives still work.
  if (status === "failed") {
    return (
      <div role="alert" className="rounded-3xl border border-amber-400/40 bg-amber-400/5 p-8 sm:p-10">
        <div className="flex flex-col items-center text-center">
          <AlertTriangle className="h-9 w-9 text-amber-300" />
          <h3 className="font-display mt-5 text-2xl font-semibold tracking-tight text-ink">
            We couldn&apos;t send that
          </h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
            Something went wrong on the way to us, and{" "}
            <strong className="text-ink">your answers are saved</strong>. Try again, or
            use one of the options below.
          </p>
        </div>
        <div className="mt-7 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-fill px-7 py-4 text-sm font-semibold text-on-emerald transition-all hover:brightness-110"
          >
            Back to the form and retry
          </button>
          <button
            type="button"
            onClick={() => send("whatsapp")}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-line-strong px-7 py-4 text-sm font-semibold text-ink transition-colors hover:border-emerald/50"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Send via WhatsApp instead
          </button>
          <a
            href={mailtoHref(siteConfig.email, "New project inquiry — 360Invo", formatContactMessage(form))}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-line-strong px-7 py-4 text-sm font-semibold text-ink-muted transition-colors hover:border-emerald/50 hover:text-ink"
          >
            <Mail className="h-4 w-4" />
            Open in my email app
          </a>
        </div>
      </div>
    );
  }

  // Verifiably opened. This confirms the compose window opened -- NOT that the
  // message was sent -- so the copy says exactly that.
  if (status === "opened") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center rounded-3xl border border-emerald/40 bg-emerald-fill/5 p-12 text-center"
      >
        <CheckCircle2 className="h-10 w-10 text-emerald-bright" />
        <h3 className="font-display mt-5 text-2xl font-semibold tracking-tight text-ink">
          {channel === "whatsapp" ? "WhatsApp opened" : "Gmail opened"} — one step left
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-muted">
          Your project details are pre-filled in a new tab. <strong className="text-ink">
          Press send there</strong> to reach us — nothing has been sent yet.
        </p>
        <p className="mt-4 max-w-sm text-xs leading-relaxed text-ink-faint">
          Your answers are still saved here in case you need them.
        </p>
        <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="text-sm font-semibold text-emerald-bright hover:underline"
          >
            Back to the form
          </button>
          <span className="hidden text-ink-faint sm:inline" aria-hidden="true">·</span>
          <button
            type="button"
            onClick={startOver}
            className="text-sm font-semibold text-ink-muted hover:text-ink hover:underline"
          >
            Start a new inquiry
          </button>
        </div>
      </div>
    );
  }

  // Blocked. The form below is still populated; offer paths that cannot be blocked.
  if (status === "blocked") {
    const message = formatContactMessage(form);
    return (
      <div
        role="alert"
        className="rounded-3xl border border-amber-400/40 bg-amber-400/5 p-8 sm:p-10"
      >
        <div className="flex flex-col items-center text-center">
          <AlertTriangle className="h-9 w-9 text-amber-300" />
          <h3 className="font-display mt-5 text-2xl font-semibold tracking-tight text-ink">
            Your browser blocked the new tab
          </h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
            Nothing was sent, and <strong className="text-ink">your answers are
            saved</strong>. Use any option below — all of them work without pop-ups.
          </p>
        </div>

        <div className="mt-7 flex flex-col gap-3">
          <a
            href={mailtoHref(siteConfig.email, "New project inquiry — 360Invo", message)}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-fill px-7 py-4 text-sm font-semibold text-on-emerald transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
          >
            <Mail className="h-4 w-4" />
            Open in my email app
          </a>
          <button
            type="button"
            onClick={copyDetails}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-line-strong px-7 py-4 text-sm font-semibold text-ink transition-colors duration-200 hover:border-ink-faint hover:bg-white/[0.03]"
          >
            {copied ? <Check className="h-4 w-4 text-emerald-bright" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied — paste it to us" : "Copy my details"}
          </button>
          <button
            type="button"
            onClick={() => send(channel)}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-line-strong px-7 py-4 text-sm font-semibold text-ink-muted transition-colors duration-200 hover:border-ink-faint hover:text-ink"
          >
            Try the pop-up again
          </button>
        </div>

        <p aria-live="polite" className="sr-only">
          {copied ? "Project details copied to clipboard" : ""}
        </p>

        <p className="mt-6 text-center text-xs leading-relaxed text-ink-faint">
          Or reach us directly at{" "}
          <a className="text-emerald-bright underline underline-offset-2 decoration-emerald/40 hover:decoration-emerald-bright" href={mailtoHref(siteConfig.email)}>
            {siteConfig.email}
          </a>{" "}
          · {siteConfig.phone}
        </p>

        <div className="mt-7 border-t border-line pt-5 text-center">
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="text-sm font-semibold text-emerald-bright hover:underline"
          >
            Back to the form
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      name={NETLIFY_FORM_NAME}
      method="POST"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      onSubmit={submitToNetlify}
      noValidate
      className="grid grid-cols-1 gap-6 sm:grid-cols-2"
    >
      <input type="hidden" name="form-name" value={NETLIFY_FORM_NAME} />

      {/* Honeypot. Hidden from people and from assistive tech; only bots
          fill it, and a filled value means the submission is discarded. */}
      <p className="hidden" aria-hidden="true">
        <label>
          Leave this field empty
          <input
            name="bot-field"
            tabIndex={-1}
            autoComplete="off"
            value={botField}
            onChange={(e) => setBotField(e.target.value)}
          />
        </label>
      </p>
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
          type="submit"
          disabled={status === "submitting"}
          className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-emerald-fill px-7 py-4 text-sm font-semibold text-on-emerald transition-all duration-200 hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "submitting" ? "Sending…" : "Send Enquiry"}
        </button>
        <button
          type="button"
          onClick={() => send("whatsapp")}
          className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-line-strong px-7 py-4 text-sm font-semibold text-ink transition-colors duration-200 hover:border-emerald/50"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Send via WhatsApp
        </button>
      </div>
      <p className="text-xs leading-relaxed text-ink-muted sm:col-span-2">
        <strong className="text-ink">Send Enquiry</strong> delivers your details straight
        to us. WhatsApp opens a pre-filled chat instead, if you prefer. Either way,
        nothing you type is lost. Prefer email?{" "}
        <a
          className="text-emerald-bright underline underline-offset-2 decoration-emerald/40 hover:decoration-emerald-bright"
          href={mailtoHref(siteConfig.email, "New project inquiry — 360Invo")}
        >
          {siteConfig.email}
        </a>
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
