import type { Localized } from "@/lib/i18n";

export type NavItem = { href: string; label: Localized };

/** Only the ones opened in content/launch.ts are shown. */
export const mainNav: NavItem[] = [
  { href: "/learn", label: { vi: "Thư viện", en: "Library" } },
  { href: "/personal", label: { vi: "Cá nhân", en: "Individuals" } },
  { href: "/business", label: { vi: "Doanh nghiệp", en: "Companies" } },
  { href: "/#eric", label: { vi: "Về Eric", en: "Eric" } },
  { href: "/apply", label: { vi: "Ứng dụng", en: "Apply" } },
  { href: "/build", label: { vi: "Xây dựng", en: "Build" } },
  { href: "/services", label: { vi: "Workshop & Dịch vụ", en: "Workshops & Services" } },
  { href: "/about", label: { vi: "Về RevBuild", en: "About" } },
];

export const contactNav: NavItem = { href: "/contact", label: { vi: "Liên hệ", en: "Contact" } };

/** `consult`, `personal` and `business` are in use. The others belong to pages that are not open yet. */
export const cta = {
  consult: { vi: "Nhận tư vấn", en: "Get advice" },
  personal: { vi: "Xem buổi 1:1", en: "See how it works" },
  business: { vi: "Xem cách triển khai", en: "See how it works" },
  workshop: { vi: "Nhận lịch workshop", en: "Get Workshop Dates" },
  project: { vi: "Trao đổi dự\u00a0án\u00a0AI", en: "Discuss an AI Project" },
  guides: { vi: "Xem hướng dẫn AI", en: "Explore AI Guides" },
  solutions: { vi: "Xem giải pháp cho doanh nghiệp", en: "Explore AI Solutions" },
} satisfies Record<string, Localized>;
