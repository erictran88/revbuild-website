import { liveLocales, livePages } from "@content/launch";
import type { Locale } from "@/lib/i18n";

/** Sections that can be switched on and off in content/launch.ts. /personal was removed: old links to it go to the homepage. */
const sections = ["/learn", "/personal", "/business", "/apply", "/build", "/services", "/about", "/contact"];
const sectionOf = (path: string) => `/${path.split("/")[1] ?? ""}`;

/** `path` has no language prefix: "/", "/learn", "/learn/some-article". Unknown paths count as live, so they get a real 404. */
export const isLivePage = (path: string) => !sections.includes(sectionOf(path)) || livePages.includes(sectionOf(path));
export const isLiveLocale = (locale: Locale) => liveLocales.includes(locale);
