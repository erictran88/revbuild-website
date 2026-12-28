import { z } from "zod";
import { businessInquiries, inquiryTypes, quickInquiries } from "@content/inquiry-types";

export const budgetRanges = ["undecided", "under-20m", "20-50m", "50-100m", "over-100m"] as const;
export type BudgetRange = (typeof budgetRanges)[number];
export const contactMethods = ["email", "phone", "zalo"] as const;
export type ContactMethod = (typeof contactMethods)[number];

export type FieldError = "required" | "email" | "phone" | "choose" | "consent" | "tooShort" | "tooLong";
export type SubmitError = "invalid" | "spam" | "rate_limited" | "not_configured" | "delivery_failed" | "network";

const e = (code: FieldError) => ({ error: code });
const text = (max: number) => z.string(e("required")).trim().min(1, e("required")).max(max, e("tooLong"));
const optionalText = (max: number) => z.string().trim().max(max, e("tooLong")).default("");
const isEmpty = (v: unknown) => typeof v !== "string" || v.trim() === "";

/** Business inquiries need a company; calls and Zalo need a number. The form uses these to mark fields. */
export const needsCompany = (type: unknown) => businessInquiries.includes(String(type));
export const needsPhone = (method: unknown) => method === "phone" || method === "zalo";

const isQuick = (type: unknown) => quickInquiries.includes(String(type));

/** The short form is answered on Zalo alone. Everyone else leaves an email. */
export const needsEmail = (type: unknown, method: unknown) => !isQuick(type) || !needsPhone(method);

/** Shared by the browser and the server. Messages are codes, translated in content/contact-form.ts */
export const contactSchema = z
  .object({
    inquiryType: z.enum(inquiryTypes, e("choose")),
    fullName: text(120),
    email: optionalText(200).refine((v) => v === "" || z.email().safeParse(v).success, e("email")),
    company: optionalText(160),
    jobTitle: optionalText(120),
    goal: text(5000),
    budget: z.enum(budgetRanges, e("choose")).default("undecided"),
    contactMethod: z.enum(contactMethods, e("choose")).default("email"),
    phone: optionalText(30).refine((v) => v === "" || /^\+?[\d\s().-]{8,}$/.test(v), e("phone")),
    /** Kept with the inquiry, next to submittedAt, as a record of the agreement. */
    consent: z.literal(true, e("consent")),
    locale: z.enum(["vi", "en"]).default("vi"),
  })
  // `when` runs these together with the field checks, so the visitor sees every problem at once.
  .refine((d) => !needsCompany(d.inquiryType) || !isEmpty(d.company), { path: ["company"], error: "required", when: () => true })
  .refine((d) => !needsEmail(d.inquiryType, d.contactMethod) || !isEmpty(d.email), { path: ["email"], error: "required", when: () => true })
  // "Báo giá" is enough on the short form. A project needs a little more to go on.
  .refine((d) => isQuick(d.inquiryType) || isEmpty(d.goal) || d.goal.trim().length >= 10, { path: ["goal"], error: "tooShort", when: () => true })
  .refine((d) => !needsPhone(d.contactMethod) || !isEmpty(d.phone), { path: ["phone"], error: "required", when: () => true });

export type ContactInput = z.infer<typeof contactSchema>;
export type Field = Exclude<keyof ContactInput, "locale">;
export type FieldErrors = Partial<Record<keyof ContactInput, FieldError>>;

export function toFieldErrors(error: z.ZodError): FieldErrors {
  const errors: FieldErrors = {};
  for (const issue of error.issues) {
    const field = issue.path[0] as keyof ContactInput;
    errors[field] ??= issue.message as FieldError;
  }
  return errors;
}

const freeMail = new Set(["gmail.com", "yahoo.com", "yahoo.com.vn", "outlook.com", "hotmail.com", "icloud.com", "live.com", "proton.me"]);

/** Free addresses are accepted (many people use them) but flagged, to help qualify the inquiry. */
export function emailKind(email: string): "business" | "free" | "none" {
  if (!email) return "none";
  return freeMail.has(email.split("@")[1]?.toLowerCase() ?? "") ? "free" : "business";
}
