import type { InquiryType } from "@content/inquiry-types";
import type { Localized } from "@/lib/i18n";

/**
 * WORKSHOPS, SERVICES AND PRICES: the only file to edit when an offer or a price changes.
 *
 * - showPrices: false hides every price on the site at once.
 * - price: null shows "quoted after a conversation" for that offer.
 * - hidden: true removes the offer from the site.
 */
export const showPrices = true;

/**
 * Next public workshop. While null, the site collects a waiting list.
 * Example: { date: "2027-03-14", detail: { vi: "9:00–12:00, TP.HCM", en: "9:00–12:00, Ho Chi Minh City" } }
 */
export const nextPublicWorkshop: { date: string; detail: Localized } | null = null;

export type Offer = {
  id: string;
  audience: "individual" | "business";
  hidden?: boolean;
  /** Featured offers are shown first and larger. */
  featured: boolean;
  inquiry: InquiryType;
  name: Localized;
  description: Localized;
  fit: Localized;
  deliverables: Localized<string[]>;
  price: { from: number; unit: Localized } | null;
};

export const offers: Offer[] = [
  {
    id: "public-workshop",
    audience: "individual",
    featured: true,
    inquiry: "public-workshop",
    name: { vi: "Workshop AI cho cá nhân", en: "Public AI Workshop" },
    description: {
      vi: "Mang đến một việc bạn đang làm hằng tuần. Trong buổi học, bạn làm lại việc đó cùng AI.",
      en: "Bring one task you do every week. During the session, you redo that task with AI.",
    },
    fit: { vi: "Người đi làm, freelancer, founder muốn dùng AI vào việc thật.", en: "Professionals, freelancers, and founders who want to use AI for real work." },
    deliverables: {
      vi: ["Thực hành trên chính việc của bạn", "Bộ mẫu yêu cầu AI để dùng lại", "Cách kiểm tra kết quả của AI trước khi dùng"],
      en: ["Hands-on practice with your own task", "A set of reusable AI prompts", "How to check AI output before you use it"],
    },
    price: { from: 499_000, unit: { vi: "người", en: "person" } },
  },
  {
    id: "corporate-workshop",
    audience: "business",
    featured: true,
    inquiry: "corporate-workshop",
    name: { vi: "Workshop AI cho doanh nghiệp", en: "Corporate AI Workshop" },
    description: {
      vi: "Một buổi cho cả đội, dùng tình huống lấy từ công việc của công ty bạn.",
      en: "One session for the whole team, using situations taken from your company's own work.",
    },
    fit: { vi: "Đội Sales, Marketing hoặc vận hành muốn bắt đầu dùng AI cùng một cách.", en: "Sales, marketing, or operations teams who want to start using AI the same way." },
    deliverables: {
      vi: ["Trao đổi trước để chọn tình huống phù hợp", "Thực hành theo nhóm công việc", "Danh sách việc nên thử với AI sau buổi học"],
      en: ["A call beforehand to choose the right situations", "Practice grouped by role", "A list of tasks to try with AI afterwards"],
    },
    price: { from: 12_000_000, unit: { vi: "buổi", en: "session" } },
  },
  {
    id: "ai-workflow-starter",
    audience: "business",
    featured: true,
    inquiry: "ai-workflow",
    name: { vi: "AI Workflow Starter", en: "AI Workflow Starter" },
    description: {
      vi: "Chọn một việc lặp lại, xây quy trình có AI cho việc đó, chạy thử với người đang làm rồi bàn giao.",
      en: "Pick one repeated task, build an AI workflow for it, test it with the people doing the work, then hand it over.",
    },
    fit: { vi: "Doanh nghiệp muốn thấy AI chạy được ở một chỗ trước khi đầu tư thêm.", en: "Businesses that want to see AI work in one place before investing further." },
    deliverables: {
      vi: ["Một quy trình dùng được trong công việc hằng ngày", "Tài liệu hướng dẫn và quy tắc dữ liệu", "Số liệu trước và sau để quyết định bước tiếp"],
      en: ["One workflow ready for daily use", "A user guide and data rules", "Before-and-after numbers to decide what comes next"],
    },
    price: null,
  },
  {
    id: "ai-business-workflow",
    audience: "business",
    featured: false,
    inquiry: "ai-workflow",
    name: { vi: "AI Business Workflow", en: "AI Business Workflow" },
    description: {
      vi: "Cải tiến một quy trình đi qua nhiều người hoặc nhiều bộ phận, ví dụ từ lead đến báo giá.",
      en: "Improve a process that crosses several people or teams, such as lead to quote.",
    },
    fit: { vi: "SME đã rõ quy trình hiện tại và có người phụ trách.", en: "SMEs with a clear current process and someone who owns it." },
    deliverables: {
      vi: ["Sơ đồ quy trình trước và sau", "Các bước có AI, có điểm con người duyệt", "Bàn giao và hướng dẫn cho từng vai trò"],
      en: ["A map of the process before and after", "AI steps with human approval points", "Handover and guidance for each role"],
    },
    price: null,
  },
  {
    id: "custom-ai-project",
    audience: "business",
    featured: false,
    inquiry: "custom-project",
    name: { vi: "Custom AI Project", en: "Custom AI Project" },
    description: {
      vi: "AI Agent, công cụ nội bộ hoặc sản phẩm số có yêu cầu riêng.",
      en: "An AI agent, internal tool, or digital product with its own requirements.",
    },
    fit: { vi: "Bài toán đã rõ nhưng chưa có công cụ sẵn nào phù hợp.", en: "A clear problem that no existing tool solves well." },
    deliverables: {
      vi: ["Giai đoạn tìm hiểu để chốt phạm vi", "Bản dùng thử trước khi làm đầy đủ", "Tài liệu để người khác có thể tiếp quản"],
      en: ["A discovery phase to agree on scope", "A trial version before the full build", "Documentation so someone else could take over"],
    },
    price: null,
  },
];

export const visibleOffers = offers.filter((o) => !o.hidden);
