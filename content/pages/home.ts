import type { Localized } from "@/lib/i18n";

type Path = { title: string; text: string; items: string[] };
type HomeContent = {
  seo: { title: string; description: string };
  hero: { headline: string; sub: string };
  lanes: { title: string; choose: string; human: string; ai: string; note: string };
  philosophy: { title: string; paragraphs: string[]; pillars: { name: string; text: string; link: string }[] };
  paths: { title: string; individual: Path; business: Path };
  cases: { title: string; intro: string; problem: string; approach: string; outcome: string; note: string };
  model: { title: string; text: string; humanItems: string[]; aiItems: string[] };
  latest: { title: string; intro: string; all: string };
};

export const home: Localized<HomeContent> = {
  vi: {
    seo: {
      title: "RevBuild | Học, ứng dụng và xây dựng cùng AI",
      description: "Hướng dẫn thực hành, workshop và giải pháp AI ứng dụng trong doanh nghiệp, bắt đầu từ Sales và Marketing. Do một người và AI cùng xây.",
    },
    hero: {
      headline: "Xây một thứ có\u00a0ích với\u00a0AI.",
      sub: "Học cách sử dụng AI, ứng dụng vào những vấn đề thực tế và xây dựng những sản phẩm, hệ thống tạo ra giá trị cho công việc và kinh doanh.",
    },
    lanes: {
      title: "Người và AI chia việc thế nào?",
      choose: "Chọn một ví dụ",
      human: "Con người",
      ai: "AI",
      note: "Quy trình minh họa, không phải dự án khách hàng.",
    },
    philosophy: {
      title: "AI không chỉ để học. AI là để\u00a0xây.",
      paragraphs: [
        "Nhiều người đã thử vài công cụ AI rồi dừng ở đó, vì chưa biến được chúng thành kết quả trong công việc.",
        "RevBuild đi tiếp phần còn lại: hiểu AI làm được gì, đưa vào một vấn đề thật, xây ra thứ dùng được, rồi chia sẻ lại cách làm.",
      ],
      pillars: [
        { name: "Học", text: "Hiểu công cụ và phương pháp qua hướng dẫn thực hành.", link: "Xem hướng dẫn" },
        { name: "Ứng dụng", text: "Đưa AI vào Sales, Marketing, vận hành và năng suất.", link: "Xem ứng dụng" },
        { name: "Xây", text: "Tạo quy trình, AI Agent, công cụ và sản phẩm số.", link: "Xem sản phẩm" },
        { name: "Chia sẻ", text: "Ghi lại điều học được, cả phần chưa thành công.", link: "Đọc bài mới" },
      ],
    },
    paths: {
      title: "Bạn muốn bắt đầu từ đâu?",
      individual: {
        title: "Cho cá nhân",
        text: "Học và xây dựng cùng AI.",
        items: ["Hướng dẫn AI thực hành", "Cách dùng Claude trong công việc", "Quy trình làm việc năng suất hơn", "Workshop mở cho mọi người"],
      },
      business: {
        title: "Cho doanh nghiệp",
        text: "Biến AI thành giá trị kinh doanh.",
        items: ["Workshop AI cho đội ngũ", "Tìm việc phù hợp để đưa AI vào", "Triển khai quy trình có AI", "AI Agent và dự án theo yêu cầu"],
      },
    },
    cases: {
      title: "Ứng dụng thực tế",
      intro: "Ba việc phù hợp để thử trước, vì lặp lại thường xuyên và luôn có người duyệt kết quả.",
      problem: "Vấn đề",
      approach: "AI làm gì",
      outcome: "Kết quả mong đợi",
      note: "Đây là các tình huống minh họa. Kết quả thực tế phụ thuộc vào dữ liệu và cách làm của từng đội.",
    },
    model: {
      title: "Nhỏ có chủ đích. Xây\u00a0cùng\u00a0AI.",
      text: "RevBuild do một người sáng lập và vận hành, làm việc cùng AI. Phán đoán và kinh nghiệm kinh doanh đến từ con người. Tốc độ nghiên cứu, viết và xây dựng đến từ AI.",
      humanItems: ["Chiến lược", "Quyết định", "Quan hệ khách hàng", "Chất lượng và trách nhiệm"],
      aiItems: ["Nghiên cứu", "Phân tích", "Soạn thảo nội dung", "Lập trình và tự động hóa"],
    },
    latest: { title: "Bài viết mới", intro: "Hướng dẫn và ghi chép từ quá trình làm thật.", all: "Tất cả bài viết" },
  },
  en: {
    seo: {
      title: "RevBuild | Learn, Apply, and Build with AI",
      description: "Practical guides, workshops, and AI solutions for business, starting with sales and marketing. Built by one person working with AI.",
    },
    hero: {
      headline: "Build Something with\u00a0AI.",
      sub: "Learn how to use AI, apply it to real problems, and build products and systems that create value for you and your business.",
    },
    lanes: {
      title: "How do people and AI split the work?",
      choose: "Choose an example",
      human: "Human",
      ai: "AI",
      note: "An illustrative workflow, not a customer project.",
    },
    philosophy: {
      title: "AI is not just something to learn. It's something to build with.",
      paragraphs: [
        "Many people try a few AI tools and stop there, because the tools never turn into results in their work.",
        "RevBuild covers the rest of the way: learn what AI can do, apply it to a real problem, build something useful, then share how it was done.",
      ],
      pillars: [
        { name: "Learn", text: "Understand tools and methods through practical guides.", link: "See guides" },
        { name: "Apply", text: "Put AI to work in sales, marketing, operations, and productivity.", link: "See applications" },
        { name: "Build", text: "Create workflows, AI agents, tools, and digital products.", link: "See products" },
        { name: "Share", text: "Write down what was learned, including what didn't work.", link: "Read the latest" },
      ],
    },
    paths: {
      title: "Where do you want to start?",
      individual: {
        title: "For individuals",
        text: "Learn and build with AI.",
        items: ["Practical AI guides", "Using Claude at work", "More productive workflows", "Workshops open to everyone"],
      },
      business: {
        title: "For businesses",
        text: "Turn AI into business value.",
        items: ["AI workshops for teams", "Finding the right use case", "AI workflow implementation", "AI agents and custom projects"],
      },
    },
    cases: {
      title: "Practical applications",
      intro: "Three good places to start, because the work repeats often and a person always approves the result.",
      problem: "Problem",
      approach: "What AI does",
      outcome: "Expected outcome",
      note: "These are illustrative use cases. Actual results depend on each team's data and way of working.",
    },
    model: {
      title: "Small by design. Built with AI.",
      text: "RevBuild is built and run by one human founder working alongside AI. Judgment and business experience come from the person. Speed in research, writing, and building comes from AI.",
      humanItems: ["Strategy", "Decisions", "Customer relationships", "Quality and accountability"],
      aiItems: ["Research", "Analysis", "Content drafting", "Coding and automation"],
    },
    latest: { title: "Latest insights", intro: "Guides and notes from doing the work.", all: "All articles" },
  },
};

/** Closing section. Pages choose the variant that fits their visitor. */
export const finalCta: Localized<Record<"both" | "workshop" | "project", { title: string; text: string }>> = {
  vi: {
    both: { title: "Có ý tưởng? Cùng xây với\u00a0AI.", text: "Tự học từ hướng dẫn, hoặc kể cho RevBuild nghe bài toán của bạn." },
    workshop: { title: "Học nhanh hơn khi làm trên việc\u00a0của\u00a0bạn.", text: "Để lại thông tin, RevBuild sẽ báo khi có lịch workshop." },
    project: { title: "Có một việc muốn giao cho\u00a0AI?", text: "Doanh nghiệp được tư vấn miễn phí 30 phút để xem việc đó có phù hợp không." },
  },
  en: {
    both: { title: "Have an idea? Let's build something with AI.", text: "Learn from the guides, or tell RevBuild about the problem you want to solve." },
    workshop: { title: "Learn faster by working on your own task.", text: "Leave your details and RevBuild will tell you when dates open." },
    project: { title: "Have a task in mind for AI?", text: "Businesses get a free 30-minute consultation to see whether it's a good fit." },
  },
};
