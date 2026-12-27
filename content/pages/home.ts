import type { Localized } from "@/lib/i18n";

/** A sentence of the sample email: as AI wrote it, or struck out and rewritten by a person. */
export type Marked = string | { cut: string; add: string };

type HomeContent = {
  seo: { title: string; description: string };
  hero: { headline: [string, string]; intro: string };
  /** Shown while nextPublicWorkshop (content/offers.ts) is empty. */
  noDate: { hero: string; bar: string };
  example: {
    label: string;
    tabs: { notes: string; draft: string; final: string };
    notesTitle: string;
    notes: string[];
    to: string;
    hello: string;
    opening: Marked[];
    points: string[];
    closing: Marked[];
    key: { ai: [string, string]; person: [string, string]; sample: string };
  };
  tasks: {
    title: string;
    intro: string;
    pick: { title: string; text: string; rows: { company: string; reason: string; decision: string; verdict: "first" | "later" | "no" }[] };
    prepare: { title: string; text: string; keep: string[]; cut: string; add: string };
  };
  takeaway: { title: string; items: string[]; promptTitle: string; prompt: string[]; copy: string; hint: string; copied: string; selected: string };
  instructor: { title: string; paragraphs: string[]; photoAlt: string };
  questions: { q: string; a: string }[];
  register: {
    title: string;
    price: string;
    date: string;
    place: string;
    dateLater: string;
    labels: { fullName: string; phone: string; goal: string; consent: string };
    submit: string;
    success: { title: string; withDate: string; noDate: string };
  };
  business: { title: string; text: string; from: string; link: string };
};

export const home: Localized<HomeContent> = {
  vi: {
    seo: {
      title: "Workshop AI cho người làm Sales B2B",
      description: "Mang theo một việc sales bạn làm hằng tuần, ra về với cách làm việc đó cùng AI: email theo sát, chọn khách để gọi, chuẩn bị cuộc gặp.",
    },
    hero: {
      headline: ["AI viết nháp.", "Bạn chốt deal."],
      intro: "Workshop cho người làm Sales B2B. Mang theo một việc bạn làm hằng tuần, ra về với cách làm việc đó cùng\u00a0AI.",
    },
    noDate: { hero: "Ngày học chưa chốt. Người giữ chỗ được báo\u00a0trước.", bar: "Báo ngày qua Zalo" },
    example: {
      label: "Một email theo sát, qua ba bước",
      tabs: { notes: "Bạn ghi chú", draft: "AI viết nháp", final: "Bạn sửa lại" },
      notesTitle: "Họp anh Minh, Cty An Phát",
      notes: ["báo giá = 1 file Excel, 3 người cùng sửa", "tháng trước gửi nhầm giá cũ cho khách!!", "hỏi: có xuất đúng mẫu báo giá của họ ko?", "muốn xem demo sớm, chị Lan (kế toán) cùng dự", "mình hứa gửi file mẫu"],
      to: "Gửi anh Minh, Công ty An Phát",
      hello: "Chào anh Minh,",
      opening: [
        { cut: "Cảm ơn anh đã dành thời gian quý báu để trao đổi cùng em.", add: "Chuyện gửi nhầm giá cũ, em hiểu vì sao anh muốn xử lý sớm." },
        " Em ghi lại ba ý chính:",
      ],
      points: ["Ba người cùng sửa một file Excel báo giá.", "Báo giá xuất ra phải đúng mẫu của công ty anh.", "Chị Lan sẽ cùng xem demo."],
      closing: [
        "Em gửi file mẫu ",
        { cut: "trong thời gian sớm nhất", add: "trước 17h thứ Năm" },
        ". ",
        { cut: "Anh cho em biết lịch phù hợp nhé.", add: "Em giữ 14h thứ Ba để demo, anh và chị Lan tiện không ạ?" },
      ],
      key: { ai: ["Mực xanh", "là AI viết"], person: ["Bút đỏ", "là bạn sửa"], sample: "Ví dụ với tên giả" },
    },
    tasks: {
      title: "Không học lý\u00a0thuyết. Làm việc của\u00a0bạn.",
      intro: "Email theo sát ở trên là một việc. Hai việc khác cũng hợp để làm trong buổi học, vì tuần nào sales cũng phải\u00a0làm.",
      pick: {
        title: "Chọn công ty đáng gọi trước",
        text: "AI đọc thông tin công khai và nêu lý do. Bạn quyết định gọi\u00a0ai.",
        rows: [
          { company: "Phân phối thiết bị bếp", reason: "Đang tuyển 5 nhân viên kinh doanh, vừa mở kho thứ\u00a0hai.", decision: "Gọi trước", verdict: "first" },
          { company: "Dịch vụ kho lạnh", reason: "Giám đốc kinh doanh mới nhận việc tháng này.", decision: "Tuần sau", verdict: "later" },
          { company: "Nội thất văn phòng", reason: "Đang tuyển kế toán, có thể cần phần mềm mới.", decision: "Bỏ, đoán mò", verdict: "no" },
        ],
      },
      prepare: {
        title: "Chuẩn bị cuộc gặp",
        text: "AI gom lại lịch sử và gợi ý câu hỏi. Bạn giữ câu đáng\u00a0hỏi.",
        keep: ["Lần gửi nhầm giá vừa rồi, bên anh phát hiện bằng cách\u00a0nào?", "Nếu không đổi gì, quý sau chuyện này còn lặp lại\u00a0không?"],
        cut: "Anh có hài lòng với quy trình hiện tại không?",
        add: "Ngoài anh, ai là người ký duyệt?",
      },
    },
    takeaway: {
      title: "Bạn mang về thứ dùng được ngay hôm\u00a0sau",
      items: ["Một việc của chính bạn, đã làm lại cùng AI", "Bộ mẫu yêu cầu AI cho công việc sales", "Cách kiểm tra kết quả của AI trước khi gửi khách"],
      promptTitle: "Lấy thử một mẫu",
      prompt: [
        "Đây là ghi chú cuộc họp của tôi với khách hàng: [dán ghi chú, đã đổi tên].",
        "Viết email theo sát, tối đa 120 chữ, xưng em.",
        "Mở đầu bằng vấn đề khách lo nhất, không cảm ơn chung chung.",
        "Nhắc lại việc tôi đã hứa. Kết bằng một câu hỏi có ngày giờ cụ thể.",
        "Chỗ nào ghi chú không có, hỏi lại tôi, không tự đoán.",
      ],
      copy: "Chép mẫu này",
      hint: "Dùng được với trợ lý AI bạn đang có",
      copied: "Đã chép. Dán vào trợ lý AI của bạn.",
      selected: "Đã chọn sẵn, bấm Ctrl+C hoặc ⌘+C để chép.",
    },
    instructor: {
      title: "Người hướng dẫn cũng là người đi\u00a0bán",
      paragraphs: [
        "Eric Tran có 15 năm bán phần mềm cho doanh nghiệp. Email theo sát, danh sách công ty, câu hỏi trước giờ gặp khách là việc Eric làm mỗi\u00a0tuần.",
        "RevBuild là một người làm việc cùng AI. Eric trực tiếp hướng dẫn, và trả lời bạn sau khi bạn giữ\u00a0chỗ.",
      ],
      photoAlt: "Eric Tran",
    },
    questions: [
      { q: "Dữ liệu khách hàng thì\u00a0sao?", a: "Bạn đổi tên, xóa số điện thoại và giá trước khi đưa vào AI. Buổi học bắt đầu bằng bước\u00a0này." },
      { q: "Cần chuẩn bị gì?", a: "Máy tính và một việc sales bạn đang phải làm hằng tuần. Càng tốn thời gian càng\u00a0tốt." },
      { q: "AI có làm thay sales\u00a0không?", a: "Trong buổi học thì không. AI viết nháp, còn lời hứa với khách luôn do bạn quyết\u00a0định." },
    ],
    register: {
      title: "Giữ chỗ buổi học sắp\u00a0tới",
      price: "Giá",
      date: "Ngày",
      place: "Thời gian, địa điểm",
      dateLater: "Eric nhắn Zalo khi chốt",
      labels: { fullName: "Tên của bạn", phone: "Số Zalo", goal: "Việc bạn muốn làm cùng AI", consent: "RevBuild được liên hệ với tôi qua Zalo về buổi học này" },
      submit: "Giữ chỗ",
      success: { title: "Đã giữ chỗ cho bạn.", withDate: "Eric sẽ nhắn Zalo để xác nhận.", noDate: "Eric sẽ nhắn Zalo cho bạn khi chốt ngày." },
    },
    business: { title: "Tổ chức riêng cho đội\u00a0sales?", from: "Từ", text: "Dùng tình huống của chính công ty\u00a0bạn.", link: "Trao đổi với Eric" },
  },
  en: {
    seo: {
      title: "AI Workshop for B2B Salespeople",
      description: "Bring one sales task you do every week and leave knowing how to do it with AI: follow-up emails, choosing who to call, preparing for meetings.",
    },
    hero: {
      headline: ["AI writes the draft.", "You close the deal."],
      intro: "A workshop for B2B salespeople. Bring one task you do every week and leave knowing how to do it with\u00a0AI.",
    },
    noDate: { hero: "The date isn't set yet. People who save a seat hear first.", bar: "Date sent by Zalo" },
    example: {
      label: "One follow-up email in three steps",
      tabs: { notes: "Your notes", draft: "AI's draft", final: "Your edits" },
      notesTitle: "Met Minh, An Phat Co.",
      notes: ["quotes = 1 Excel file, 3 people editing", "sent a customer the old price last month!!", "asked: can we export in their own template?", "wants a demo soon, Lan (accounting) joining", "I promised a sample file"],
      to: "To Minh, An Phat Company",
      hello: "Hi Minh,",
      opening: [
        { cut: "Thank you for taking the time out of your busy schedule to meet.", add: "After that old price went out, I see why you want this fixed soon." },
        " Three things I noted:",
      ],
      points: ["Three people edit the same Excel quote file.", "Quotes must come out in your company's template.", "Lan will join the demo."],
      closing: [
        "I'll send the sample file ",
        { cut: "as soon as possible", add: "by 5pm Thursday" },
        ". ",
        { cut: "Let me know a suitable time.", add: "I'm holding 2pm Tuesday for the demo. Does that work for you and Lan?" },
      ],
      key: { ai: ["Blue ink", "is AI"], person: ["Red pen", "is you"], sample: "Example with made-up names" },
    },
    tasks: {
      title: "No theory. You work on your own tasks.",
      intro: "The follow-up above is one task. Two others also suit the session, because sales teams do them every week.",
      pick: {
        title: "Choose who to call first",
        text: "AI reads public information and gives its reasons. You decide who gets the call.",
        rows: [
          { company: "Kitchen equipment distributor", reason: "Hiring 5 salespeople and just opened a second warehouse.", decision: "Call first", verdict: "first" },
          { company: "Cold storage service", reason: "A new sales director started this month.", decision: "Next week", verdict: "later" },
          { company: "Office furniture maker", reason: "Hiring an accountant, may need new software.", decision: "No, a guess", verdict: "no" },
        ],
      },
      prepare: {
        title: "Prepare for a meeting",
        text: "AI gathers the history and suggests questions. You keep the ones worth asking.",
        keep: ["When the old price went out, how did your team find out?", "If nothing changes, will it happen again next quarter?"],
        cut: "Are you satisfied with your current process?",
        add: "Besides you, who signs this off?",
      },
    },
    takeaway: {
      title: "Leave with something you can use the next day",
      items: ["One of your own tasks, redone with AI", "A set of AI prompts for sales work", "How to check AI output before a customer sees it"],
      promptTitle: "Try one now",
      prompt: [
        "Here are my notes from a customer meeting: [paste your notes, names changed].",
        "Write a follow-up email of 120 words at most.",
        "Open with the customer's main worry, not a generic thank you.",
        "Repeat what I promised. End with one question that includes a specific day and time.",
        "If something isn't in my notes, ask me. Don't guess.",
      ],
      copy: "Copy this prompt",
      hint: "Works with the AI assistant you already use",
      copied: "Copied. Paste it into your AI assistant.",
      selected: "Selected. Press Ctrl+C or ⌘+C to copy.",
    },
    instructor: {
      title: "Your instructor sells for a living",
      paragraphs: [
        "Eric Tran has spent 15 years selling software to businesses. Follow-up emails, company lists, and questions before a meeting are Eric's weekly work.",
        "RevBuild is one person working with AI. Eric runs the session and answers you personally after you save a seat.",
      ],
      photoAlt: "Eric Tran",
    },
    questions: [
      { q: "What about customer data?", a: "You change names and remove phone numbers and prices before anything goes into AI. The session starts with this step." },
      { q: "What should I bring?", a: "A laptop and one sales task you have to do every week. The more time it takes, the better." },
      { q: "Does AI replace the salesperson?", a: "Not in this session. AI writes the draft. Every promise to a customer is yours to make." },
    ],
    register: {
      title: "Save a seat at the next session",
      price: "Price",
      date: "Date",
      place: "Time and place",
      dateLater: "Eric will message you on Zalo",
      labels: { fullName: "Your name", phone: "Zalo number", goal: "The task you want to do with AI", consent: "RevBuild may contact me on Zalo about this session" },
      submit: "Save a seat",
      success: { title: "Your seat is saved.", withDate: "Eric will message you on Zalo to confirm.", noDate: "Eric will message you on Zalo when the date is set." },
    },
    business: { title: "A session for your sales team?", from: "From", text: "Built on situations from your own company.", link: "Talk to Eric" },
  },
};
