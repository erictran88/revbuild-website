"use client";

import { useEffect } from "react";
import { contactForm } from "@content/contact-form";
import { ebooks } from "@content/library";
import { askForm as t } from "@content/pages/consulting";
import { tasks } from "@content/tasks";
import { buttonClass } from "@/components/button";
import { useInquiry } from "@/components/use-inquiry";
import type { Field } from "@/lib/contact/schema";
import { HONEYPOT } from "@/lib/contact/spam";
import type { Locale } from "@/lib/i18n";

const fields: Field[] = ["fullName", "phone", "company", "goal", "consent"];

/** The short form: name, Zalo, company and the problem. Links can fill in the first sentence: /contact?viec=lead or ?ebook=… */
export function AskForm({ locale }: { locale: Locale }) {
  const shared = contactForm[locale];
  const { formRef, status, errors, submitError, onSubmit } = useInquiry(locale, fields, { inquiryType: "sme-consulting", contactMethod: "zalo" });

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const task = tasks.find((x) => x.id === params.get("viec"));
    const ebook = ebooks.find((x) => x.id === params.get("ebook"));
    const goal = formRef.current?.elements.namedItem("goal");
    const words = ebook ? t.fromEbook(ebook.title) : task && t.fromPain(task.label);
    if (words && goal instanceof HTMLTextAreaElement && !goal.value) goal.value = words;
  }, [formRef]);

  if (status === "sent") {
    return (
      <div role="status" className="py-6">
        <h2 className="wide text-section">{t.success.title}</h2>
        <p className="mt-3 text-lead text-muted">{t.success.text}</p>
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
  const label = (name: Field, text: string) => <label htmlFor={name} className="mb-2 block text-base font-semibold">{text}</label>;
  const error = (name: Field) => errors[name] && <p id={`${name}-error`} className="mt-2 text-base text-error">{shared.fieldErrors[errors[name]]}</p>;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative grid gap-4">
      <div>{label("fullName", t.fullName)}<input {...props("fullName")} type="text" autoComplete="name" className={control} />{error("fullName")}</div>
      <div>{label("phone", t.phone)}<input {...props("phone")} type="tel" autoComplete="tel" className={control} />{error("phone")}</div>
      <div>{label("company", t.company)}<input {...props("company")} type="text" autoComplete="organization" className={control} />{error("company")}</div>
      <div>{label("goal", t.goal)}<textarea {...props("goal")} rows={4} className={control} />{error("goal")}</div>
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <input type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <div>
        <label className="flex items-start gap-3">
          <input {...props("consent")} type="checkbox" className="mt-0.5 size-6 shrink-0 accent-accent aria-invalid:outline-2 aria-invalid:outline-offset-2 aria-invalid:outline-error" />
          <span>{t.consent}</span>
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
