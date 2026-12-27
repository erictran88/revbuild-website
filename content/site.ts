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
    vi: "RevBuild là nơi học, ứng dụng và xây dựng cùng AI, bắt đầu từ Sales, Marketing và vận hành doanh nghiệp.",
    en: "RevBuild is a place to learn, apply, and build with AI, starting with sales, marketing, and business operations.",
  } satisfies Localized,
};
