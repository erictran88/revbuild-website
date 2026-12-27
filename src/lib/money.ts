import type { Locale } from "@/lib/i18n";

/** 499000 → "499.000đ" / "VND 499,000"; 12000000 → "12 triệu đồng" / "VND 12 million" */
export function formatVnd(amount: number, locale: Locale): string {
  const millions = amount / 1_000_000;
  const number = (n: number) => new Intl.NumberFormat(locale === "vi" ? "vi-VN" : "en-US").format(n);
  if (millions >= 1 && Number.isInteger(millions * 10)) {
    return locale === "vi" ? `${number(millions)} triệu đồng` : `VND ${number(millions)} million`;
  }
  return locale === "vi" ? `${number(amount)}đ` : `VND ${number(amount)}`;
}
