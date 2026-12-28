/** The two service pages: /personal and /business, and the short form they share. Vietnamese only for now. */
import type { Audience } from "@content/library";

type Item = { title: string; text: string };

export const personalPage = {
  seo: {
    title: "Tư vấn AI 1:1 cho người không rành công nghệ",
    description: "Buổi 1:1 với Eric Tran trên chính công việc của bạn: soạn bài, báo cáo, bảng tính, đề xuất. Không cần biết code.",
  },
  headline: "Không rành công nghệ vẫn dùng được\u00a0AI",
  accent: "vẫn dùng được\u00a0AI",
  intro: "Buổi 1:1 với Eric, dùng Claude trên chính công việc của bạn. Không cần biết code, không cần cài đặt gì phức tạp.",
  button: "Kể việc bạn đang vướng",
  jobs: { title: "Thường bắt đầu từ những việc\u00a0này", text: "Bấm vào một việc để xem cách làm và chép mẫu miễn phí." },
  session: {
    title: "Một buổi diễn ra thế\u00a0nào",
    steps: [
      { title: "Gửi trước một việc", text: "Bạn kể việc đang tốn thời gian nhất và cách bạn đang làm." },
      { title: "Làm lại việc đó cùng Claude", text: "Hai bên làm từ đầu đến cuối, trên tư liệu thật đã bỏ thông tin riêng tư." },
      { title: "Mang về để tự làm", text: "Bạn giữ mẫu yêu cầu, các bước và danh sách điều cần kiểm tra." },
    ] satisfies Item[],
  },
  fit: {
    yes: { title: "Hợp với bạn khi", items: ["Bạn có một việc lặp lại, tuần nào cũng làm", "Bạn đã thử AI nhưng chưa dùng được kết quả", "Bạn muốn tự làm được sau buổi học"] },
    no: { title: "Chưa hợp khi", items: ["Bạn muốn học lập trình", "Bạn muốn Claude làm thay hoàn toàn, không cần xem lại", "Bạn cần người dạy chuyên môn của nghề bạn"] },
    note: "Bạn hiểu nghề của mình. Eric giúp bạn giao đúng phần việc cho Claude.",
  },
  form: { title: "Kể việc bạn đang\u00a0vướng", text: "Một câu cũng được. Eric đọc và nhắn lại cho bạn qua Zalo.", note: "Eric báo phí trước khi chốt lịch. Bạn chưa phải trả gì khi gửi form này." },
};

export const businessPage = {
  seo: {
    title: "Tư vấn quy trình bán hàng, CRM và AI cho doanh nghiệp SME",
    description: "Xây quy trình Sales và Marketing rõ ràng trước, rồi đưa CRM và AI vào đúng chỗ. Buổi trao đổi đầu dài 30 phút, miễn phí.",
  },
  headline: "Quy trình bán hàng rõ\u00a0trước, CRM và AI theo\u00a0sau",
  accent: "rõ\u00a0trước",
  intro: "Dành cho doanh nghiệp SME muốn đội bán hàng làm cùng một cách, và người quản lý thấy rõ việc gì đang diễn ra.",
  button: "Trao đổi 30 phút, miễn phí",
  pains: {
    title: "Bạn có đang gặp những điều\u00a0này?",
    groups: [
      { title: "Marketing", items: ["Nội dung lúc có lúc không", "Tốn tiền quảng cáo mà không biết khách đến từ đâu", "Lead chuyển sang sales rồi mất dấu"] },
      { title: "Sales", items: ["Mỗi người bán một kiểu, người mới không biết học ai", "Dự báo doanh số dựa vào cảm giác", "Sales nghỉ việc, thông tin khách đi theo"] },
    ],
  },
  parts: {
    title: "Ba phần việc, làm theo thứ\u00a0tự",
    items: [
      { title: "Quy trình", text: "Thống nhất cách bán trước khi chọn công cụ.", get: ["Các giai đoạn và điều kiện chuyển bước", "Quy tắc nhận và theo lead", "Việc phải làm ở mỗi bước"] },
      { title: "CRM", text: "Thiết lập theo quy trình đã chốt.", get: ["Chỉ giữ trường dữ liệu có người dùng đến", "Báo cáo cho từng quyết định của quản lý", "Hướng dẫn cho từng vai trò"] },
      { title: "AI", text: "Đưa Claude vào khi dữ liệu đã đủ sạch.", get: ["Tìm hiểu khách, soạn nháp, nhắc việc", "Người duyệt trước khi gửi cho khách", "Quy tắc dữ liệu nào được đưa vào AI"] },
    ],
  },
  steps: {
    title: "Hai bên làm việc thế\u00a0nào",
    items: [
      { title: "Trao đổi", text: "30 phút, miễn phí. Nếu chưa hợp, bạn được nói thẳng." },
      { title: "Chốt cách làm", text: "Thống nhất phạm vi, người phụ trách và phí trước khi bắt đầu." },
      { title: "Làm thử", text: "Chạy với một nhóm nhỏ trên khách thật, sửa chỗ vướng." },
      { title: "Bàn giao", text: "Tài liệu và hướng dẫn để đội bạn tự vận hành." },
    ] satisfies Item[],
  },
  questions: {
    title: "Câu hỏi thường\u00a0gặp",
    items: [
      { title: "Tôi đã có CRM rồi thì sao?", text: "Giữ lại. Việc đầu tiên là xem đội đang vướng ở quy trình hay ở cách thiết lập, rồi mới quyết định sửa gì." },
      { title: "Ai sẽ làm việc với tôi?", text: "Trực tiếp Eric, từ buổi đầu đến khi bàn giao." },
      { title: "Một người có làm kịp không?", text: "RevBuild chỉ nhận ít dự án cùng lúc và chốt phạm vi nhỏ ở mỗi giai đoạn. Việc quá lớn thì bạn được nói rõ từ buổi đầu." },
      { title: "AI có tự gửi gì cho khách của tôi không?", text: "Không. Claude tìm, soạn và nhắc. Người của bạn duyệt trước khi gửi." },
    ] satisfies Item[],
  },
  form: { title: "Đội bán hàng của bạn đang vướng ở\u00a0đâu?", text: "Mô tả ngắn là đủ. Eric đọc và nhắn Zalo để hẹn 30 phút trao đổi.", note: "Báo giá sau khi hai bên đã rõ phạm vi." },
};

/** Four fields at most. Replies go through Zalo. */
export const askForm = {
  audience: "Bạn liên hệ cho",
  audiences: { individual: "Cá nhân", business: "Doanh nghiệp" } satisfies Record<Audience, string>,
  fullName: "Tên của bạn",
  phone: "Số Zalo",
  company: "Tên công ty",
  goal: { individual: "Việc bạn muốn làm cùng Claude", business: "Chỗ đội bạn đang vướng" } satisfies Record<Audience, string>,
  consent: "RevBuild được liên hệ với tôi qua Zalo về yêu cầu này",
  submit: "Gửi cho Eric",
  /** Written into the form when the visitor comes from a task or an ebook. */
  fromTask: (label: string) => `Tôi muốn làm cùng Claude: ${label}.`,
  fromPain: (label: string) => `Công ty tôi đang gặp: ${label}.`,
  fromEbook: (title: string) => `Tôi muốn nhận ebook: ${title}.`,
  success: { title: "Eric đã nhận được.", text: "Eric sẽ nhắn Zalo cho bạn." },
};
