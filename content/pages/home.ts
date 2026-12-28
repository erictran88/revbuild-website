import type { Locale } from "@/lib/i18n";

type Section = { title: string; text: string };

export type HomeContent = {
  seo: { title: string; description: string };
  hero: Section & { accent: string };
  finder: {
    /** The sentence around the two choices: before role, before task. */
    sentence: [string, string];
    roleLabel: string;
    taskLabel: string;
    prompt: string;
    fillIn: string;
    noAccount: string;
    signUp: string;
    split: string;
    you: string;
    ai: string;
    next: Section & { button: string };
    read: string;
  };
  work: { title: string; when: string; parts: (Section & { pain: string })[]; button: string };
  /** `first`: folder names in content/articles, shown before the others. */
  library: { title: string; all: string; first: string[] };
  founder: Section & { button: string };
};

const vi: HomeContent = {
  seo: {
    title: "Tư vấn Sales và Marketing cho doanh nghiệp SME",
    description: "Làm rõ quy trình bán hàng và marketing trước, rồi đưa CRM và AI vào đúng chỗ. Chọn chỗ đang vướng để nhận ngay cách làm.",
  },
  hero: {
    title: "Sales và\u00a0Marketing đang vướng ở\u00a0đâu?",
    /** The part of the title in green. */
    accent: "đang vướng ở\u00a0đâu?",
    text: "RevBuild giúp doanh nghiệp SME làm rõ quy trình trước, rồi đưa CRM và AI vào. Chọn chỗ đang vướng để nhận ngay cách làm.",
  },
  finder: {
    sentence: ["Tôi là", "tuần nào cũng đau đầu\u00a0vì"],
    roleLabel: "Vai trò của bạn",
    taskLabel: "Chỗ đang vướng",
    prompt: "Đưa mẫu này cho Claude",
    fillIn: "Điền phần trong [ngoặc] rồi mới gửi.",
    noAccount: "Chưa có tài khoản Claude?",
    signUp: "Tạo miễn phí",
    split: "Ai làm phần nào",
    you: "Bạn",
    ai: "Claude",
    next: { title: "Muốn cả đội cùng làm\u00a0được?", text: "Eric cùng bạn dựng quy trình, rồi đưa CRM và AI vào.", button: "Trao đổi 30 phút" },
    read: "Đọc thêm:",
  },
  work: {
    title: "Ba việc RevBuild làm cùng đội\u00a0bạn",
    when: "Khi bạn gặp",
    parts: [
      { title: "Quy trình", text: "Thống nhất các bước bán hàng, và ai chịu trách nhiệm ở từng bước.", pain: "Mỗi người bán một kiểu, lead không ai theo đến cùng." },
      { title: "CRM", text: "Thiết lập theo quy trình đã chốt, chỉ giữ dữ liệu có người dùng đến.", pain: "Đã mua CRM mà đội không nhập, sếp vẫn phải hỏi từng người." },
      { title: "AI", text: "Claude tìm hiểu, soạn nháp và nhắc việc. Người của bạn duyệt trước khi gửi.", pain: "Đội mất nhiều giờ tìm hiểu khách, viết bài và soạn email." },
    ],
    button: "Xem cách triển khai",
  },
  library: { title: "Xem, đọc, rồi làm\u00a0thử", all: "Xem cả thư viện", first: ["crm-unclear-process", "content-week-with-ai", "pipeline-stage-definitions"] },
  founder: {
    title: "Eric Tran trực tiếp tư vấn cho\u00a0bạn",
    text: "15 năm bán phần mềm cho doanh nghiệp, phần lớn thời gian ngồi với người bán hàng và người quản lý để hiểu công việc của họ đang vướng\u00a0ở\u00a0đâu.",
    button: "Trao đổi 30 phút, miễn phí",
  },
};

/** The homepage exists in Vietnamese only. Add `en` here before opening English in content/launch.ts. */
export const home: { vi: HomeContent } & Partial<Record<Locale, HomeContent>> = { vi };
