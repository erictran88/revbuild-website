/**
 * THE 6-WEEK ROADMAP and the free prompts. Vietnamese only for now.
 * Each week needs two sessions and two prompts. Prompts are written to be pasted as they are:
 * the parts in [square brackets] are what the reader fills in.
 */
export type IconName = "chat" | "search" | "calendar" | "mail" | "pen" | "chip";

export type Prompt = { id: string; title: string; use: string; text: string };

export type Week = {
  tab: string;
  title: string;
  text: string;
  icon: IconName;
  tools: string[];
  sessions: { title: string; points: string[] }[];
  result: string;
  prompts: Prompt[];
};

export const phases = ["Nền tảng", "Thực hành", "Hệ thống"];

export const weeks: Week[] = [
  {
    tab: "Nền tảng",
    title: "Nói chuyện với AI cho đúng",
    text: "Viết yêu cầu rõ, kiểm tra kết quả, và biết dữ liệu nào không được đưa vào AI.",
    icon: "chat",
    tools: ["Trợ lý AI", "Trang ghi chú"],
    sessions: [
      {
        title: "Bốn phần của một yêu cầu tốt",
        points: ["Bối cảnh: bạn bán gì, cho ai", "Việc cần làm, kèm một ví dụ mẫu", "Giới hạn: độ dài, giọng văn, điều cần tránh", "Dặn AI hỏi lại khi thiếu thông tin"],
      },
      {
        title: "Quy tắc dữ liệu và kiểm tra",
        points: ["Đổi tên khách, xóa số điện thoại và giá", "Yêu cầu nguồn cho từng dữ kiện", "Đọc lại ba thứ: tên, số, lời hứa", "Lưu mẫu tốt để dùng lại"],
      },
    ],
    result: "Một trang mô tả công việc để AI hiểu bạn ngay",
    prompts: [
      {
        id: "gioi-thieu",
        title: "Để AI hiểu việc của bạn",
        use: "Làm một lần, dán vào đầu mọi cuộc trò chuyện sau này.",
        text: "Hãy phỏng vấn tôi để viết một trang mô tả công việc sales của tôi.\nHỏi từng câu một, tối đa 8 câu, về: sản phẩm tôi bán, khách hàng chính, lý do họ mua, lý do họ từ chối, đối thủ, cách tôi xưng hô với khách.\nKhi đủ thông tin, viết lại thành một trang dưới 250 chữ để tôi dán vào các cuộc trò chuyện sau.\nKhông thêm điều gì tôi chưa nói.",
      },
      {
        id: "kiem-tra",
        title: "Bắt AI tự soát lỗi",
        use: "Dùng ngay sau khi AI trả lời, trước khi gửi cho khách.",
        text: "Soát lại câu trả lời vừa rồi của bạn.\nLập bảng gồm ba cột: dữ kiện, nguồn, mức chắc chắn.\nĐánh dấu mọi tên riêng, con số, ngày tháng và lời hứa mà tôi chưa cung cấp.\nChỗ nào bạn suy đoán, ghi rõ là suy đoán.\nSau đó viết lại bản sạch, bỏ hết phần suy đoán.",
      },
    ],
  },
  {
    tab: "Tìm khách",
    title: "Tìm đúng khách để gọi",
    text: "Biến danh sách dài thành một danh sách ngắn, mỗi công ty có lý do rõ ràng để liên hệ.",
    icon: "search",
    tools: ["Trợ lý AI có tìm web", "Bảng tính"],
    sessions: [
      {
        title: "Viết chân dung khách phù hợp",
        points: ["Chọn 5 khách tốt nhất, tìm điểm chung", "Viết cả tiêu chí loại, không chỉ tiêu chí chọn", "Liệt kê dấu hiệu khách đang có nhu cầu", "Thử tiêu chí trên những công ty bạn đã biết"],
      },
      {
        title: "Tìm hiểu và chấm điểm",
        points: ["Đọc website, tin tuyển dụng, báo chí", "Chấm điểm kèm lý do và nguồn", "Tự duyệt lại danh sách trước khi gọi", "Viết lời mở đầu dựa trên lý do"],
      },
    ],
    result: "Danh sách 20 công ty có lý do để gọi",
    prompts: [
      {
        id: "chan-dung-khach",
        title: "Viết chân dung khách phù hợp",
        use: "Khi bạn thấy công ty nào cũng có thể là khách.",
        text: "Đây là 5 khách hàng tốt nhất của tôi, đã đổi tên: [mô tả ngành, quy mô, vì sao họ mua].\nĐây là 3 khách tôi mất nhiều công mà không hợp: [mô tả].\nTìm điểm chung và điểm khác giữa hai nhóm.\nViết cho tôi: 5 tiêu chí chọn, 3 tiêu chí loại, 5 dấu hiệu công khai cho thấy một công ty đang cần.\nMỗi tiêu chí phải kiểm tra được trên website hoặc tin tuyển dụng.",
      },
      {
        id: "tim-hieu-cong-ty",
        title: "Tìm hiểu một công ty trước khi gọi",
        use: "Cần một lý do cụ thể để mở lời.",
        text: "Tìm thông tin công khai về công ty [tên công ty, website].\nDựa trên tiêu chí của tôi: [dán tiêu chí].\nTrả lời: họ đang làm gì, có thay đổi gì trong 6 tháng qua, vì sao có thể cần [sản phẩm của tôi].\nMỗi ý kèm đường dẫn nguồn. Không tìm thấy thì ghi \"không có thông tin\".\nChấm điểm phù hợp từ 1 đến 5 và viết một câu mở lời dưới 30 chữ.",
      },
    ],
  },
  {
    tab: "Gặp khách",
    title: "Vào cuộc gặp đã có chuẩn bị",
    text: "AI lo phần đọc và ghi nhớ. Bạn dành sức cho việc lắng nghe và đặt câu hỏi.",
    icon: "calendar",
    tools: ["Trợ lý AI", "Lịch", "CRM"],
    sessions: [
      {
        title: "Trước cuộc gặp",
        points: ["Tóm tắt khách trong một trang", "Đoán ba vấn đề khách có thể đang gặp", "Chọn năm câu đáng hỏi nhất", "Tập trả lời với AI đóng vai khách"],
      },
      {
        title: "Trong và sau cuộc gặp",
        points: ["Ghi lại nguyên lời khách nói", "Tách riêng việc hai bên đã hứa", "Nhờ AI chỉ ra điều bạn chưa hỏi", "Cập nhật CRM ngay trong ngày"],
      },
    ],
    result: "Một trang chuẩn bị cho cuộc gặp tuần này",
    prompts: [
      {
        id: "chuan-bi-gap",
        title: "Một trang chuẩn bị cuộc gặp",
        use: "Mười phút trước khi gặp khách.",
        text: "Tôi sắp gặp [chức danh] của một công ty [ngành, quy mô].\nLịch sử trao đổi, đã đổi tên: [dán ghi chú].\nViết một trang gồm: 3 dòng tóm tắt, việc còn dở của hai bên, 3 vấn đề có thể họ đang gặp, 5 câu hỏi mở.\nCâu hỏi phải dựa trên ghi chú, không dùng câu hỏi chung chung.\nĐiều gì là phỏng đoán thì ghi rõ.",
      },
      {
        id: "dong-vai",
        title: "Tập trả lời phản đối",
        use: "Trước một cuộc đàm phán khó.",
        text: "Bạn đóng vai [chức danh] của một công ty đang xem sản phẩm của tôi: [mô tả sản phẩm].\nBạn quan tâm nhưng lo về [giá, thời gian triển khai, đội ngũ ngại thay đổi].\nMỗi lần chỉ nói một câu phản đối, đợi tôi trả lời rồi mới tiếp.\nSau 5 lượt, dừng đóng vai và nhận xét: câu nào tôi trả lời tốt, câu nào né tránh, nên nói lại thế nào.",
      },
    ],
  },
  {
    tab: "Theo sát",
    title: "Theo sát mà không làm phiền",
    text: "Mỗi lần nhắn đều có lý do, đúng việc đã hứa, và dễ để khách trả lời.",
    icon: "mail",
    tools: ["Trợ lý AI", "Email", "Zalo"],
    sessions: [
      {
        title: "Email sau cuộc gặp",
        points: ["Mở đầu bằng vấn đề của khách", "Nhắc lại lời hứa, có ngày giờ", "Kết bằng một câu hỏi dễ trả lời", "Tự sửa giọng văn trước khi gửi"],
      },
      {
        title: "Khi khách im lặng",
        points: ["Mỗi lần nhắn mang theo một điều mới", "Viết sẵn ba lần theo sát cho một deal", "Biết khi nào nên dừng", "Gửi email khép lại deal đang treo"],
      },
    ],
    result: "Bộ ba email cho một deal đang mở",
    prompts: [
      {
        id: "email-theo-sat",
        title: "Email sau cuộc gặp",
        use: "Gửi trong ngày, khi khách còn nhớ câu chuyện.",
        text: "Đây là ghi chú cuộc họp của tôi với khách, đã đổi tên: [dán ghi chú].\nViết email theo sát, tối đa 120 chữ, xưng [em/tôi].\nMở đầu bằng vấn đề khách lo nhất, không cảm ơn chung chung.\nNhắc lại việc tôi đã hứa. Kết bằng một câu hỏi có ngày giờ cụ thể.\nChỗ nào ghi chú không có, hỏi lại tôi, không tự đoán.",
      },
      {
        id: "khach-im-lang",
        title: "Ba tin nhắn khi khách im lặng",
        use: "Khi bạn định nhắn \"anh xem đến đâu rồi ạ\".",
        text: "Khách đã nhận báo giá [số ngày] ngày mà chưa trả lời. Bối cảnh, đã đổi tên: [dán ghi chú].\nViết 3 tin nhắn cách nhau 4 đến 5 ngày, mỗi tin dưới 60 chữ.\nTin 1 đưa thêm một thông tin có ích cho vấn đề của họ.\nTin 2 hỏi một câu dễ trả lời bằng có hoặc không.\nTin 3 lịch sự khép lại, để ngỏ khả năng quay lại.\nKhông trách móc, không tạo gấp gáp giả.",
      },
    ],
  },
  {
    tab: "Nội dung",
    title: "Viết nội dung kéo khách đến",
    text: "Câu khách hay hỏi chính là đề tài tốt nhất. AI giúp bạn viết đều mà vẫn giữ giọng riêng.",
    icon: "pen",
    tools: ["Trợ lý AI", "LinkedIn", "Facebook"],
    sessions: [
      {
        title: "Lấy ý từ việc bán hàng",
        points: ["Gom những câu khách hay hỏi", "Chọn một góc nhìn của riêng bạn", "Thêm một tình huống thật, đã giấu tên", "Dựng dàn ý cùng AI"],
      },
      {
        title: "Một bài, nhiều kênh",
        points: ["Bài LinkedIn từ một câu chuyện", "Bản ngắn cho Facebook và Zalo", "Giữ giọng bằng ba bài mẫu của bạn", "Kiểm tra dữ kiện trước khi đăng"],
      },
    ],
    result: "Hai bài đăng viết từ câu hỏi của khách",
    prompts: [
      {
        id: "y-tuong-bai",
        title: "Tìm đề tài từ câu hỏi của khách",
        use: "Khi không biết hôm nay viết gì.",
        text: "Đây là những câu khách hàng hỏi tôi tháng này: [dán câu hỏi, đã bỏ tên].\nGom thành các nhóm chủ đề.\nVới mỗi nhóm, đề xuất 2 bài viết: tiêu đề, ý chính trong một câu, và câu hỏi bạn cần hỏi tôi để có ví dụ thật.\nBỏ qua đề tài mà ai cũng viết được nếu không có trải nghiệm của tôi.",
      },
      {
        id: "giu-giong",
        title: "Viết bài mà vẫn là giọng bạn",
        use: "Khi bài AI viết nghe giống mọi người khác.",
        text: "Đây là 3 bài tôi tự viết: [dán bài].\nMô tả giọng văn của tôi trong 5 gạch đầu dòng: độ dài câu, cách mở đầu, từ hay dùng, từ không bao giờ dùng, cách kết.\nSau đó viết bài mới về [chủ đề], dùng câu chuyện này: [kể ngắn].\nTối đa 200 chữ. Không thêm số liệu hay trải nghiệm mà tôi chưa kể.",
      },
    ],
  },
  {
    tab: "Quy trình",
    title: "Biến cách làm thành quy trình",
    text: "Từ việc cá nhân thành cách làm chung: đọc pipeline mỗi tuần và giao bớt việc lặp lại cho AI Agent.",
    icon: "chip",
    tools: ["CRM", "Bảng tính", "AI Agent"],
    sessions: [
      {
        title: "Đọc pipeline cùng AI",
        points: ["Xuất dữ liệu, bỏ thông tin nhạy cảm", "Tìm deal đứng yên quá lâu", "So dự báo với bước tiếp theo đã hẹn", "Viết bản tin tuần dài một trang"],
      },
      {
        title: "Giao việc cho AI Agent",
        points: ["Chọn một việc lặp lại, ít rủi ro", "Vẽ các bước, đánh dấu chỗ người duyệt", "Chạy song song một tuần rồi mới dùng", "Ghi quy tắc để cả đội làm giống nhau"],
      },
    ],
    result: "Một quy trình có AI, có người duyệt",
    prompts: [
      {
        id: "doc-pipeline",
        title: "Tìm deal đang có vấn đề",
        use: "Sáng thứ Hai, trước buổi họp sales.",
        text: "Đây là danh sách deal đang mở, đã đổi tên khách: [dán bảng gồm giai đoạn, giá trị, ngày cập nhật gần nhất, bước tiếp theo, ngày dự kiến chốt].\nTìm: deal không cập nhật trên 14 ngày, deal không có bước tiếp theo, deal đã quá ngày dự kiến chốt.\nXếp theo mức cần xử lý trước và nêu lý do.\nVới 3 deal đầu, viết một câu hỏi quản lý nên hỏi người phụ trách.\nKhông tự tính lại giá trị deal.",
      },
      {
        id: "chon-viec-tu-dong",
        title: "Chọn việc giao cho AI trước",
        use: "Trước khi tốn tiền cho bất kỳ công cụ nào.",
        text: "Đây là những việc tôi lặp lại mỗi tuần: [liệt kê việc, số lần, số phút mỗi lần].\nChấm từng việc theo ba tiêu chí: tốn thời gian, có quy tắc rõ, sai thì hậu quả nhỏ.\nChọn một việc nên giao cho AI trước.\nVẽ quy trình tối đa 6 bước, ghi rõ bước nào AI làm, bước nào người duyệt.\nNêu 2 rủi ro và cách phát hiện sớm.",
      },
    ],
  },
];

export type Level = { title: string; tools: string[] };

/** Practice projects: three areas, three levels. `week` is where the roadmap teaches the first one (1 to 6). */
export const projects: { icon: "sales" | "marketing" | "operations"; name: string; text: string; levels: [Level, Level, Level]; week: number }[] = [
  {
    icon: "sales",
    name: "Sales",
    text: "Gọi đúng người, theo sát đúng lúc.",
    levels: [
      { title: "Bộ email theo sát sau cuộc gặp", tools: ["Trợ lý AI", "Email"] },
      { title: "Danh sách khách có lý do để gọi", tools: ["Trợ lý AI", "Bảng tính"] },
      { title: "Nhắc việc tự động theo từng deal", tools: ["CRM", "AI Agent"] },
    ],
    week: 4,
  },
  {
    icon: "marketing",
    name: "Marketing",
    text: "Viết đều mà vẫn đúng giọng.",
    levels: [
      { title: "Bài LinkedIn từ câu hỏi của khách", tools: ["Trợ lý AI"] },
      { title: "Lịch nội dung cho một tháng", tools: ["Trợ lý AI", "Bảng tính"] },
      { title: "Quy trình từ một bài ra nhiều kênh", tools: ["Trợ lý AI", "AI Agent"] },
    ],
    week: 5,
  },
  {
    icon: "operations",
    name: "Vận hành",
    text: "Bớt việc lặp lại, bớt lỗi nhỏ.",
    levels: [
      { title: "Biên bản họp gọn trong một trang", tools: ["Trợ lý AI"] },
      { title: "Bản tin doanh số hằng tuần", tools: ["Trợ lý AI", "Bảng tính"] },
      { title: "Luồng duyệt báo giá có AI soát lỗi", tools: ["CRM", "AI Agent"] },
    ],
    week: 6,
  },
];
