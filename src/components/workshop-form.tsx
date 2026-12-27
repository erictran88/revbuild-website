"use client";

import { contactForm } from "@content/contact-form";
import { home } from "@content/pages/home";
import { buttonClass } from "@/components/button";
import { useInquiry } from "@/components/use-inquiry";
import type { Field } from "@/lib/contact/schema";
import { HONEYPOT } from "@/lib/contact/spam";
import type { Locale } from "@/lib/i18n";

const fields: Field[] = ["fullName", "phone", "goal", "consent"];
const fixed = { inquiryType: "public-workshop", contactMethod: "zalo" } as const;

/** Three fields to save a seat. It uses the same checks and destination as the contact form. */
export function WorkshopForm({ locale, hasDate }: { locale: Locale; hasDate: boolean }) {
  const t = home[locale].register;
  const shared = contactForm[locale];
  const { formRef, status, errors, submitError, onSubmit } = useInquiry(locale, fields, fixed);

  if (status === "sent") {
    return (
      <div role="status" className="sheet p-6 sm:p-10">
        <h3 className="wide text-section">{t.success.title}</h3>
        <p className="mt-3 text-lead text-muted">{hasDate ? t.success.withDate : t.success.noDate}</p>
      </div>
    );
  }

  const props = (name: Field) => ({
    id: name,
    name,
    required: true,
    "aria-invalid": errors[name] ? (true as const) : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });
  const control = "block w-full rounded-sm border border-control bg-white px-4 py-3 aria-invalid:border-2 aria-invalid:border-error";
  const label = (name: "fullName" | "phone" | "goal") => <label htmlFor={name} className="mb-2 block font-bold">{t.labels[name]}</label>;
  const error = (name: Field) => errors[name] && <p id={`${name}-error`} className="mt-2 text-base text-error">{shared.fieldErrors[errors[name]]}</p>;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="sheet relative grid gap-5 p-5 sm:p-10">
      <div>{label("fullName")}<input {...props("fullName")} type="text" autoComplete="name" className={control} />{error("fullName")}</div>
      <div>{label("phone")}<input {...props("phone")} type="tel" autoComplete="tel" className={control} />{error("phone")}</div>
      <div>{label("goal")}<textarea {...props("goal")} rows={3} className={control} />{error("goal")}</div>
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <input type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <div>
        <label className="flex items-start gap-3">
          <input {...props("consent")} type="checkbox" className="mt-0.5 size-6 shrink-0 accent-accent aria-invalid:outline-2 aria-invalid:outline-offset-2 aria-invalid:outline-error" />
          <span>{t.labels.consent}</span>
        </label>
        {error("consent")}
      </div>
      <div role="alert" className="empty:hidden">
        {submitError && submitError !== "invalid" && <p className="rounded-sm border-2 border-error px-4 py-3">{shared.submitErrors[submitError]}</p>}
      </div>
      <button type="submit" disabled={status === "sending"} className={buttonClass("primary", "w-full cursor-pointer")}>
        {status === "sending" ? shared.sending : t.submit}
      </button>
      <noscript><p className="text-error">{shared.noscript}</p></noscript>
    </form>
  );
}
