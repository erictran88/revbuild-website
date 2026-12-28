import type { Audience } from "@content/library";
import type { Localized } from "@/lib/i18n";

export const articleCategories = {
  fundamentals: { vi: "AI căn bản", en: "AI Fundamentals" },
  claude: { vi: "Claude thực hành", en: "Claude in Practice" },
  sales: { vi: "AI cho Sales", en: "AI for Sales" },
  marketing: { vi: "AI cho Marketing", en: "AI for Marketing" },
  productivity: { vi: "Năng suất", en: "AI for Productivity" },
  business: { vi: "AI cho doanh nghiệp", en: "AI for Business" },
  build: { vi: "Xây cùng AI", en: "Build with AI" },
} satisfies Record<string, Localized>;

/** Which half of the library an article belongs to. */
export const audienceOf = (category: ArticleCategory): Audience => (category === "sales" || category === "marketing" || category === "business" ? "business" : "individual");

export type ArticleCategory = keyof typeof articleCategories;
export const articleCategoryIds = Object.keys(articleCategories) as [ArticleCategory, ...ArticleCategory[]];
