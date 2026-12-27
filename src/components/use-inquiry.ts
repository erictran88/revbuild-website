"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { trackEvent } from "@/lib/analytics";
import { contactSchema, needsCompany, toFieldErrors, type ContactInput, type Field, type FieldErrors, type SubmitError } from "@/lib/contact/schema";
import { HONEYPOT } from "@/lib/contact/spam";
import type { Locale } from "@/lib/i18n";

/** Validation, sending and error handling shared by the contact form and the workshop form. */
export function useInquiry(locale: Locale, fieldOrder: Field[], fixed: Partial<ContactInput> = {}) {
  const formRef = useRef<HTMLFormElement>(null);
  const openedAt = useRef(0);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<SubmitError | null>(null);

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  function showErrors(next: FieldErrors) {
    setErrors(next);
    const first = fieldOrder.find((f) => next[f]);
    const el = first && formRef.current?.elements.namedItem(first);
    if (el instanceof HTMLElement) el.focus();
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const parsed = contactSchema.safeParse({ ...data, ...fixed, consent: data.consent === "on", locale });
    if (!parsed.success) {
      setSubmitError("invalid");
      showErrors(toFieldErrors(parsed.error));
      return;
    }
    setErrors({});
    setSubmitError(null);
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, [HONEYPOT]: data[HONEYPOT], elapsedMs: Date.now() - openedAt.current }),
      });
      const result: { ok: boolean; error?: SubmitError; fields?: FieldErrors } = await res.json();
      if (result.ok) {
        trackEvent("generate_lead", { inquiry_type: parsed.data.inquiryType, audience: needsCompany(parsed.data.inquiryType) ? "business" : "individual", locale });
        setStatus("sent");
        return;
      }
      setStatus("idle");
      setSubmitError(result.error ?? "delivery_failed");
      if (result.fields) showErrors(result.fields);
    } catch {
      setStatus("idle");
      setSubmitError("network");
    }
  }

  function reset() {
    openedAt.current = Date.now();
    setStatus("idle");
  }

  return { formRef, status, errors, submitError, onSubmit, reset };
}
