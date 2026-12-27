/** Inquiry ids: used in ?type= links, the contact form, and the inquiries you receive. */
export const inquiryTypes = ["public-workshop", "corporate-workshop", "ai-workflow", "custom-project", "other"] as const;
export type InquiryType = (typeof inquiryTypes)[number];

/** These need a company name. */
export const businessInquiries: readonly string[] = ["corporate-workshop", "ai-workflow", "custom-project"];
