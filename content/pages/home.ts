import type { Locale } from "@/lib/i18n";

type Section = { title: string; text: string };

export type HomeContent = {
  /** `social`: the wording shown when the page is shared. */
  seo: { title: string; description: string; social: { title: string; description: string } };
  hero: Section & { eyebrow: string; accent: string; note: string };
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
    /** The card beside the answer. Its words belong to each task, see content/tasks.ts */
    button: string;
    read: string;
  };
  work: { title: string; text: string; labels: { pain: string; work: string; get: string }; parts: { title: string; pain: string; work: string; get: string }[]; button: string };
  founder: { title: string; text: string[]; callTitle: string; steps: Section[]; button: string };
  /** `first`: folder names in content/articles, shown before the others. */
  library: { title: string; text: string; all: string; first: string[] };
  questions: { title: string; items: Section[] };
  closing: Section & { button: string; tryFirst: string };
};

const vi: HomeContent = {
  seo: {
    title: "Tư vấn Sales, Marketing và AI cho doanh nghiệp SME",
    description: "Chọn chỗ Sales và Marketing đang vướng, nhận ngay mẫu dùng với Claude. Cần làm cùng cả đội, RevBuild giúp bạn dựng quy trình, CRM và AI.",
    social: {
      title: "Sales và Marketing đang vướng ở đâu?",
      description: "Chọn chỗ đang vướng, nhận ngay mẫu dùng với Claude. Miễn phí, không cần để lại thông tin.",
    },
  },
  hero: {
    eyebrow: "Build Something with AI",
    title: "Sales và\u00a0Marketing đang vướng ở\u00a0đâu?",
    /** The part of the title in green. */
    accent: "đang vướng ở\u00a0đâu?",
    text: "Chọn vấn đề của bạn ở bên dưới để nhận một mẫu dùng ngay với Claude. Khi cần làm cùng cả đội, RevBuild giúp bạn dựng quy trình, rồi đưa CRM và AI vào.",
    note: "Miễn phí, không cần để lại thông tin.",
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
    button: "Trao đổi 30 phút",
    read: "Đọc thêm:",
  },
  work: {
    title: "Ba việc RevBuild làm cùng đội\u00a0bạn",
    text: "Làm theo thứ tự. Quy trình chưa rõ thì thêm công cụ chỉ thêm việc.",
    labels: { pain: "Khi bạn gặp", work: "RevBuild làm", get: "Bạn nhận được" },
    parts: [
      {
        title: "Quy trình",
        pain: "Mỗi người bán một kiểu, lead không ai theo đến cùng.",
        work: "Cùng đội bạn thống nhất các bước bán hàng và ai chịu trách nhiệm ở từng bước.",
        get: "Các giai đoạn bán hàng, điều kiện chuyển bước và quy tắc theo lead, viết thành tài liệu.",
      },
      {
        title: "CRM",
        pain: "Đã mua CRM mà đội không nhập, sếp vẫn phải hỏi từng người.",
        work: "Thiết lập CRM theo quy trình đã chốt, chỉ giữ dữ liệu có người dùng đến.",
        get: "CRM đã thiết lập, báo cáo cho quản lý và hướng dẫn cho từng vai trò.",
      },
      {
        title: "AI",
        pain: "Đội mất nhiều giờ tìm hiểu khách, viết bài và soạn email.",
        work: "Đưa Claude vào những việc lặp lại. Người của bạn duyệt trước khi gửi cho khách.",
        get: "Bộ mẫu theo việc của từng người và quy tắc dữ liệu nào được đưa vào AI.",
      },
    ],
    button: "Xem cách triển khai",
  },
  founder: {
    title: "Eric Tran trực tiếp tư vấn cho\u00a0bạn",
    text: [
      "Tôi có 15 năm bán phần mềm cho doanh nghiệp, phần lớn thời gian ngồi với người bán hàng và người quản lý để hiểu công việc của họ đang vướng ở đâu.",
      "RevBuild do một mình tôi vận hành cùng Claude. Claude tìm hiểu, soạn nháp và viết code. Tôi quyết định, kiểm tra và chịu trách nhiệm. Trang web bạn đang xem cũng được làm theo cách đó.",
    ],
    callTitle: "Buổi trao đổi 30 phút",
    steps: [
      { title: "Bạn kể chỗ đang vướng.", text: "Điền form ngắn, vài dòng là đủ." },
      { title: "Eric nhắn Zalo để hẹn giờ.", text: "Eric tự đọc và tự trả lời." },
      { title: "Hai bên trao đổi 30 phút.", text: "Bạn nghe thẳng nên bắt đầu từ đâu, và RevBuild có hợp với việc này không." },
    ],
    button: "Trao đổi 30 phút, miễn phí",
  },
  library: {
    title: "Xem, đọc, rồi làm\u00a0thử",
    text: "Bài viết và mẫu cho người làm Sales, Marketing muốn tự bắt đầu với Claude. Mỗi nội dung có một việc bạn thử được ngay hôm nay.",
    all: "Xem cả thư viện",
    first: ["crm-unclear-process", "content-week-with-ai", "pipeline-stage-definitions"],
  },
  questions: {
    title: "Trước khi bạn nhắn\u00a0Eric",
    items: [
      { title: "Đội tôi chưa dùng AI bao giờ, có bắt đầu được không?", text: "Được. Bạn có thể thử một mẫu ở đầu trang trước. Khi làm cùng cả đội, RevBuild bắt đầu từ quy trình, sau đó mới đưa AI vào từng việc." },
      { title: "Dữ liệu khách hàng của tôi có phải đưa vào AI không?", text: "Không cần cho lần thử đầu tiên. Các mẫu trên trang này đều dùng được với thông tin đã bỏ tên khách. Khi triển khai, hai bên thống nhất trước dữ liệu nào được đưa vào." },
      { title: "Chi phí thế nào?", text: "Các mẫu trên trang và buổi trao đổi 30 phút đều miễn phí. Phí triển khai được báo sau khi hai bên đã rõ phạm vi, và bạn đồng ý rồi mới bắt đầu." },
      { title: "Tôi đi làm một mình, chưa có đội thì sao?", text: "Bắt đầu ở Thư viện. Ở đó có mẫu riêng cho người bán hàng và người làm marketing tự dùng." },
    ],
  },
  closing: {
    title: "Đội bạn đang vướng ở\u00a0đâu?",
    text: "Kể cho Eric vài dòng. Nếu RevBuild không hợp, bạn sẽ được nói thẳng.",
    button: "Trao đổi 30 phút, miễn phí",
    tryFirst: "Thử một mẫu trước",
  },
};

/** The homepage exists in Vietnamese only. Add `en` here before opening English in content/launch.ts. */
export const home: { vi: HomeContent } & Partial<Record<Locale, HomeContent>> = { vi };
