import type { Localized } from "@/lib/i18n";

type AboutContent = {
  seo: { title: string; description: string };
  headline: string;
  intro: string;
  story: { title: string; paragraphs: string[] };
  philosophy: { title: string; items: { title: string; text: string }[] };
  model: { title: string; human: { title: string; items: string[] }; ai: { title: string; items: string[] }; claude: string };
  focus: { title: string; items: { title: string; text: string }[] };
  founder: { title: string };
};

export const about: Localized<AboutContent> = {
  vi: {
    seo: {
      title: "Về RevBuild: do một người xây, cùng AI",
      description: "RevBuild do Eric Tran sáng lập và vận hành cùng AI, để giúp mọi người học nhanh hơn, giải quyết vấn đề thật và xây ra thứ có ích.",
    },
    headline: "Một\u00a0người xây. AI\u00a0cùng\u00a0làm.",
    intro: "RevBuild bắt đầu từ một ý nghĩ đơn giản: AI nên giúp con người nhiều hơn là chỉ tự động hóa vài thao tác.",
    story: {
      title: "Vì sao có RevBuild",
      paragraphs: [
        "AI có thể giúp chúng ta học nhanh hơn, giải quyết vấn đề thật và xây những thứ trước đây quá khó hoặc quá tốn kém. Nhưng từ chỗ biết công cụ đến chỗ có kết quả vẫn còn một khoảng cách.",
        "RevBuild ra đời để đi qua khoảng cách đó một cách công khai: thử trên công việc thật, giữ lại cách làm có ích, và chia sẻ lại cho người khác.",
      ],
    },
    philosophy: {
      title: "Triết lý",
      items: [
        { title: "Học", text: "Tìm hiểu công cụ mới bằng cách dùng thử vào một việc cụ thể." },
        { title: "Ứng dụng", text: "Bắt đầu từ vấn đề, sau đó mới chọn AI hay không dùng AI." },
        { title: "Xây", text: "Làm ra bản dùng được sớm, để người dùng thật chỉ ra chỗ cần sửa." },
        { title: "Chia sẻ", text: "Ghi lại cách làm để người khác không phải bắt đầu từ đầu." },
      ],
    },
    model: {
      title: "Mô hình vận hành",
      human: { title: "Con người chịu trách nhiệm về", items: ["Chiến lược và quyết định", "Quan hệ với khách hàng", "Chất lượng của mọi thứ gửi đi", "Lời hứa và cam kết"] },
      ai: { title: "AI hỗ trợ", items: ["Nghiên cứu và phản biện", "Soạn thảo nội dung", "Phát triển sản phẩm và lập trình", "Tự động hóa công việc vận hành"] },
      claude: "Trợ lý AI chính mà RevBuild sử dụng là Claude, sản phẩm của Anthropic. RevBuild là đơn vị độc lập, không phải đối tác của Anthropic và không được Anthropic bảo chứng.",
    },
    focus: {
      title: "Trọng tâm",
      items: [
        { title: "Sales", text: "Tìm khách hàng, chuẩn bị cuộc gặp, theo sát cơ hội." },
        { title: "Marketing", text: "Nghiên cứu, lập kế hoạch và sản xuất nội dung." },
        { title: "Vận hành", text: "Tri thức nội bộ, báo cáo và các quy trình lặp lại." },
        { title: "Và xa hơn", text: "AI Agent, sản phẩm số và SaaS khi có vấn đề đáng giải." },
      ],
    },
    founder: { title: "Người sáng lập" },
  },
  en: {
    seo: {
      title: "About RevBuild: built by one person with AI",
      description: "RevBuild is founded and run by Eric Tran working with AI, to help people learn faster, solve real problems, and build useful things.",
    },
    headline: "Built by a human. Powered by AI.",
    intro: "RevBuild started with a simple idea: AI should help people do more than just automate tasks.",
    story: {
      title: "Why RevBuild exists",
      paragraphs: [
        "AI can help people learn faster, solve real problems, and build things that were previously difficult or expensive to create. Yet there is still a gap between knowing the tools and getting a result.",
        "RevBuild exists to cross that gap in the open: test on real work, keep what proves useful, and pass it on to others.",
      ],
    },
    philosophy: {
      title: "Our philosophy",
      items: [
        { title: "Learn", text: "Understand a new tool by using it on one specific task." },
        { title: "Apply", text: "Start from the problem, then decide whether AI is the answer." },
        { title: "Build", text: "Make a usable version early so real users can show what to fix." },
        { title: "Share", text: "Write down how it was done so others don't start from zero." },
      ],
    },
    model: {
      title: "Our operating model",
      human: { title: "The human is accountable for", items: ["Strategy and decisions", "Customer relationships", "The quality of everything delivered", "Promises and commitments"] },
      ai: { title: "AI supports", items: ["Research and critique", "Content drafting", "Product development and coding", "Automating operations"] },
      claude: "The main AI assistant RevBuild uses is Claude, a product of Anthropic. RevBuild is independent. It is not a partner of Anthropic and is not endorsed by Anthropic.",
    },
    focus: {
      title: "Our focus",
      items: [
        { title: "Sales", text: "Finding customers, preparing meetings, following up." },
        { title: "Marketing", text: "Research, planning, and producing content." },
        { title: "Business", text: "Internal knowledge, reporting, and repeated processes." },
        { title: "And beyond", text: "AI agents, digital products, and SaaS when a problem is worth solving." },
      ],
    },
    founder: { title: "Founder" },
  },
};
