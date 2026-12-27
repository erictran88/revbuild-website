import type { Locale } from "@/lib/i18n";

/** Headings have two tones: `lead` in black, `accent` in blue. */
type Heading = { lead: string; accent: string };
type Section = Heading & { label: string; text: string };

export type HomeContent = {
  seo: { title: string; description: string };
  hero: Heading & { badge: string; text: string; primary: string; secondary: string; stats: { value: string; label: string }[] };
  plan: Section & {
    author: { label: string; name: string; text: string };
    phase: string; week: string; session: string; result: string; practice: string; prompts: string; open: string; next: string; nextSession: string;
    learnTitle: string; learnText: string;
  };
  projects: Section & { levels: [string, string, string]; start: string; note: string };
  prompts: Section & { all: string; copy: string; copied: string; selected: string; close: string };
  offers: Section & { listTitle: string; badges: Record<string, string>; quoted: string; from: string; panelTitle: string; panelText: string; pickOne: string };
  register: Section & {
    steps: { title: string; text: string }[];
    formTitle: string;
    /** Shown while nextPublicWorkshop (content/offers.ts) is empty. */
    dateLater: string;
    labels: { fullName: string; phone: string; goal: string; consent: string };
    submit: string;
    success: { title: string; withDate: string; noDate: string };
  };
};

const vi: HomeContent = {
  seo: {
    title: "Lộ trình 6 tuần đưa AI vào công việc Sales",
    description: "Lộ trình miễn phí cho người làm Sales B2B: mỗi tuần học gì, làm gì, kèm 12 mẫu yêu cầu AI chép về dùng ngay. Có workshop cùng Eric Tran.",
  },
  hero: {
    badge: "Lộ trình miễn phí",
    lead: "Đưa AI vào công việc Sales trong 6\u00a0tuần,",
    accent: "mỗi tuần xong một\u00a0việc",
    text: "Kế hoạch từng tuần: học gì, làm gì, và mẫu yêu cầu AI nào chép về dùng được\u00a0ngay.",
    primary: "Xem lộ trình 6 tuần",
    secondary: "Lấy 12 mẫu AI miễn phí",
    stats: [
      { value: "6", label: "tuần, 3 giai đoạn" },
      { value: "12", label: "buổi tự học" },
      { value: "12", label: "mẫu yêu cầu AI" },
      { value: "15 năm", label: "Eric bán phần mềm B2B" },
    ],
  },
  plan: {
    label: "Lộ trình 6 tuần",
    lead: "Sáu tuần, ba giai đoạn,",
    accent: "làm trên việc thật của\u00a0bạn",
    text: "Mỗi tuần có hai buổi tự học và một kết quả cụ thể. Chọn một tuần để xem chi tiết.",
    author: { label: "Người soạn lộ trình", name: "Eric Tran", text: "15 năm bán phần mềm cho doanh nghiệp" },
    phase: "Giai đoạn", week: "Tuần", session: "Buổi", result: "Kết quả cuối tuần",
    practice: "Học cùng RevBuild",
    prompts: "Mẫu AI miễn phí của tuần này", open: "Xem mẫu",
    next: "Tiếp theo", nextSession: "Giữ chỗ workshop",
    learnTitle: "Workshop AI cho Sales B2B", learnText: "Làm việc của tuần này cùng Eric",
  },
  projects: {
    label: "Bài thực hành",
    lead: "Làm ra thứ dùng được,",
    accent: "không chỉ học cho\u00a0biết",
    text: "Ba mảng công việc, mỗi mảng ba mức. Bắt đầu từ mức cơ bản, dùng chính dữ liệu của bạn sau khi đã đổi\u00a0tên.",
    levels: ["Cơ bản", "Trung cấp", "Nâng cao"],
    start: "Bắt đầu từ",
    note: "Chưa biết nên bắt đầu từ việc nào?",
  },
  prompts: {
    label: "Kho mẫu miễn phí",
    lead: "12 mẫu yêu cầu AI,",
    accent: "chép về là\u00a0dùng",
    text: "Dùng được với trợ lý AI bạn đang có. Không cần để lại email.",
    all: "Tất cả", copy: "Chép mẫu này", copied: "Đã chép. Dán vào trợ lý AI của bạn.", selected: "Đã chọn sẵn, bấm Ctrl+C hoặc ⌘+C để chép.", close: "Đóng",
  },
  offers: {
    label: "Học và làm cùng Eric",
    lead: "Muốn có người đi cùng?",
    accent: "Bắt đầu bằng một\u00a0workshop",
    text: "Tự học theo lộ trình là đủ để bắt đầu. Workshop dành cho bạn nào muốn làm nhanh hơn, có người sửa ngay tại\u00a0chỗ.",
    listTitle: "Các cách làm việc cùng RevBuild",
    badges: { "public-workshop": "Cá nhân", "corporate-workshop": "Theo đội", "ai-workflow-starter": "Doanh nghiệp", "ai-business-workflow": "Doanh nghiệp", "custom-ai-project": "Doanh nghiệp" },
    quoted: "Báo giá sau buổi tư vấn miễn phí",
    from: "Từ",
    panelTitle: "Workshop AI cho Sales B2B",
    panelText: "Mang theo một việc bạn làm hằng tuần, ra về với cách làm việc đó cùng\u00a0AI.",
    pickOne: "Hoặc tự học từng việc",
  },
  register: {
    label: "Giữ chỗ",
    lead: "Giữ chỗ",
    accent: "workshop sắp\u00a0tới",
    text: "Chỉ cần tên, số Zalo và một việc bạn muốn làm cùng AI.",
    steps: [
      { title: "Để lại thông tin", text: "Ba ô, chưa tới một phút." },
      { title: "Eric nhắn Zalo cho bạn", text: "Báo ngày, địa điểm và cách thanh toán." },
      { title: "Mang một việc thật tới buổi học", text: "Đổi tên khách trước, rồi làm ngay tại chỗ." },
    ],
    formTitle: "Workshop AI cho Sales B2B",
    dateLater: "Ngày học chưa chốt, người giữ chỗ được báo trước",
    labels: { fullName: "Tên của bạn", phone: "Số Zalo", goal: "Việc bạn muốn làm cùng AI", consent: "RevBuild được liên hệ với tôi qua Zalo về buổi học này" },
    submit: "Giữ chỗ",
    success: { title: "Đã giữ chỗ cho bạn.", withDate: "Eric sẽ nhắn Zalo để xác nhận.", noDate: "Eric sẽ nhắn Zalo cho bạn khi chốt ngày." },
  },
};

/** The homepage and the roadmap exist in Vietnamese only. Add `en` here before opening English in content/launch.ts. */
export const home: { vi: HomeContent } & Partial<Record<Locale, HomeContent>> = { vi };
