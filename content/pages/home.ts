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
    next: Record<"individual" | "business", Section & { button: string }>;
    read: string;
  };
  library: { title: string; all: string };
  help: { title: string } & Record<"individual" | "business", Section & { points: string[]; button: string }>;
  founder: Section & { button: string };
};

const vi: HomeContent = {
  seo: {
    title: "Đưa AI vào việc bạn đang làm",
    description: "Chọn nghề và việc đang vướng, nhận ngay cách làm cùng AI. Tư vấn 1:1 cho người không rành công nghệ, và xây quy trình bán hàng với CRM và AI cho doanh nghiệp SME.",
  },
  hero: {
    title: "Việc nào đang lấy hết thời\u00a0gian của\u00a0bạn?",
    /** The part of the title in green. */
    accent: "thời\u00a0gian của\u00a0bạn?",
    text: "Chọn nghề và việc đang vướng. Bạn nhận ngay cách làm cùng Claude, không cần biết công nghệ.",
  },
  finder: {
    sentence: ["Tôi là", "tuần nào cũng đau đầu\u00a0vì"],
    roleLabel: "Nghề của bạn",
    taskLabel: "Việc đang vướng",
    prompt: "Đưa mẫu này cho Claude",
    fillIn: "Điền phần trong [ngoặc] rồi mới gửi.",
    noAccount: "Chưa có tài khoản Claude?",
    signUp: "Tạo miễn phí",
    split: "Ai làm phần nào",
    you: "Bạn",
    ai: "Claude",
    next: {
      individual: { title: "Muốn có người làm\u00a0cùng?", text: "Một buổi 1:1 với Eric, làm trên chính việc của bạn.", button: "Nhận tư vấn 1:1" },
      business: { title: "Muốn cả đội cùng làm\u00a0được?", text: "Eric cùng bạn dựng quy trình, rồi đưa CRM và AI vào.", button: "Trao đổi 30 phút" },
    },
    read: "Đọc thêm:",
  },
  library: { title: "Xem, đọc, rồi làm\u00a0thử", all: "Xem cả thư viện" },
  help: {
    title: "Khi bạn muốn có người làm\u00a0cùng",
    individual: {
      title: "Cá nhân: tư vấn 1:1",
      text: "Mang một việc thật tới, hai bên làm lại việc đó cùng Claude.",
      points: ["Thử AI rồi mà câu trả lời chung chung", "Tối nào cũng mang việc về nhà", "Không biết dữ liệu nào không nên đưa vào AI"],
      button: "Xem buổi 1:1",
    },
    business: {
      title: "Doanh nghiệp SME: Sales và Marketing",
      text: "Chốt quy trình trước, rồi đưa CRM và AI vào đúng chỗ.",
      points: ["Lead về nhưng không ai theo đến cùng", "Mỗi người bán một kiểu, dự báo theo cảm giác", "Đã mua CRM mà đội không nhập liệu"],
      button: "Xem cách triển khai",
    },
  },
  founder: {
    title: "Eric Tran trực tiếp tư vấn cho\u00a0bạn",
    text: "15 năm bán phần mềm cho doanh nghiệp, phần lớn thời gian ngồi với người bán hàng và người quản lý để hiểu công việc của họ đang vướng\u00a0ở\u00a0đâu.",
    button: "Kể việc bạn đang vướng",
  },
};

/** The homepage exists in Vietnamese only. Add `en` here before opening English in content/launch.ts. */
export const home: { vi: HomeContent } & Partial<Record<Locale, HomeContent>> = { vi };
