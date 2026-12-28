/** Inquiry ids: used in ?type= links, the contact form, and the inquiries you receive. */
export const inquiryTypes = ["one-on-one", "sme-consulting", "public-workshop", "corporate-workshop", "ai-workflow", "custom-project", "other"] as const;
export type InquiryType = (typeof inquiryTypes)[number];

/** These need a company name. */
export const businessInquiries: readonly string[] = ["sme-consulting", "corporate-workshop", "ai-workflow", "custom-project"];

/** Asked through the short form: a Zalo number and a few words are enough. */
export const quickInquiries: readonly string[] = ["one-on-one", "sme-consulting", "public-workshop"];
