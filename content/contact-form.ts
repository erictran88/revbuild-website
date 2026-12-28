import type { InquiryType } from "@content/inquiry-types";
import type { BudgetRange, ContactMethod, Field, FieldError, SubmitError } from "@/lib/contact/schema";
import type { Localized } from "@/lib/i18n";

type FormCopy = {
  labels: Record<Field, string>;
  optional: string;
  selectPrompt: string;
  groups: { individual: string; business: string; other: string };
  inquiryTypes: Record<InquiryType, string>;
  budgets: Record<BudgetRange, string>;
  methods: Record<ContactMethod, string>;
  goalHint: string;
  submit: string;
  sending: string;
  success: { title: string; text: string; again: string };
  fieldErrors: Record<FieldError, string>;
  submitErrors: Record<SubmitError, string>;
  noscript: string;
};

export const contactForm: Localized<FormCopy> = {
  vi: {
    labels: {
      inquiryType: "Bạn quan tâm đến điều gì?",
      fullName: "Họ và tên",
      email: "Email",
      company: "Công ty",
      jobTitle: "Chức danh",
      goal: "Bạn đang muốn đạt được điều gì?",
      budget: "Ngân sách dự kiến",
      contactMethod: "Bạn muốn được liên hệ qua đâu?",
      phone: "Số điện thoại",
      consent: "Tôi đồng ý để RevBuild dùng thông tin trên để liên hệ lại về yêu cầu này.",
    },
    optional: "không bắt buộc",
    selectPrompt: "Chọn một mục",
    groups: { individual: "Cho cá nhân", business: "Cho doanh nghiệp", other: "Khác" },
    inquiryTypes: {
      "one-on-one": "Tư vấn 1:1",
      "sme-consulting": "Tư vấn quy trình bán hàng, CRM và AI",
      "public-workshop": "Nhận lịch workshop mở",
      "corporate-workshop": "Workshop cho doanh nghiệp",
      "ai-workflow": "Triển khai quy trình có AI",
      "custom-project": "AI Agent hoặc dự án riêng",
      other: "Nội dung khác",
    },
    budgets: { undecided: "Chưa xác định", "under-20m": "Dưới 20 triệu", "20-50m": "20–50 triệu", "50-100m": "50–100 triệu", "over-100m": "Trên 100 triệu" },
    methods: { email: "Email", phone: "Điện thoại", zalo: "Zalo" },
    goalHint: "Việc bạn đang làm, chỗ đang vướng, điều bạn muốn thay đổi.",
    submit: "Gửi yêu cầu",
    sending: "Đang gửi…",
    success: { title: "Cảm ơn bạn đã liên hệ.", text: "RevBuild sẽ xem yêu cầu và phản hồi cho bạn.", again: "Gửi yêu cầu khác" },
    fieldErrors: {
      required: "Vui lòng điền mục này.",
      email: "Email chưa đúng định dạng, ví dụ ten@congty.vn.",
      phone: "Số điện thoại chưa đúng. Chỉ dùng số, dấu cách và dấu +.",
      choose: "Vui lòng chọn một mục.",
      consent: "RevBuild cần bạn đồng ý để có thể liên hệ lại.",
      tooShort: "Viết thêm một chút để RevBuild hiểu nhu cầu (ít nhất 10 ký tự).",
      tooLong: "Nội dung quá dài, vui lòng rút gọn.",
    },
    submitErrors: {
      invalid: "Một vài mục cần kiểm tra lại.",
      spam: "Chưa gửi được. Vui lòng chờ vài giây rồi bấm gửi lại.",
      rate_limited: "Bạn đã gửi nhiều lần liên tiếp. Vui lòng thử lại sau ít phút.",
      not_configured: "Form chưa được kết nối nên thông tin chưa được gửi đi. Nội dung bạn viết vẫn còn ở đây.",
      delivery_failed: "Hệ thống chưa gửi được thông tin. Nội dung bạn viết vẫn còn, vui lòng thử lại.",
      network: "Mất kết nối. Kiểm tra mạng rồi thử lại, nội dung bạn viết vẫn còn.",
    },
    noscript: "Form cần JavaScript để gửi. Vui lòng bật JavaScript trong trình duyệt.",
  },
  en: {
    labels: {
      inquiryType: "What are you interested in?",
      fullName: "Full name",
      email: "Email",
      company: "Company",
      jobTitle: "Job title",
      goal: "What are you trying to achieve?",
      budget: "Budget range",
      contactMethod: "How should we contact you?",
      phone: "Phone number",
      consent: "I agree that RevBuild may use this information to contact me about this request.",
    },
    optional: "optional",
    selectPrompt: "Choose one",
    groups: { individual: "For individuals", business: "For businesses", other: "Other" },
    inquiryTypes: {
      "one-on-one": "One-on-one session",
      "sme-consulting": "Sales process, CRM and AI",
      "public-workshop": "Public workshop dates",
      "corporate-workshop": "Corporate workshop",
      "ai-workflow": "AI workflow implementation",
      "custom-project": "AI agent or custom project",
      other: "Something else",
    },
    budgets: { undecided: "Not decided yet", "under-20m": "Under VND 20 million", "20-50m": "VND 20–50 million", "50-100m": "VND 50–100 million", "over-100m": "Over VND 100 million" },
    methods: { email: "Email", phone: "Phone", zalo: "Zalo" },
    goalHint: "What you are working on, where it gets stuck, and what you want to change.",
    submit: "Send request",
    sending: "Sending…",
    success: { title: "Thank you for reaching out.", text: "We'll review your request and get back to you.", again: "Send another request" },
    fieldErrors: {
      required: "Please fill in this field.",
      email: "This doesn't look like an email address, e.g. name@company.com.",
      phone: "This phone number isn't valid. Use digits, spaces, and + only.",
      choose: "Please choose an option.",
      consent: "We need your agreement before we can contact you.",
      tooShort: "Tell us a little more so we can understand (at least 10 characters).",
      tooLong: "This is too long. Please shorten it.",
    },
    submitErrors: {
      invalid: "Some fields need another look.",
      spam: "Not sent yet. Please wait a few seconds and submit again.",
      rate_limited: "You've sent several messages in a row. Please try again in a few minutes.",
      not_configured: "This form isn't connected yet, so nothing was sent. Your text is still here.",
      delivery_failed: "We couldn't send your message. Your text is still here, so please try again.",
      network: "Connection lost. Check your network and try again. Your text is still here.",
    },
    noscript: "This form needs JavaScript to send. Please enable JavaScript in your browser.",
  },
};
