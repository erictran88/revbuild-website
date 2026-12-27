import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";

/** Reads and checks the language of a page. */
export async function getLocale(params: Promise<{ locale: string }>): Promise<Locale> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return locale;
}
