import type { Locale } from "@/lib/i18n";

type Section = { title: string; text: string };

export type HomeContent = {
  seo: { title: string; description: string };
  hero: Section & { primary: string; secondary: string };
  weeks: Section & { week: string; session: string; result: string; prompts: string; copy: string; copied: string; selected: string };
  split: Section & { you: string; ai: string; pick: string };
  register: Section & {
    /** Shown while nextPublicWorkshop (content/offers.ts) is empty. */
    dateLater: string;
    host: string;
    labels: { fullName: string; phone: string; goal: string; consent: string };
    submit: string;
    success: { title: string; withDate: string; noDate: string };
  };
  business: Section & { from: string; quoted: string };
};

const vi: HomeContent = {
  seo: {
    title: "Sáu tuần đưa AI vào công việc bán hàng",
    description: "Lộ trình miễn phí cho người làm Sales B2B: mỗi tuần một việc thật, kèm 12 mẫu yêu cầu AI chép về dùng ngay. Có workshop cùng Eric Tran.",
  },
  hero: {
    title: "Xây cách bán hàng\u00a0mới, mỗi\u00a0tuần một\u00a0khối",
    text: "Lộ trình miễn phí giúp người bán hàng B2B đưa AI vào việc đang làm, từng tuần một.",
    primary: "Bắt đầu từ tuần 1",
    secondary: "Giữ chỗ workshop",
  },
  weeks: {
    title: "Sáu tuần, sáu việc làm\u00a0xong",
    text: "Mỗi khối là một việc bạn dùng được ngay trong tuần. Mở một khối để xem cách làm và chép mẫu yêu cầu cho AI.",
    week: "Tuần", session: "Buổi", result: "Xong tuần này bạn có", prompts: "Mẫu yêu cầu cho AI",
    copy: "Chép mẫu này", copied: "Đã chép. Dán vào trợ lý AI của bạn.", selected: "Đã chọn sẵn, bấm Ctrl+C hoặc ⌘+C để chép.",
  },
  split: {
    title: "AI lo phần nặng. Bạn giữ phần quyết\u00a0định.",
    text: "Chọn một việc để xem ai làm bước nào.",
    you: "Bạn", ai: "AI", pick: "Chọn việc",
  },
  register: {
    title: "Mang một việc thật tới. Làm lại nó cùng\u00a0AI.",
    text: "Workshop dành cho người bán hàng B2B. Bạn chọn một việc đang làm hằng tuần, rồi cùng Eric làm lại việc đó với AI ngay trong buổi học.",
    dateLater: "Ngày học chưa chốt, người giữ chỗ được báo trước.",
    host: "Eric Tran hướng dẫn, 15 năm bán phần mềm cho doanh nghiệp.",
    labels: { fullName: "Tên của bạn", phone: "Số Zalo", goal: "Việc bạn muốn làm cùng AI", consent: "RevBuild được liên hệ với tôi qua Zalo về buổi học này" },
    submit: "Giữ chỗ",
    success: { title: "Đã giữ chỗ cho bạn.", withDate: "Eric sẽ nhắn Zalo để xác nhận.", noDate: "Eric sẽ nhắn Zalo cho bạn khi chốt ngày." },
  },
  business: {
    title: "Khi cả đội cùng xây",
    text: "Bắt đầu nhỏ bằng một buổi workshop, hoặc giao cho RevBuild một quy trình. Buổi tư vấn đầu tiên dài 30 phút và miễn phí.",
    from: "Từ", quoted: "Báo giá sau tư vấn",
  },
};

/** The homepage and the roadmap exist in Vietnamese only. Add `en` here before opening English in content/launch.ts. */
export const home: { vi: HomeContent } & Partial<Record<Locale, HomeContent>> = { vi };
