import type { SceneName } from "@/components/iso";
import type { Localized } from "@/lib/i18n";

export const businessFunctions = {
  sales: {
    name: { vi: "AI cho Sales", en: "AI for Sales" },
    topics: {
      vi: ["Tìm khách hàng tiềm năng", "Tìm hiểu tài khoản", "Đánh giá lead", "Tiếp cận", "Chuẩn bị cuộc gặp", "Theo sát sau cuộc gặp"],
      en: ["Prospecting", "Account research", "Lead qualification", "Outreach", "Meeting preparation", "Follow-up"],
    },
  },
  marketing: {
    name: { vi: "AI cho Marketing", en: "AI for Marketing" },
    topics: {
      vi: ["Nghiên cứu thị trường", "Lập kế hoạch nội dung", "Viết nội dung", "Hỗ trợ chiến dịch", "Quy trình marketing"],
      en: ["Market research", "Content planning", "Content creation", "Campaign support", "Marketing workflows"],
    },
  },
  business: {
    name: { vi: "AI cho vận hành", en: "AI for Business" },
    topics: {
      vi: ["Quản lý tri thức", "Vận hành hằng ngày", "Báo cáo", "Trợ lý nội bộ", "Tự động hóa quy trình"],
      en: ["Knowledge management", "Daily operations", "Reporting", "Internal assistants", "Process automation"],
    },
  },
} satisfies Record<string, { name: Localized; topics: Localized<string[]> }>;
export type BusinessFunction = keyof typeof businessFunctions;

/** Who does each step. The person always owns the decisions. */
export type WorkStep = { who: "human" | "ai"; title: string; text: string };

export type UseCase = {
  slug: string;
  fn: BusinessFunction;
  scene: SceneName;
  title: Localized;
  summary: Localized;
  problem: Localized;
  current: Localized<string[]>;
  approach: Localized;
  workflow: Localized<WorkStep[]>;
  tools: Localized<string[]>;
  /** Expected effect in words. No numbers until there is a real project to back them up. */
  outcome: Localized;
  measures: Localized<string[]>;
};

export const useCases: UseCase[] = [
  {
    slug: "ai-prospecting",
    fn: "sales",
    scene: "funnel",
    title: { vi: "Tìm khách\u00a0hàng tiềm\u00a0năng cùng\u00a0AI", en: "AI Prospecting" },
    summary: { vi: "Tìm hiểu và chọn lọc khách hàng tiềm năng, có nguồn để kiểm tra.", en: "Research and qualify potential customers, with sources you can check." },
    problem: {
      vi: "Danh sách thì dài, nhưng đọc về từng công ty mất quá nhiều thời gian. Kết quả là sales gọi theo thứ tự trong file, thay vì gọi nơi đáng gọi nhất.",
      en: "The list is long, but reading up on each company takes too much time. So reps call in spreadsheet order instead of starting where it matters most.",
    },
    current: {
      vi: ["Xuất danh sách công ty từ nhiều nguồn", "Mở từng website, trang tin và mạng xã hội", "Ghi chú tay, mỗi người một kiểu", "Gửi cùng một mẫu tin cho tất cả"],
      en: ["Export company lists from several sources", "Open each website, news page, and social profile", "Take notes by hand, each person their own way", "Send the same template to everyone"],
    },
    approach: {
      vi: "Con người viết rõ thế nào là một khách hàng phù hợp. AI đọc thông tin công khai theo đúng tiêu chí đó, chấm điểm và dẫn nguồn. Con người chọn ai sẽ được liên hệ.",
      en: "A person writes down what a good-fit customer looks like. AI reads public information against those criteria, scores each company, and cites sources. A person chooses who gets contacted.",
    },
    workflow: {
      vi: [
        { who: "human", title: "Viết tiêu chí", text: "Ngành, quy mô, dấu hiệu đang có nhu cầu." },
        { who: "ai", title: "Tìm hiểu và chấm điểm", text: "Đọc thông tin công khai, nêu lý do và dẫn nguồn." },
        { who: "human", title: "Duyệt danh sách", text: "Kiểm tra nguồn, chọn nơi đáng gọi trước." },
        { who: "ai", title: "Soạn nháp lời mở đầu", text: "Dựa trên lý do đã được duyệt ở bước trước." },
        { who: "human", title: "Sửa và gửi", text: "Tin nhắn chỉ đi khi có người bấm gửi." },
      ],
      en: [
        { who: "human", title: "Write the criteria", text: "Industry, size, and signs of a current need." },
        { who: "ai", title: "Research and score", text: "Reads public information, gives reasons and sources." },
        { who: "human", title: "Approve the list", text: "Checks sources and picks who to call first." },
        { who: "ai", title: "Draft the opening", text: "Built on the reasons approved in the last step." },
        { who: "human", title: "Edit and send", text: "Nothing goes out until a person presses send." },
      ],
    },
    tools: {
      vi: ["Trợ lý AI có khả năng tìm kiếm web", "Bảng tính hoặc CRM bạn đang dùng", "Thông tin công khai của doanh nghiệp"],
      en: ["An AI assistant with web search", "The spreadsheet or CRM you already use", "Publicly available company information"],
    },
    outcome: {
      vi: "Sales dành ít thời gian hơn cho việc tra cứu và vào cuộc gọi với lý do rõ ràng để liên hệ.",
      en: "Reps spend less time looking things up and start each call with a clear reason for reaching out.",
    },
    measures: {
      vi: ["Thời gian tìm hiểu mỗi công ty", "Tỷ lệ công ty được duyệt sau khi AI chấm điểm", "Tỷ lệ phản hồi so với mẫu tin cũ"],
      en: ["Research time per company", "Share of AI-scored companies that get approved", "Reply rate compared with the old template"],
    },
  },
  {
    slug: "ai-content-workflow",
    fn: "marketing",
    scene: "flow",
    title: { vi: "Quy\u00a0trình nội\u00a0dung cùng\u00a0AI", en: "AI Content Workflow" },
    summary: { vi: "Nghiên cứu, lên dàn ý và viết nội dung mà vẫn giữ giọng của bạn.", en: "Research, plan, and write content while keeping your own voice." },
    problem: {
      vi: "Đội marketing nhỏ phải lo nhiều kênh. Khi giao hết cho AI thì bài nào cũng giống nhau, còn tự viết hết thì không kịp lịch đăng.",
      en: "Small marketing teams cover many channels. Hand everything to AI and every post sounds the same. Write it all by hand and the schedule slips.",
    },
    current: {
      vi: ["Nghĩ chủ đề vào sát ngày đăng", "Tìm tư liệu rời rạc", "Viết từ trang trắng", "Viết lại từ đầu cho từng kênh"],
      en: ["Choose topics right before the deadline", "Collect source material piecemeal", "Start from a blank page", "Rewrite from scratch for each channel"],
    },
    approach: {
      vi: "Con người giữ phần khó thay thế: góc nhìn, ví dụ thật và quyết định đăng. AI lo phần tốn công: gom tư liệu, dựng dàn ý, chuyển một bài gốc thành nhiều phiên bản.",
      en: "People keep the parts that are hard to replace: the angle, the real examples, and the decision to publish. AI does the heavy lifting: gathering material, outlining, and adapting one piece for several channels.",
    },
    workflow: {
      vi: [
        { who: "human", title: "Chọn chủ đề và góc nhìn", text: "Điều bạn tin và muốn người đọc nhớ." },
        { who: "ai", title: "Gom tư liệu, dựng dàn ý", text: "Kèm nguồn và những điểm còn thiếu dữ kiện." },
        { who: "human", title: "Thêm trải nghiệm thật", text: "Ví dụ, tình huống và số liệu của chính bạn." },
        { who: "ai", title: "Viết nháp theo từng kênh", text: "Từ một bài gốc, theo hướng dẫn giọng văn." },
        { who: "human", title: "Biên tập và đăng", text: "Kiểm tra dữ kiện rồi mới xuất bản." },
      ],
      en: [
        { who: "human", title: "Choose topic and angle", text: "What you believe and want readers to remember." },
        { who: "ai", title: "Gather and outline", text: "With sources, and notes on missing facts." },
        { who: "human", title: "Add real experience", text: "Your own examples, situations, and figures." },
        { who: "ai", title: "Draft for each channel", text: "From one core piece, following your voice guide." },
        { who: "human", title: "Edit and publish", text: "Facts are checked before anything goes live." },
      ],
    },
    tools: {
      vi: ["Trợ lý AI viết và nghiên cứu", "Tài liệu hướng dẫn giọng văn", "Lịch nội dung bạn đang dùng"],
      en: ["An AI assistant for research and writing", "A written voice guide", "The content calendar you already use"],
    },
    outcome: {
      vi: "Giữ được nhịp đăng đều mà nội dung vẫn có quan điểm riêng, vì phần trải nghiệm luôn do người viết đưa vào.",
      en: "A steady publishing rhythm with a point of view, because the experience always comes from the writer.",
    },
    measures: {
      vi: ["Thời gian từ ý tưởng đến bài đăng", "Số bài đúng lịch mỗi tháng", "Mức chỉnh sửa trên bản nháp của AI"],
      en: ["Time from idea to published piece", "Pieces published on schedule each month", "How heavily AI drafts are edited"],
    },
  },
  {
    slug: "ai-sales-assistant",
    fn: "sales",
    scene: "agent",
    title: { vi: "Trợ lý AI cho đội sales", en: "AI Sales Assistant" },
    summary: { vi: "Hỗ trợ tìm hiểu khách, chuẩn bị cuộc gặp và theo sát sau đó.", en: "Support for research, meeting preparation, and follow-up." },
    problem: {
      vi: "Chuẩn bị trước cuộc gặp và theo sát sau cuộc gặp là hai việc quan trọng nhất, cũng là hai việc hay bị bỏ qua nhất khi lịch dày.",
      en: "Preparing before a meeting and following up after it matter most, and they are the first things dropped when the calendar fills up.",
    },
    current: {
      vi: ["Đọc lướt lịch sử khách ngay trước giờ gặp", "Ghi chú rời trong sổ hoặc điện thoại", "Gửi email sau vài ngày, hoặc quên", "Quản lý phải hỏi từng người để biết tình hình"],
      en: ["Skim the customer history minutes before", "Keep notes in a notebook or phone", "Send the follow-up days later, or forget", "Managers ask each person for an update"],
    },
    approach: {
      vi: "AI lo phần chuẩn bị và phần ghi nhớ. Người bán lo cuộc trò chuyện và lời hứa với khách. Mọi email đều dừng ở bản nháp chờ duyệt.",
      en: "AI handles the preparation and the remembering. The salesperson handles the conversation and the promises. Every email stops at a draft for approval.",
    },
    workflow: {
      vi: [
        { who: "ai", title: "Tóm tắt hồ sơ khách", text: "Lịch sử trao đổi, việc còn dở, câu nên hỏi." },
        { who: "human", title: "Gặp khách hàng", text: "Lắng nghe, đặt câu hỏi, xây dựng quan hệ." },
        { who: "ai", title: "Tổng hợp và soạn nháp", text: "Ghi chú gọn, việc hai bên đã hứa, email theo sát." },
        { who: "human", title: "Sửa và gửi", text: "Chịu trách nhiệm về từng cam kết với khách." },
        { who: "ai", title: "Nhắc bước tiếp theo", text: "Đúng ngày hẹn, kèm bối cảnh lần trước." },
      ],
      en: [
        { who: "ai", title: "Brief on the customer", text: "Past conversations, open items, questions to ask." },
        { who: "human", title: "Meet the customer", text: "Listen, ask, and build the relationship." },
        { who: "ai", title: "Summarize and draft", text: "Clean notes, promises on both sides, a follow-up." },
        { who: "human", title: "Edit and send", text: "Owns every commitment made to the customer." },
        { who: "ai", title: "Remind the next step", text: "On the agreed day, with last time's context." },
      ],
    },
    tools: {
      vi: ["Trợ lý AI", "CRM hoặc nơi bạn đang lưu lịch sử khách hàng", "Email và lịch làm việc"],
      en: ["An AI assistant", "Your CRM, or wherever customer history lives", "Email and calendar"],
    },
    outcome: {
      vi: "Khách nhận được phản hồi sớm và đúng nội dung đã trao đổi. Quản lý nắm tình hình mà không cần hỏi từng người.",
      en: "Customers get a prompt reply that reflects what was said. Managers see where things stand without chasing each person.",
    },
    measures: {
      vi: ["Thời gian từ cuộc gặp đến email theo sát", "Tỷ lệ cuộc gặp có ghi chú đầy đủ", "Tỷ lệ bản nháp được dùng mà ít phải sửa"],
      en: ["Time from meeting to follow-up email", "Share of meetings with complete notes", "Share of drafts used with light editing"],
    },
  },
];
