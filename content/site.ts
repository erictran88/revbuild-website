import type { Localized } from "@/lib/i18n";

/** Brand lines stay in English in both languages. */
export const site = {
  name: "RevBuild",
  domain: "revbuild.vn",
  tagline: "Build Something with AI.",
  philosophy: "Learn. Apply. Build. Share.",
  model: "One Human. One AI. One Business.",
  support: "Human-led. AI-powered.",
  description: {
    vi: "RevBuild giúp người không rành công nghệ dùng AI vào việc đang làm, và giúp doanh nghiệp SME xây quy trình bán hàng với CRM và AI.",
    en: "RevBuild helps people without a technical background use AI in the work they already do, and helps small businesses build a sales process with CRM and AI.",
  } satisfies Localized,
};
