import { home } from "@content/pages/home";
import type { Locale } from "@/lib/i18n";

/** Homepage copy, in Vietnamese where a translation does not exist yet. */
export const homeFor = (locale: Locale) => home[locale] ?? home.vi;
