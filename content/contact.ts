import type { Localized } from "@/lib/i18n";

/**
 * Public contact details. Anything left empty is simply not shown on the site.
 * The destination of form submissions is set with environment variables (see README).
 */
export const contactInfo: {
  email: string | null;
  phone: string | null;
  location: Localized | null;
  socials: { label: string; href: string }[];
} = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || null,
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || null,
  location: { vi: "Việt Nam", en: "Vietnam" },
  socials: [],
};
