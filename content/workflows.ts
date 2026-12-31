/**
 * "AI LÀM GÌ TRONG MARKETING VÀ SALES": three areas of work on the homepage, each with a picture that follows its steps.
 *
 * - Four steps each. The person starts and ends, so nothing reaches a customer without approval.
 * - Companies, people and figures in the pictures are made up, and the page says so. Never put customer data here.
 * - `task` is an id from tasks.ts: the prompt a visitor can try for this area.
 */
export type WorkflowStep = { who: "you" | "ai"; title: string; text: string };

type Area<Screen> = {
  name: string;
  title: string;
  /** Answers "what does this team do?" */
  job: string;
  steps: [WorkflowStep, WorkflowStep, WorkflowStep, WorkflowStep];
  task: string;
  /** What the picture shows, for people who cannot see it. */
  alt: string;
  screen: Screen;
};

export const workflowsUi = {
  title: "AI làm gì trong Marketing và\u00a0Sales?",
  accent: "Marketing và\u00a0Sales?",
  text: "Bấm từng bước để xem đội bạn làm phần nào, Claude làm phần nào.",
  steps: "AI vào việc này thế nào",
  you: "Bạn",
  ai: "Claude",
  try: "Thử mẫu này:",
  sample: "Dữ liệu giả lập",
};

export const marketing: Area<{
  title: string;
  asked: string;
  questions: string[];
  week: string;
  posts: { day: string; channel: string; title: string }[];
  draft: string;
  body: string;
  gap: string;
  example: string;
  approved: string;
}> = {
  name: "Marketing",
  title: "Từ câu hỏi của khách thành lịch nội dung cả\u00a0tuần",
  job: "Marketing cần biết khách quan tâm điều gì, đăng đều, và chuyển đúng lead sang sales.",
  steps: [
    { who: "you", title: "Gom câu khách hay hỏi", text: "Xin từ sales, tin nhắn và bình luận. Bỏ tên khách." },
    { who: "ai", title: "Nhóm chủ đề, xếp lịch", text: "Gộp câu trùng nhau, đề xuất bài cho từng ngày." },
    { who: "ai", title: "Viết nháp theo kênh", text: "Chừa sẵn chỗ cần ví dụ thật, không tự bịa." },
    { who: "you", title: "Thêm ví dụ thật rồi duyệt", text: "Bài chỉ đăng khi người của bạn đã kiểm tra." },
  ],
  task: "noi-dung",
  alt: "Minh họa: ba câu khách hay hỏi được xếp thành lịch ba bài trong tuần, kèm một bản nháp đã được người duyệt.",
  screen: {
    title: "Nội dung tuần này",
    asked: "Khách hay hỏi",
    questions: ["Ghế nào hợp cho người ngồi cả ngày?", "Đặt 30 bàn thì bao lâu có hàng?", "Có lắp đặt ngoài giờ không?"],
    week: "Lịch đăng",
    posts: [
      { day: "Thứ Hai", channel: "Facebook", title: "Chọn ghế cho người ngồi cả ngày" },
      { day: "Thứ Tư", channel: "LinkedIn", title: "Đặt bàn số lượng lớn: ba việc cần chốt" },
      { day: "Thứ Sáu", channel: "Email", title: "Lắp đặt ngoài giờ diễn ra thế nào" },
    ],
    draft: "Bản nháp cho thứ Hai",
    body: "Ngồi cả ngày thì chiều cao bàn quan trọng không kém cái ghế. Trước khi chọn, hãy đo hai con số này.",
    gap: "Cần một ví dụ thật",
    example: "Đã thêm chuyện của đội lắp đặt",
    approved: "Đã duyệt",
  },
};

export const leads: Area<{
  title: string;
  rules: string;
  criteria: string[];
  columns: { lead: string; why: string; owner: string };
  rows: { name: string; source: string; ask: string; level: "high" | "mid" | "low"; owner: string; due: string }[];
  levels: Record<"high" | "mid" | "low", string>;
  draft: string;
  message: string;
  logged: string;
}> = {
  name: "Quản lý lead",
  title: "Lead nào cũng có người nhận và có hạn liên\u00a0hệ",
  job: "Quản lý lead là lọc ai cần gọi trước, giao đúng người, và không để ai bị quên.",
  steps: [
    { who: "you", title: "Chốt tiêu chí và quy tắc", text: "Thế nào là lead tốt, ai nhận, liên hệ trong bao lâu." },
    { who: "ai", title: "Đọc lead, xếp thứ tự", text: "Đối chiếu với tiêu chí của bạn và nêu lý do." },
    { who: "ai", title: "Soạn tin nhắn đầu tiên", text: "Dựa trên điều khách đã hỏi, không hứa thay bạn." },
    { who: "you", title: "Liên hệ rồi cập nhật CRM", text: "Người bán sửa tin, gửi, và ghi lại kết quả." },
  ],
  task: "lead",
  alt: "Minh họa: ba lead được xếp thứ tự theo tiêu chí, có người phụ trách và hạn liên hệ, kèm một tin nhắn nháp cho lead đầu tiên.",
  screen: {
    title: "Lead mới hôm nay",
    rules: "Tiêu chí của bạn",
    criteria: ["Từ 10 bộ trở lên", "Có thời hạn rõ", "Trong khu vực giao hàng"],
    columns: { lead: "Khách hỏi gì", why: "Thứ tự", owner: "Ai nhận, trong bao lâu" },
    rows: [
      { name: "Công ty A", source: "Website", ask: "Cần 30 bộ bàn ghế trước tháng 3", level: "high", owner: "Lan", due: "Trong 2 giờ" },
      { name: "Công ty B", source: "Hội chợ", ask: "Xin bảng giá cho văn phòng mới", level: "mid", owner: "Minh", due: "Trong ngày" },
      { name: "Khách C", source: "Facebook", ask: "Hỏi giá một chiếc ghế", level: "low", owner: "Minh", due: "Ngày mai" },
    ],
    levels: { high: "Gọi trước", mid: "Hỏi thêm", low: "Gửi bảng giá" },
    draft: "Tin nhắn nháp cho Công ty A",
    message: "Chào anh chị, bên em nhận được yêu cầu 30 bộ bàn ghế trước tháng 3. Mình đã có bản vẽ mặt bằng chưa ạ?",
    logged: "Lan đã gửi và ghi vào CRM",
  },
};

export const pipeline: Area<{
  title: string;
  stages: { name: string; rule: string; deals: { name: string; value: string; risk?: string }[] }[];
  meeting: string;
  questions: { deal: string; text: string }[];
  forecast: { label: string; value: string }[];
}> = {
  name: "Sales pipeline",
  title: "Biết ngay tuần này cần gỡ cơ hội\u00a0nào",
  job: "Quản lý pipeline là biết mỗi cơ hội đang ở đâu, bước tiếp theo là gì, và con số nào tin được.",
  steps: [
    { who: "you", title: "Định nghĩa từng giai đoạn", text: "Khách phải làm gì thì cơ hội mới được chuyển bước." },
    { who: "ai", title: "Tìm cơ hội có rủi ro", text: "Lâu không liên hệ, quá ngày chốt, thiếu bước tiếp theo." },
    { who: "ai", title: "Soạn câu hỏi cho buổi họp", text: "Mỗi cơ hội rủi ro có một câu để hỏi người phụ trách." },
    { who: "you", title: "Nghe trả lời, chốt dự báo", text: "Quản lý quyết định con số, Claude không đoán thay." },
  ],
  task: "du-bao",
  alt: "Minh họa: pipeline bốn giai đoạn, hai cơ hội được đánh dấu rủi ro, câu hỏi cho buổi họp và con số dự báo sau khi quản lý chốt.",
  screen: {
    title: "Pipeline tháng này",
    stages: [
      { name: "Đã gặp", rule: "Khách nói rõ nhu cầu", deals: [{ name: "Công ty D", value: "80 triệu" }] },
      { name: "Báo giá", rule: "Khách hẹn ngày trả lời", deals: [{ name: "Công ty E", value: "120 triệu", risk: "21 ngày chưa liên hệ" }] },
      { name: "Đàm phán", rule: "Khách góp ý hợp đồng", deals: [{ name: "Công ty F", value: "150 triệu", risk: "Quá ngày chốt" }, { name: "Công ty G", value: "90 triệu" }] },
      { name: "Đã chốt", rule: "Khách đã ký", deals: [{ name: "Công ty H", value: "60 triệu" }] },
    ],
    meeting: "Hỏi trong buổi họp",
    questions: [
      { deal: "Công ty E", text: "Ai bên khách đang giữ báo giá, và hẹn gọi lại ngày nào?" },
      { deal: "Công ty F", text: "Điều khoản nào còn vướng, ai có quyền gỡ?" },
    ],
    forecast: [
      { label: "Tính vào dự báo", value: "150 triệu" },
      { label: "Chờ gỡ rủi ro", value: "270 triệu" },
    ],
  },
};

/** The pictures beside "Ba việc RevBuild làm": what the team holds in its hands at the end. Made up as well. */
export const deliverables = {
  sample: "Ví dụ minh họa",
  process: {
    title: "Quy trình bán hàng",
    alt: "Minh họa: quy trình bán hàng một trang, mỗi giai đoạn có điều kiện chuyển bước và người phụ trách.",
    columns: ["Giai đoạn", "Chuyển bước khi", "Ai lo"],
    rows: [
      ["Đã gặp", "Khách nói rõ nhu cầu", "Người bán"],
      ["Báo giá", "Khách hẹn ngày trả lời", "Người bán"],
      ["Đàm phán", "Khách góp ý hợp đồng", "Quản lý"],
      ["Đã chốt", "Khách đã ký", "Người bán"],
    ],
    rule: "Lead mới: liên hệ trong ngày. Quá hạn thì chuyển người khác.",
  },
  crm: {
    title: "Thông tin một cơ hội",
    alt: "Minh họa: màn hình CRM chỉ giữ ba trường có người dùng đến, hai trường không ai dùng đã bị bỏ.",
    keep: [
      { field: "Nguồn khách", user: "Marketing xem" },
      { field: "Bước tiếp theo", user: "Người bán xem" },
      { field: "Ngày dự kiến chốt", user: "Quản lý xem" },
    ],
    drop: ["Số fax", "Ngày thành lập"],
    dropped: "Bỏ, không ai dùng",
  },
  ai: {
    title: "Bộ mẫu cho Claude",
    alt: "Minh họa: mỗi vai trò có một mẫu riêng cho Claude, kèm quy tắc dữ liệu nào được đưa vào AI.",
    prompts: [
      { role: "Marketing", name: "Lịch nội dung" },
      { role: "Người bán", name: "Tin nhắn đầu tiên" },
      { role: "Quản lý", name: "Câu hỏi họp pipeline" },
    ],
    allow: { label: "Được đưa vào", text: "Câu hỏi đã bỏ tên khách" },
    deny: { label: "Không đưa vào", text: "Số điện thoại, giá riêng" },
  },
};
