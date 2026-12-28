import type { Localized } from "@/lib/i18n";

type PageIntro = { seo: { title: string; description: string }; headline: string; intro: string };

export const learnPage: Localized<PageIntro> = {
  vi: {
    seo: { title: "Thư viện AI: bài viết và mẫu yêu cầu làm sẵn", description: "Bài viết và mẫu yêu cầu cho Claude, chép về dùng ngay, cho giáo viên, nhân viên văn phòng, chuyên gia và đội bán hàng." },
    headline: "Xem, đọc, rồi làm\u00a0thử",
    intro: "Chọn phần dành cho bạn. Mỗi nội dung dừng ở một việc bạn thử được ngay hôm nay.",
  },
  en: {
    seo: { title: "Learn Practical AI: Guides and Articles", description: "Guides to using AI and Claude in sales, marketing, productivity, and business operations, written from real work." },
    headline: "Learn AI by doing.",
    intro: "Guides, notes, and opinions on bringing AI into your work. Each piece ends with something you can try right away.",
  },
};

export const applyPage: Localized<
  PageIntro & {
    alsoFor: string;
    note: string;
    detail: { problem: string; current: string; approach: string; workflow: string; tools: string; outcome: string; measures: string; note: string; others: string };
  }
> = {
  vi: {
    seo: { title: "AI ứng dụng trong Sales, Marketing và vận hành", description: "Các tình huống ứng dụng AI theo từng bộ phận: vấn đề, quy trình mẫu, công cụ và cách đo kết quả." },
    headline: "Đưa AI vào việc bạn đang\u00a0làm.",
    intro: "Chọn theo công việc của bạn. Mỗi tình huống chỉ rõ AI làm phần nào, con người quyết định ở đâu.",
    alsoFor: "Những việc AI có thể hỗ trợ",
    note: "Các tình huống ở đây là minh họa, không phải dự án khách hàng.",
    detail: {
      problem: "Vấn đề",
      current: "Cách làm thường thấy",
      approach: "Cách làm có AI",
      workflow: "Quy trình mẫu",
      tools: "Công cụ cần có",
      outcome: "Kết quả mong đợi",
      measures: "Nên đo trước và sau",
      note: "Tình huống minh họa. Hãy đo con số của chính đội bạn trước khi quyết định mở rộng.",
      others: "Tình huống khác",
    },
  },
  en: {
    seo: { title: "AI for Sales, Marketing, and Business", description: "AI use cases by business function: the problem, an example workflow, the tools involved, and how to measure it." },
    headline: "Put AI into the work you already do.",
    intro: "Choose by your job. Each use case shows which part AI does and where a person decides.",
    alsoFor: "Tasks AI can help with",
    note: "The use cases here are illustrative, not customer projects.",
    detail: {
      problem: "The problem",
      current: "How it is usually done",
      approach: "With AI",
      workflow: "Example workflow",
      tools: "Tools involved",
      outcome: "Expected impact",
      measures: "Measure before and after",
      note: "An illustrative use case. Measure your own team's numbers before deciding to expand.",
      others: "Other use cases",
    },
  },
};

export const buildPage: Localized<PageIntro & { problem: string; approach: string; workflow: string; next: string; visit: string }> = {
  vi: {
    seo: { title: "RevBuild đang xây gì: AI Agent, quy trình và công cụ", description: "Các sản phẩm, thử nghiệm và ý tưởng RevBuild đang xây cùng AI, kèm trạng thái của từng dự án." },
    headline: "Những thứ đang được\u00a0xây.",
    intro: "Sản phẩm, thử nghiệm và ý tưởng, mỗi thứ kèm trạng thái thật. Bản demo chỉ dùng dữ liệu công khai hoặc dữ liệu giả lập.",
    problem: "Vấn đề",
    approach: "Cách làm",
    workflow: "Ai làm phần nào",
    next: "Việc tiếp theo",
    visit: "Mở sản phẩm",
  },
  en: {
    seo: { title: "What RevBuild Is Building: Agents, Workflows, Tools", description: "Products, experiments, and concepts RevBuild is building with AI, each with its real status." },
    headline: "Things being built.",
    intro: "Products, experiments, and concepts, each with its real status. Demos only use public or synthetic data.",
    problem: "The problem",
    approach: "The approach",
    workflow: "Who does what",
    next: "What's next",
    visit: "Open product",
  },
};

export const servicesPage: Localized<
  PageIntro & {
    individual: { title: string; intro: string };
    business: { title: string; intro: string };
    fit: string;
    includes: string;
    from: string;
    quoted: string;
    waitlist: string;
    nextDate: string;
    larger: string;
    solo: { title: string; intro: string; items: { q: string; a: string }[] };
  }
> = {
  vi: {
    seo: { title: "Workshop AI và dịch vụ triển khai AI cho doanh nghiệp", description: "Workshop AI cho cá nhân và doanh nghiệp, triển khai AI workflow, AI Agent và dự án theo yêu cầu. Doanh nghiệp được tư vấn miễn phí 30 phút." },
    headline: "Học cùng\u00a0nhau, hoặc xây\u00a0cùng\u00a0nhau.",
    intro: "Cá nhân bắt đầu bằng workshop. Doanh nghiệp bắt đầu bằng 30 phút tư vấn miễn phí.",
    individual: { title: "Cho cá nhân", intro: "Học bằng cách làm một việc thật của bạn." },
    business: { title: "Cho doanh nghiệp", intro: "Bắt đầu nhỏ, xem kết quả, rồi mới quyết định làm tiếp." },
    fit: "Phù hợp với",
    includes: "Bạn nhận được",
    from: "Từ",
    quoted: "Báo giá sau buổi tư vấn miễn phí",
    waitlist: "Chưa mở lịch. Để lại thông tin, bạn sẽ được báo khi có ngày cụ thể.",
    nextDate: "Buổi gần nhất",
    larger: "Khi bài toán lớn hơn",
    solo: {
      title: "Làm việc với một\u00a0người thì sao?",
      intro: "Câu hỏi hợp lý. Đây là câu trả lời thẳng.",
      items: [
        { q: "Ai sẽ làm việc với tôi?", a: "Trực tiếp Eric, người sáng lập, từ buổi đầu đến lúc bàn giao. Không chuyển qua người khác." },
        { q: "Một người có làm kịp không?", a: "RevBuild chỉ nhận ít dự án cùng lúc và chốt phạm vi nhỏ ở mỗi giai đoạn. Nếu việc quá lớn, bạn sẽ được nói rõ từ buổi đầu." },
        { q: "Sau khi bàn giao, tôi có bị phụ thuộc không?", a: "Mỗi dự án có tài liệu đầy đủ để đội của bạn, hoặc một bên khác, có thể tiếp quản." },
        { q: "AI có tự quyết định thay tôi không?", a: "Không. AI soạn, tìm và đề xuất. Con người duyệt trước khi bất cứ thứ gì đến tay khách hàng của bạn." },
      ],
    },
  },
  en: {
    seo: { title: "AI Workshops and AI Implementation for Business", description: "AI workshops for individuals and teams, AI workflow implementation, AI agents, and custom projects. Businesses get a free 30-minute consultation." },
    headline: "Learn together, or build together.",
    intro: "Individuals start with a workshop. Businesses start with a free 30-minute consultation.",
    individual: { title: "For individuals", intro: "Learn by doing one real task of your own." },
    business: { title: "For businesses", intro: "Start small, see the result, then decide whether to continue." },
    fit: "A good fit for",
    includes: "What you get",
    from: "From",
    quoted: "Quoted after the free consultation",
    waitlist: "Dates aren't open yet. Leave your details and you'll hear when they are.",
    nextDate: "Next session",
    larger: "When the problem is bigger",
    solo: {
      title: "What is it like to work with one person?",
      intro: "A fair question. Here are straight answers.",
      items: [
        { q: "Who will I work with?", a: "Eric, the founder, directly, from the first call to handover. You won't be passed to someone else." },
        { q: "Can one person keep up?", a: "RevBuild takes on only a few projects at a time and keeps each phase small. If the work is too big, you will hear that in the first call." },
        { q: "Will I be locked in after handover?", a: "Every project comes with full documentation, so your team or another provider can take over." },
        { q: "Will AI make decisions for me?", a: "No. AI drafts, researches, and suggests. A person approves before anything reaches your customers." },
      ],
    },
  },
};

export const contactPage: Localized<PageIntro & { nextTitle: string; next: string[]; directTitle: string }> = {
  vi: {
    seo: { title: "Liên hệ RevBuild: tư vấn 1:1 và doanh nghiệp", description: "Kể việc bạn đang vướng. Eric trực tiếp đọc và nhắn lại qua Zalo. Doanh nghiệp được trao đổi 30 phút miễn phí." },
    headline: "Kể việc bạn đang\u00a0vướng",
    intro: "Mô tả ngắn là đủ. Bạn chưa cần biết giải pháp là gì.",
    nextTitle: "Sau khi bạn gửi",
    next: [
      "Eric trực tiếp đọc yêu cầu của bạn.",
      "Cá nhân: Eric nhắn Zalo, báo phí rồi hai bên mới chốt lịch.",
      "Doanh nghiệp: hai bên trao đổi 30 phút, miễn phí. Nếu chưa phù hợp, bạn sẽ được nói thẳng.",
    ],
    directTitle: "Liên hệ trực tiếp",
  },
  en: {
    seo: { title: "Contact RevBuild: AI Workshops and Projects", description: "Get AI workshop dates or discuss an AI project. Businesses get a free 30-minute consultation." },
    headline: "What do you want to do with AI?",
    intro: "A short description is enough. You don't need to know the solution yet.",
    nextTitle: "After you send this",
    next: [
      "Eric reads your request personally.",
      "Workshop sign-ups: you hear as soon as dates are set.",
      "Businesses: a 30-minute call, free of charge. If it isn't a fit, you will be told plainly.",
    ],
    directTitle: "Contact directly",
  },
};
