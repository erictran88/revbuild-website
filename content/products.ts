import type { WorkStep } from "@content/use-cases";
import type { SceneName } from "@/components/iso";
import type { Localized } from "@/lib/i18n";

export const productCategories = {
  agents: { vi: "AI Agent", en: "AI Agents" },
  workflows: { vi: "Quy trình AI", en: "AI Workflows" },
  automation: { vi: "Tự động hóa", en: "Automation" },
  digital: { vi: "Sản phẩm số", en: "Digital Products" },
  saas: { vi: "SaaS & công cụ", en: "SaaS & Tools" },
} satisfies Record<string, Localized>;
export type ProductCategory = keyof typeof productCategories;

export const productStatuses = {
  concept: { vi: "Ý tưởng", en: "Concept" },
  experiment: { vi: "Đang thử nghiệm", en: "Experiment" },
  available: { vi: "Đã dùng được", en: "Available" },
} satisfies Record<string, Localized>;
export type ProductStatus = keyof typeof productStatuses;

/** Never add confidential customer work, source code, or real customer data here. */
export type Product = {
  slug: string;
  /** true = labelled as sample content, hidden from search engines and the sitemap. */
  placeholder: boolean;
  category: ProductCategory;
  status: ProductStatus;
  name: Localized;
  description: Localized;
  /** Either an image under /public (16:10) or one of the generated drawings. */
  cover: { image: string } | { scene: SceneName };
  /** Demo or product link, shown as a button on the detail page. */
  url?: string;
  detail: Localized<{ problem: string; approach: string; next: string[] }>;
  workflow?: Localized<WorkStep[]>;
};

export const products: Product[] = [
  {
    slug: "revbuild-website",
    placeholder: false,
    category: "digital",
    status: "available",
    name: { vi: "Website bạn đang xem", en: "The website you are on" },
    description: {
      vi: "revbuild.vn do một người và AI cùng làm, từ định vị, thiết kế đến code và kiểm thử.",
      en: "revbuild.vn was made by one person and AI, from positioning and design to code and testing.",
    },
    cover: { scene: "pair" },
    detail: {
      vi: {
        problem: "Một website song ngữ thường cần người viết nội dung, người thiết kế, lập trình viên và người kiểm thử. RevBuild chỉ có một người.",
        approach: "Chia việc theo thế mạnh. Con người giữ định hướng, quyết định và phần duyệt. AI phản biện, thiết kế, viết code và chạy kiểm thử. Bản đầu tiên được làm lại sau khi định vị thay đổi, và phần đó cũng do hai bên cùng làm.",
        next: ["Thay bài viết mẫu bằng nội dung chính thức", "Mở lịch workshop đầu tiên", "Đo xem người đọc quan tâm chủ đề nào nhất"],
      },
      en: {
        problem: "A bilingual website usually takes a writer, a designer, a developer, and a tester. RevBuild has one person.",
        approach: "Split the work by strength. The person keeps direction, decisions, and approval. AI challenges the plan, designs, writes code, and runs the tests. The first version was rebuilt after the positioning changed, and the two did that together as well.",
        next: ["Replace sample articles with published content", "Open dates for the first workshop", "Measure which topics readers care about most"],
      },
    },
    workflow: {
      vi: [
        { who: "human", title: "Viết định hướng", text: "Định vị, khách hàng, dịch vụ và giới hạn." },
        { who: "ai", title: "Phản biện", text: "Chỉ ra chỗ mâu thuẫn, đề xuất cách sửa." },
        { who: "human", title: "Quyết định", text: "Chọn đề xuất nào được làm." },
        { who: "ai", title: "Thiết kế, code, kiểm thử", text: "Dựng từng phần và tự kiểm tra lại." },
        { who: "human", title: "Duyệt và chịu trách nhiệm", text: "Về mọi nội dung được công bố." },
      ],
      en: [
        { who: "human", title: "Write the direction", text: "Positioning, audience, offers, and limits." },
        { who: "ai", title: "Challenge it", text: "Point out contradictions and suggest fixes." },
        { who: "human", title: "Decide", text: "Choose which suggestions get built." },
        { who: "ai", title: "Design, code, test", text: "Build each part and check the work." },
        { who: "human", title: "Approve and own it", text: "Accountable for everything published." },
      ],
    },
  },
  {
    slug: "sales-follow-up-assistant",
    placeholder: true,
    category: "agents",
    status: "concept",
    name: { vi: "Trợ lý theo sát khách hàng", en: "Sales Follow-up Assistant" },
    description: {
      vi: "AI đọc ghi chú cuộc họp, đề xuất bước tiếp theo và soạn nháp email để người phụ trách duyệt.",
      en: "AI reads meeting notes, suggests the next step, and drafts an email for a person to approve.",
    },
    cover: { scene: "agent" },
    detail: {
      vi: {
        problem: "Sau cuộc họp, việc theo sát khách hàng phụ thuộc vào trí nhớ và thời gian rảnh của từng người.",
        approach: "Thử cho AI soạn nháp từ ghi chú có sẵn. Mọi email đều dừng ở bước chờ duyệt, không có gì tự động gửi đi.",
        next: ["Đo tỷ lệ bản nháp được dùng mà không phải sửa nhiều", "Thử với ghi chú tiếng Việt viết tắt", "Xác định khi nào AI nên hỏi lại"],
      },
      en: {
        problem: "After a meeting, follow-up depends on each person's memory and spare time.",
        approach: "Test AI drafting from existing notes. Every email stops for approval and nothing is sent automatically.",
        next: ["Measure how many drafts are used without heavy editing", "Test with abbreviated Vietnamese notes", "Define when the AI should ask a question instead"],
      },
    },
  },
  {
    slug: "quote-to-order-flow",
    placeholder: true,
    category: "automation",
    status: "concept",
    name: { vi: "Luồng từ báo giá đến đơn hàng", en: "Quote-to-Order Flow" },
    description: {
      vi: "Báo giá được duyệt sẽ tự tạo đơn hàng, báo cho kế toán và lên lịch bàn giao.",
      en: "An approved quote creates the order, notifies accounting, and schedules the handover.",
    },
    cover: { scene: "flow" },
    detail: {
      vi: {
        problem: "Cùng một thông tin đơn hàng được nhập lại ở nhiều nơi, mỗi lần nhập là một lần có thể sai.",
        approach: "Lấy báo giá đã duyệt làm nguồn duy nhất, các bước sau đọc dữ liệu từ đó.",
        next: ["Xử lý báo giá bị sửa sau khi đã duyệt", "Ghi nhật ký từng bước để dễ tra lỗi", "Thử với đơn hàng giao nhiều đợt"],
      },
      en: {
        problem: "The same order details are typed into several places, and each entry is a chance for error.",
        approach: "Treat the approved quote as the single source, and let later steps read from it.",
        next: ["Handle quotes edited after approval", "Log each step so failures are easy to trace", "Test with orders delivered in stages"],
      },
    },
  },
  {
    slug: "weekly-sales-brief",
    placeholder: true,
    category: "workflows",
    status: "concept",
    name: { vi: "Bản tin doanh số hằng tuần", en: "Weekly Sales Brief" },
    description: {
      vi: "AI đọc số liệu bán hàng và viết một trang tóm tắt trước cuộc họp đầu tuần.",
      en: "AI reads the sales numbers and writes a one-page summary before the Monday meeting.",
    },
    cover: { scene: "system" },
    detail: {
      vi: {
        problem: "Cuộc họp doanh số tốn phần lớn thời gian để thống nhất con số, còn ít thời gian để quyết định.",
        approach: "Thống nhất định nghĩa trước: giá trị ký, doanh thu ghi nhận và tiền thu về là ba con số khác nhau. Sau đó AI mới viết tóm tắt và chỉ ra điểm bất thường.",
        next: ["Chốt định nghĩa từng chỉ số", "Đánh dấu cơ hội đứng yên quá lâu", "Thử với dữ liệu giả lập"],
      },
      en: {
        problem: "Sales meetings spend most of their time agreeing on the numbers and little on decisions.",
        approach: "Agree on definitions first: bookings, recognized revenue, and cash collected are three different numbers. Only then does AI write the summary and flag what looks unusual.",
        next: ["Lock the definition of each metric", "Flag deals that have been idle too long", "Test with synthetic data"],
      },
    },
  },
];
