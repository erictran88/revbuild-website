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
    vi: "RevBuild giúp doanh nghiệp SME làm rõ quy trình Sales và Marketing, rồi đưa CRM và AI vào đúng chỗ.",
    en: "RevBuild helps small businesses get their sales and marketing process clear, then put CRM and AI where they fit.",
  } satisfies Localized,
};
