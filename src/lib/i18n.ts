export const locales = ["vi", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "vi";

/** A value that must exist in every language. TypeScript fails the build if one is missing. */
export type Localized<T = string> = Record<Locale, T>;

export const localeMeta: Record<Locale, { label: string; short: string; og: string }> = {
  vi: { label: "Tiếng Việt", short: "VI", og: "vi_VN" },
  en: { label: "English", short: "EN", og: "en_US" },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** localePath("vi", "/learn") → "/vi/learn"; localePath("vi", "/") → "/vi" */
export function localePath(locale: Locale, path = "/"): string {
  const clean = path === "/" ? "" : path.startsWith("/#") ? path.slice(1) : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${clean}`;
}

/** Swaps the locale prefix of a pathname, keeping the rest. */
export function switchLocalePath(pathname: string, target: Locale): string {
  const [, first, ...rest] = pathname.split("/");
  if (!first || !isLocale(first)) return localePath(target);
  return ["", target, ...rest].join("/").replace(/\/$/, "");
}

export function formatDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}
