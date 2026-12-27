import type { Localized } from "@/lib/i18n";

export type NavItem = { href: string; label: Localized };

/** Sections of the homepage, always in the menu. */
export const homeNav: NavItem[] = [
  { href: "/#lo-trinh", label: { vi: "Lộ trình", en: "Roadmap" } },
  { href: "/#nguoi-va-ai", label: { vi: "Người và AI", en: "You and AI" } },
  { href: "/#giu-cho", label: { vi: "Workshop", en: "Workshop" } },
  { href: "/#doanh-nghiep", label: { vi: "Doanh nghiệp", en: "For companies" } },
];

/** Other pages. Only the ones opened in content/launch.ts are shown. */
export const mainNav: NavItem[] = [
  { href: "/learn", label: { vi: "Học", en: "Learn" } },
  { href: "/apply", label: { vi: "Ứng dụng", en: "Apply" } },
  { href: "/build", label: { vi: "Xây dựng", en: "Build" } },
  { href: "/services", label: { vi: "Workshop & Dịch vụ", en: "Workshops & Services" } },
  { href: "/about", label: { vi: "Về RevBuild", en: "About" } },
];

export const contactNav: NavItem = { href: "/contact", label: { vi: "Liên hệ", en: "Contact" } };

/** The two conversion paths: `workshop` for individuals, `project` for businesses. */
export const cta = {
  register: { vi: "Giữ chỗ", en: "Save a seat" },
  workshop: { vi: "Nhận lịch workshop", en: "Get Workshop Dates" },
  project: { vi: "Trao đổi dự\u00a0án\u00a0AI", en: "Discuss an AI Project" },
  guides: { vi: "Xem hướng dẫn AI", en: "Explore AI Guides" },
  solutions: { vi: "Xem giải pháp cho doanh nghiệp", en: "Explore AI Solutions" },
} satisfies Record<string, Localized>;
