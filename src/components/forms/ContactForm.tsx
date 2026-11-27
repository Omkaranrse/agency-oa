"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import {
  BUDGET_RANGES,
  PROJECT_TYPES,
  TIMELINE_OPTIONS,
  validateContactPayload,
  type ContactFieldErrors,
  type ContactPayload,
} from "@/lib/contact-schema";

const INITIAL_STATE: ContactPayload = {
  name: "",
  email: "",
  businessName: "",
  country: "",
  projectType: "",
  budgetRange: "",
  expectedTimeline: "",
  projectDescription: "",
  website: "",
};

export function ContactForm() {
  const [form, setForm] = useState<ContactPayload>(INITIAL_STATE);
  const formLoadedAtRef = useRef<number | null>(null);
  const [errors, setErrors] = useState<ContactFieldErrors>({});

  useEffect(() => {
    formLoadedAtRef.current = Date.now();
  }, []);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState<string>("");

  function updateField<K extends keyof ContactPayload>(key: K, value: ContactPayload[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerMessage("");

    const validation = validateContactPayload(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      setStatus("error");
      setServerMessage("Please complete all required fields accurately.");
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...validation.normalized,
          formLoadedAt: formLoadedAtRef.current ?? undefined,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        setStatus("error");
        if (data.errors) setErrors(data.errors);
        setServerMessage(
          data.message || "Unable to submit your enquiry. Please email us directly."
        );
        return;
      }

      setStatus("success");
      setServerMessage(data.message || "Your enquiry has been sent.");
      setForm(INITIAL_STATE);
    } catch {
      setStatus("error");
      setServerMessage("Network error while sending your enquiry. Please try again.");
    }
  }

  const inputClass =
    "w-full border border-border-subtle bg-bg-secondary px-4 py-3.5 text-sm text-text-primary placeholder:text-text-secondary/50 transition-colors focus:border-accent focus:outline-none";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Honeypot field for spam protection */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website ?? ""}
          onChange={(e) => updateField("website", e.target.value)}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="name" className="block font-mono text-xs uppercase tracking-[0.14em] text-text-secondary">
            Name <span className="text-accent">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Your full name"
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            className={inputClass}
          />
          {errors.name && <p className="text-xs text-accent">{errors.name}</p>}
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="block font-mono text-xs uppercase tracking-[0.14em] text-text-secondary">
            Email <span className="text-accent">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@company.com"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            className={inputClass}
          />
          {errors.email && <p className="text-xs text-accent">{errors.email}</p>}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="businessName" className="block font-mono text-xs uppercase tracking-[0.14em] text-text-secondary">
            Business Name <span className="text-accent">*</span>
          </label>
          <input
            id="businessName"
            name="businessName"
            type="text"
            required
            placeholder="Company or organization"
            value={form.businessName}
            onChange={(e) => updateField("businessName", e.target.value)}
            aria-invalid={Boolean(errors.businessName)}
            className={inputClass}
          />
          {errors.businessName && (
            <p className="text-xs text-accent">{errors.businessName}</p>
          )}
        </div>

        <div className="space-y-2">
          <label htmlFor="country" className="block font-mono text-xs uppercase tracking-[0.14em] text-text-secondary">
            Country <span className="text-accent">*</span>
          </label>
          <input
            id="country"
            name="country"
            type="text"
            required
            placeholder="e.g. India, United Kingdom, USA"
            value={form.country}
            onChange={(e) => updateField("country", e.target.value)}
            aria-invalid={Boolean(errors.country)}
            className={inputClass}
          />
          {errors.country && <p className="text-xs text-accent">{errors.country}</p>}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        <div className="space-y-2">
          <label htmlFor="projectType" className="block font-mono text-xs uppercase tracking-[0.14em] text-text-secondary">
            Project Type <span className="text-accent">*</span>
          </label>
          <select
            id="projectType"
            name="projectType"
            required
            value={form.projectType}
            onChange={(e) => updateField("projectType", e.target.value)}
            aria-invalid={Boolean(errors.projectType)}
            className={inputClass}
          >
            <option value="">Select discipline</option>
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.projectType && (
            <p className="text-xs text-accent">{errors.projectType}</p>
          )}
        </div>

        <div className="space-y-2">
          <label htmlFor="budgetRange" className="block font-mono text-xs uppercase tracking-[0.14em] text-text-secondary">
            Budget Range <span className="text-accent">*</span>
          </label>
          <select
            id="budgetRange"
            name="budgetRange"
            required
            value={form.budgetRange}
            onChange={(e) => updateField("budgetRange", e.target.value)}
            aria-invalid={Boolean(errors.budgetRange)}
            className={inputClass}
          >
            <option value="">Select budget</option>
            {BUDGET_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
          {errors.budgetRange && (
            <p className="text-xs text-accent">{errors.budgetRange}</p>
          )}
        </div>

        <div className="space-y-2">
          <label htmlFor="expectedTimeline" className="block font-mono text-xs uppercase tracking-[0.14em] text-text-secondary">
            Expected Timeline <span className="text-accent">*</span>
          </label>
          <select
            id="expectedTimeline"
            name="expectedTimeline"
            required
            value={form.expectedTimeline}
            onChange={(e) => updateField("expectedTimeline", e.target.value)}
            aria-invalid={Boolean(errors.expectedTimeline)}
            className={inputClass}
          >
            <option value="">Select timeline</option>
            {TIMELINE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.expectedTimeline && (
            <p className="text-xs text-accent">{errors.expectedTimeline}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="projectDescription"
          className="block font-mono text-xs uppercase tracking-[0.14em] text-text-secondary"
        >
          Project Description <span className="text-accent">*</span>
        </label>
        <textarea
          id="projectDescription"
          name="projectDescription"
          rows={5}
          required
          placeholder="Outline what you are building, key goals, technical constraints, or links to existing context..."
          value={form.projectDescription}
          onChange={(e) => updateField("projectDescription", e.target.value)}
          aria-invalid={Boolean(errors.projectDescription)}
          className={inputClass}
        />
        {errors.projectDescription && (
          <p className="text-xs text-accent">{errors.projectDescription}</p>
        )}
      </div>

      {status === "success" && (
        <div
          role="status"
          className="flex items-start gap-3 border border-accent/40 bg-accent/10 p-4 text-sm text-text-primary"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <p>{serverMessage}</p>
        </div>
      )}

      {status === "error" && serverMessage && (
        <div
          role="alert"
          className="flex items-start gap-3 border border-accent-burnt bg-accent-burnt/20 p-4 text-sm text-text-primary"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <p>{serverMessage}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center justify-center gap-2.5 bg-accent px-6 py-4 text-sm font-medium uppercase tracking-[0.12em] text-bg-primary transition-colors hover:bg-[#ff6d3a] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Sending Enquiry</span>
          </>
        ) : (
          <>
            <span>Submit Project Enquiry</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
