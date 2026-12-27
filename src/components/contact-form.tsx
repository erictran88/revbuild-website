"use client";

import { useEffect, useState } from "react";
import { contactForm } from "@content/contact-form";
import { businessInquiries, inquiryTypes, type InquiryType } from "@content/inquiry-types";
import { buttonClass } from "@/components/button";
import { useInquiry } from "@/components/use-inquiry";
import { budgetRanges, contactMethods, needsCompany, needsEmail, needsPhone, type Field } from "@/lib/contact/schema";
import { HONEYPOT } from "@/lib/contact/spam";
import type { Locale } from "@/lib/i18n";

const fieldOrder: Field[] = ["inquiryType", "fullName", "email", "company", "jobTitle", "goal", "budget", "contactMethod", "phone", "consent"];
const control = "w-full rounded-sm border border-control bg-white px-4 py-3 text-ink aria-invalid:border-2 aria-invalid:border-error";
const isType = (v: string | null): v is InquiryType => inquiryTypes.some((t) => t === v);

export function ContactForm({ locale }: { locale: Locale }) {
  const t = contactForm[locale];
  const { formRef, status, errors, submitError, onSubmit, reset } = useInquiry(locale, fieldOrder);
  const [type, setType] = useState("");
  const [method, setMethod] = useState("email");

  useEffect(() => {
    // /contact?type=corporate-workshop preselects what the visitor came for.
    const wanted = new URLSearchParams(window.location.search).get("type");
    const select = formRef.current?.elements.namedItem("inquiryType");
    if (select instanceof HTMLSelectElement && isType(wanted)) {
      select.value = wanted;
      select.dispatchEvent(new Event("change", { bubbles: true }));
    }
  }, [formRef]);

  if (status === "sent") {
    return (
      <div role="status" className="rounded-sm border-2 border-accent bg-white p-8 sm:p-10">
        <h2 className="wide text-section">{t.success.title}</h2>
        <p className="mt-3 text-lead text-muted">{t.success.text}</p>
        <button
          type="button"
          className="mt-6 min-h-11 font-semibold text-accent link-line"
          onClick={() => {
            setType("");
            setMethod("email");
            reset();
          }}
        >
          {t.success.again}
        </button>
      </div>
    );
  }

  const emailRequired = needsEmail(type, method);
  const props = (name: Field, hint?: string) => ({
    id: name,
    name,
    "aria-invalid": errors[name] ? (true as const) : undefined,
    "aria-describedby": [hint, errors[name] && `${name}-error`].filter(Boolean).join(" ") || undefined,
    className: control,
  });
  const label = (name: Field, optional = false) => (
    <label htmlFor={name} className="mb-2 block font-medium">
      {t.labels[name]} {optional && <span className="font-normal text-muted">({t.optional})</span>}
    </label>
  );
  const error = (name: Field) =>
    errors[name] && <p id={`${name}-error`} className="mt-2 text-base text-error">{t.fieldErrors[errors[name]]}</p>;
  const options = (types: readonly string[]) => types.filter(isType).map((x) => <option key={x} value={x}>{t.inquiryTypes[x]}</option>);

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-6 sm:grid-cols-2">
      <div className="sm:col-span-2">
        {label("inquiryType")}
        <select {...props("inquiryType")} required defaultValue="" onChange={(e) => setType(e.target.value)}>
          <option value="" disabled>{t.selectPrompt}</option>
          <optgroup label={t.groups.individual}>{options(["public-workshop"])}</optgroup>
          <optgroup label={t.groups.business}>{options(businessInquiries)}</optgroup>
          <optgroup label={t.groups.other}>{options(["other"])}</optgroup>
        </select>
        {error("inquiryType")}
      </div>
      <div>{label("fullName")}<input {...props("fullName")} type="text" autoComplete="name" required />{error("fullName")}</div>
      <div>{label("email", !emailRequired)}<input {...props("email")} type="email" autoComplete="email" required={emailRequired} />{error("email")}</div>
      <div>{label("company", !needsCompany(type))}<input {...props("company")} type="text" autoComplete="organization" required={needsCompany(type)} />{error("company")}</div>
      <div>{label("jobTitle", true)}<input {...props("jobTitle")} type="text" autoComplete="organization-title" />{error("jobTitle")}</div>
      <div className="sm:col-span-2">
        {label("goal")}
        <p id="goal-hint" className="-mt-1 mb-2 text-base text-muted">{t.goalHint}</p>
        <textarea {...props("goal", "goal-hint")} rows={5} required />
        {error("goal")}
      </div>
      <div>
        {label("contactMethod")}
        <select {...props("contactMethod")} defaultValue="email" onChange={(e) => setMethod(e.target.value)}>
          {contactMethods.map((m) => <option key={m} value={m}>{t.methods[m]}</option>)}
        </select>
        {error("contactMethod")}
      </div>
      <div>{label("phone", !needsPhone(method))}<input {...props("phone")} type="tel" autoComplete="tel" required={needsPhone(method)} />{error("phone")}</div>
      <div className="sm:col-span-2">
        {label("budget", true)}
        <select {...props("budget")} defaultValue="undecided">
          {budgetRanges.map((b) => <option key={b} value={b}>{t.budgets[b]}</option>)}
        </select>
        {error("budget")}
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <input type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <div className="sm:col-span-2">
        <label className="flex items-start gap-3">
          <input {...props("consent")} type="checkbox" required className="mt-1 size-5 shrink-0 accent-accent aria-invalid:outline-2 aria-invalid:outline-offset-2 aria-invalid:outline-error" />
          <span>{t.labels.consent}</span>
        </label>
        {error("consent")}
      </div>
      <div className="sm:col-span-2">
        <div role="alert">
          {submitError && <p className="mb-5 rounded-sm border-2 border-error bg-white px-4 py-3">{t.submitErrors[submitError]}</p>}
        </div>
        <button type="submit" disabled={status === "sending"} className={buttonClass("primary", "w-full sm:w-auto")}>
          {status === "sending" ? t.sending : t.submit}
        </button>
        <noscript><p className="mt-4 text-error">{t.noscript}</p></noscript>
      </div>
    </form>
  );
}
