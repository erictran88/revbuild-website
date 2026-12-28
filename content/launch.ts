import type { Locale } from "@/lib/i18n";

/**
 * WHAT VISITORS CAN SEE. Everything else stays in the code and sends visitors to the homepage.
 *
 * - Open a section: add it to livePages, e.g. "/services". It appears in the menu, footer and sitemap by itself.
 * - Open English: add "en" to liveLocales. The language switch appears by itself.
 */
export const livePages: readonly string[] = ["/", "/learn", "/personal", "/business", "/contact"];
export const liveLocales: readonly Locale[] = ["vi"];
