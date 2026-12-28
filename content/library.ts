import type { Localized } from "@/lib/i18n";

/**
 * THE LIBRARY: videos, articles, ebooks and prompts, split between individuals and companies.
 *
 * - Videos and ebooks are added here. Articles live in content/articles, prompts in tasks.ts and sales-prompts.ts.
 * - A type with nothing in it is not shown, so empty lists are fine.
 */
export const audiences = ["individual", "business"] as const;
export type Audience = (typeof audiences)[number];

/**
 * The newest video goes first and is shown largest. YouTube is only contacted after a visitor presses play.
 * Example: { youtube: "dQw4w9WgXcQ", audience: "individual", title: "Soạn bài cùng AI", text: "Làm từ đầu đến cuối một tiết.", topic: "Giáo viên" }
 */
export const videos: { youtube: string; audience: Audience; title: string; text: string; topic: string }[] = [];

/**
 * A visitor asks for an ebook through the contact form and receives it on Zalo.
 * Example: { id: "mau-ai-van-phong", audience: "individual", title: "Mẫu AI cho người đi làm", text: "24 trang, PDF.", topic: "Văn phòng" }
 */
export const ebooks: { id: string; audience: Audience; title: string; text: string; topic: string }[] = [];

export type LibraryKind = "video" | "article" | "ebook" | "prompt";

export const libraryUi: Localized<{
  audience: string;
  audiences: Record<Audience, string>;
  kind: string;
  kinds: Record<LibraryKind | "all", string>;
  search: string;
  none: string;
  clear: string;
  salesTopic: string;
  play: string;
  open: string;
  newTab: string;
  copy: string;
  copied: string;
  selected: string;
}> = {
  vi: {
    audience: "Nội dung dành cho",
    audiences: { individual: "Cho cá nhân", business: "Cho doanh nghiệp" },
    kind: "Loại nội dung",
    kinds: { all: "Tất cả", video: "Video", article: "Bài viết", ebook: "Ebook", prompt: "Mẫu cho Claude" },
    search: "Tìm trong thư viện",
    none: "Chưa có nội dung nào khớp.",
    clear: "Xóa bộ lọc",
    salesTopic: "Người bán hàng",
    play: "Phát video",
    open: "Mở trong Claude",
    newTab: "tab mới",
    copy: "Chép mẫu",
    copied: "Đã chép. Dán vào ô chat của Claude.",
    selected: "Đã chọn sẵn, bấm Ctrl+C hoặc ⌘+C để chép.",
  },
  en: {
    audience: "Content for",
    audiences: { individual: "For individuals", business: "For companies" },
    kind: "Type of content",
    kinds: { all: "All", video: "Videos", article: "Articles", ebook: "Ebooks", prompt: "Claude prompts" },
    search: "Search the library",
    none: "Nothing matches yet.",
    clear: "Clear filters",
    salesTopic: "Salespeople",
    play: "Play video",
    open: "Open in Claude",
    newTab: "new tab",
    copy: "Copy prompt",
    copied: "Copied. Paste it into Claude.",
    selected: "Selected. Press Ctrl+C or ⌘+C to copy.",
  },
};
