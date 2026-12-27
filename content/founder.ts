import type { Localized } from "@/lib/i18n";

/** Only publish credentials that are true and that you can back up. */
export const founder: {
  name: string;
  role: Localized;
  bio: Localized<string[]>;
  /** Path under /public, e.g. "/images/founder.jpg" (portrait, 4:5). Nothing is shown while null. */
  photo: string | null;
  links: { label: string; href: string }[];
} = {
  name: "Eric Tran",
  role: { vi: "Founder, RevBuild", en: "Founder of RevBuild" },
  bio: {
    vi: [
      "Eric có 15 năm kinh nghiệm bán phần mềm cho doanh nghiệp. Phần lớn thời gian đó là ngồi với người bán hàng và người quản lý để hiểu công việc của họ đang vướng ở đâu.",
      "RevBuild là nơi Eric dùng kinh nghiệm đó cùng AI để thử, xây và chia sẻ những cách làm có ích.",
    ],
    en: [
      "Eric has 15 years of experience selling software to businesses. Much of that time was spent with salespeople and managers, understanding where their work gets stuck.",
      "RevBuild is where Eric combines that experience with AI to test, build, and share what turns out to be useful.",
    ],
  },
  photo: null,
  links: [],
};
