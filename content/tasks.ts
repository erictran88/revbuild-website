/**
 * THE SENTENCE ON THE HOMEPAGE: "Tôi là [role], tuần nào cũng đau đầu vì [task]". Vietnamese only for now.
 *
 * - Sales and Marketing in small companies only. Add a job: add a role. Add a pain: add a task to its role.
 * - `id` is the link to share: revbuild.vn/vi#du-bao opens the homepage with that task chosen.
 * - Prompts are pasted as they are. The parts in [square brackets] are what the reader fills in.
 * - Steps start and end with the person. Claude never has the last word.
 */
export type Task = {
  id: string;
  /** Finishes the sentence, so it starts in lower case. */
  label: string;
  /** Name of the prompt in the library, and when to reach for it. */
  title: string;
  use: string;
  prompt: string;
  steps: { who: "you" | "ai"; text: string }[];
  /** The invitation beside the answer. */
  next: { title: string; text: string };
  /** Folder name in content/articles */
  article?: string;
  /** The part after "v=" in a YouTube link. The video box stays hidden until this is filled in. */
  youtube?: string;
};

export type Role = { id: string; label: string; tasks: Task[] };

const you = (text: string) => ({ who: "you" as const, text });
const ai = (text: string) => ({ who: "ai" as const, text });

export const roles: Role[] = [
  {
    id: "chu-doanh-nghiep",
    label: "chủ doanh nghiệp",
    tasks: [
      {
        id: "lead",
        label: "lead không ai theo",
        title: "Viết quy tắc xử lý lead",
        use: "Khi lead về nhưng không rõ ai phải gọi.",
        prompt:
          "Giúp tôi viết quy tắc xử lý lead cho công ty [ngành, quy mô].\nLead đến từ [nguồn]. Đội có [số] người bán. Hiện đang làm: [mô tả].\nTrong một trang, ghi rõ: ai nhận lead, liên hệ trong bao lâu, liên hệ mấy lần, khi nào chuyển người khác, khi nào dừng.\nKèm ba mẫu tin nhắn cho ba lần liên hệ đầu.\nĐiểm nào bạn đang giả định thì ghi rõ để tôi xác nhận.",
        steps: [you("Chốt ai chịu trách nhiệm với lead"), ai("Soạn quy tắc và tin nhắn mẫu"), you("Chạy thử với một nhóm nhỏ"), ai("Lọc ra lead đã quá hạn"), you("Xử lý lead bị bỏ quên")],
        next: { title: "Muốn lead nào cũng có người theo?", text: "Eric cùng đội bạn chốt ai nhận, liên hệ trong bao lâu, rồi đưa quy tắc đó vào CRM." },
        article: "crm-unclear-process",
      },
      {
        id: "crm",
        label: "đội không nhập CRM",
        title: "Bỏ bớt trường thừa trong CRM",
        use: "Khi đội nói nhập CRM mất thời gian.",
        prompt:
          "Đội tôi có CRM nhưng không nhập đủ. Các trường đang bắt nhập: [danh sách].\nNhững quyết định tôi cần từ dữ liệu này: [ví dụ: tuần này nên gặp ai].\nXếp từng trường vào một nhóm: bắt buộc, nhập sau, bỏ.\nMỗi trường ghi rõ phục vụ quyết định nào. Không phục vụ quyết định nào thì bỏ.\nSau đó viết năm câu để tôi hỏi đội vì sao họ không nhập.",
        steps: [you("Liệt kê quyết định cần dữ liệu"), ai("Xếp trường: giữ, để sau, bỏ"), you("Hỏi đội vì sao không nhập"), ai("Soạn hướng dẫn nhập một trang"), you("Chốt và làm gương dùng trước")],
        next: { title: "Muốn đội chịu dùng CRM?", text: "Eric cùng bạn bỏ trường thừa và thiết lập lại theo cách đội đang bán." },
        article: "crm-unclear-process",
      },
      {
        id: "giu-khach",
        label: "sales nghỉ là mất khách",
        title: "Lập quy trình bàn giao khách",
        use: "Khi thông tin khách nằm trong điện thoại của từng người.",
        prompt:
          "Giúp tôi lập quy trình bàn giao khách hàng khi một người bán nghỉ việc hoặc đổi vị trí.\nCông ty [ngành], đội [số] người bán. Thông tin khách hiện nằm ở: [Zalo cá nhân, file riêng, CRM].\nViết: danh sách thông tin bắt buộc có cho mỗi khách, các bước bàn giao trong [số] ngày, ai xác nhận từng bước.\nKèm một tin nhắn giới thiệu người phụ trách mới tới khách.\nChỉ ra ba thông tin nên lưu chung ngay từ hôm nay, và lý do.",
        steps: [you("Liệt kê khách theo người phụ trách"), ai("Soạn danh sách và các bước bàn giao"), you("Chốt thông tin nào phải lưu chung"), ai("Soạn tin giới thiệu người phụ trách mới"), you("Gọi cho những khách quan trọng nhất")],
        next: { title: "Muốn giữ khách khi sales nghỉ?", text: "Eric cùng bạn đưa thông tin khách về một chỗ và dựng các bước bàn giao." },
        article: "crm-unclear-process",
      },
    ],
  },
  {
    id: "quan-ly-ban-hang",
    label: "quản lý bán hàng",
    tasks: [
      {
        id: "quy-trinh",
        label: "mỗi người bán một kiểu",
        title: "Viết quy trình bán hàng một trang",
        use: "Khi hỏi mỗi người lại nghe một cách bán khác nhau.",
        prompt:
          "Giúp tôi viết quy trình bán hàng một trang cho đội bán [sản phẩm] tới [nhóm khách].\nĐây là cách ba người trong đội đang làm, đã bỏ tên khách: [mô tả từng người].\nTìm những bước cả ba đều làm và những chỗ mỗi người một kiểu.\nĐề xuất tối đa 6 giai đoạn. Mỗi giai đoạn ghi: việc phải làm, khách phải xác nhận điều gì thì mới chuyển bước.\nChỗ cần tôi quyết định thì viết thành câu hỏi, đừng tự chọn thay tôi.",
        steps: [you("Hỏi từng người cách họ đang bán"), ai("Tìm điểm chung và chỗ khác nhau"), you("Chốt giai đoạn và điều kiện chuyển"), ai("Viết bản một trang và danh sách việc"), you("Chạy thử trên vài cơ hội đang mở")],
        next: { title: "Muốn cả đội bán cùng một cách?", text: "Eric cùng đội bạn chốt các giai đoạn, rồi chạy thử trên cơ hội thật." },
        article: "pipeline-stage-definitions",
      },
      {
        id: "du-bao",
        label: "dự báo theo cảm giác",
        title: "Soi lại dự báo doanh số",
        use: "Trước buổi họp doanh số.",
        prompt:
          "Đây là các cơ hội đang mở, đã đổi tên khách: [mã, giá trị, giai đoạn, ngày liên hệ gần nhất, bước tiếp theo, ngày dự kiến chốt].\nChỉ ra cơ hội có rủi ro: quá ngày chốt, lâu không liên hệ, chưa có bước tiếp theo.\nVới mỗi cơ hội đó, viết một câu tôi nên hỏi người phụ trách.\nCộng giá trị theo hai nhóm: đã có và chưa có bước tiếp theo.\nKhông tự đoán xác suất chốt.",
        steps: [you("Xuất danh sách, đổi tên khách"), ai("Chỉ ra cơ hội có rủi ro"), you("Hỏi người phụ trách"), ai("Gợi ý điều kiện cho từng giai đoạn"), you("Chốt con số dự báo")],
        next: { title: "Muốn dự báo có căn cứ?", text: "Eric cùng bạn định nghĩa lại từng giai đoạn và dựng báo cáo trên CRM." },
        article: "pipeline-stage-definitions",
      },
      {
        id: "nguoi-moi",
        label: "người mới mãi chưa bán được",
        title: "Lập kế hoạch 30 ngày cho sales mới",
        use: "Khi người mới chỉ học bằng cách đi theo người cũ.",
        prompt:
          "Lập kế hoạch 30 ngày cho một người bán hàng mới, bán [sản phẩm] tới [nhóm khách].\nTài liệu đang có: [liệt kê]. Người kèm có [số] giờ mỗi tuần.\nChia theo tuần. Mỗi tuần ghi: học gì, làm gì với khách, người kèm kiểm tra bằng cách nào.\nViết 10 câu khách hay hỏi để người mới tập trả lời. Chưa đủ thông tin để trả lời thì để trống.\nKhông đặt chỉ tiêu doanh số thay tôi.",
        steps: [you("Chọn điều người mới phải làm được"), ai("Soạn kế hoạch theo tuần"), you("Chốt lịch với người kèm"), ai("Đóng vai khách để người mới tập"), you("Nghe thử và góp ý trực tiếp")],
        next: { title: "Muốn người mới vào việc nhanh hơn?", text: "Eric cùng bạn viết lại cách bán của đội thành tài liệu để người mới học và tập." },
        article: "sales-call-prep-with-claude",
      },
    ],
  },
  {
    id: "marketing",
    label: "người làm marketing",
    tasks: [
      {
        id: "noi-dung",
        label: "nội dung lúc có lúc không",
        title: "Lập lịch nội dung hai tuần",
        use: "Khi hết ý tưởng, hoặc bận là ngừng đăng.",
        prompt:
          "Lập lịch nội dung hai tuần cho [kênh] của công ty bán [sản phẩm] tới [nhóm khách].\nĐây là câu khách hay hỏi, đã bỏ tên: [dán câu hỏi]. Mỗi tuần đội làm được [số] bài.\nMỗi bài ghi: câu hỏi của khách, ý chính trong một câu, tư liệu thật cần xin và xin ai.\nSắp theo mức gần với quyết định mua.\nKhông viết sẵn số liệu hay chuyện khách hàng mà tôi chưa cung cấp.",
        steps: [you("Xin sales câu khách hay hỏi"), ai("Gom nhóm và xếp lịch"), you("Chọn bài, lấy ví dụ thật"), ai("Viết nháp và bản ngắn cho từng kênh"), you("Kiểm tra dữ kiện rồi đăng")],
        next: { title: "Muốn đăng đều mà không đuối?", text: "Eric cùng đội bạn dựng cách làm nội dung hằng tuần với Claude." },
        article: "content-week-with-ai",
      },
      {
        id: "nguon-khach",
        label: "không rõ khách đến từ đâu",
        title: "Thống nhất cách ghi nguồn khách",
        use: "Khi vẫn chi quảng cáo mà không biết kênh nào ra khách.",
        prompt:
          "Giúp tôi thống nhất cách ghi nguồn khách hàng cho công ty [ngành].\nCác kênh đang chạy: [liệt kê]. Khách để lại thông tin qua: [form, Zalo, điện thoại, sự kiện].\nĐề xuất tối đa 8 nguồn, đặt tên dễ hiểu, kèm quy tắc chọn khi khách đi qua nhiều kênh.\nMỗi nguồn ghi: ai nhập, nhập lúc nào, lấy thông tin từ đâu.\nCuối cùng, vẽ mẫu bảng theo dõi hằng tháng: chi phí, lead, cơ hội, đơn hàng. Để trống số liệu cho tôi điền.",
        steps: [you("Liệt kê mọi nơi khách tìm đến"), ai("Gom thành danh sách nguồn"), you("Chốt ai ghi và ghi lúc nào"), ai("Tạo mẫu bảng theo dõi"), you("Đối chiếu với đơn hàng thật")],
        next: { title: "Muốn biết kênh nào ra khách?", text: "Eric cùng bạn thống nhất cách ghi nguồn và theo dõi đến tận đơn hàng." },
        article: "what-to-automate-first",
      },
      {
        id: "lead-kem",
        label: "sales chê lead kém",
        title: "Thống nhất thế nào là lead tốt",
        use: "Khi marketing đủ số lead mà sales nói không dùng được.",
        prompt:
          "Giúp marketing và sales thống nhất thế nào là một lead đủ tốt để chuyển.\nChúng tôi bán [sản phẩm] tới [nhóm khách].\nĐây là 5 lead đã thành khách và 5 lead bị sales từ chối, đã đổi tên: [mô tả ngắn từng lead].\nTìm điểm khác nhau. Đề xuất tối đa 5 tiêu chí, mỗi tiêu chí phải kiểm tra được bằng một câu hỏi.\nViết quy tắc phản hồi: sales trả lại lead thì ghi lý do gì, trong bao lâu.\nMẫu này nhỏ, nên nói rõ kết luận nào chưa chắc.",
        steps: [you("Chọn lead tốt và lead bị từ chối"), ai("Tìm điểm khác, đề xuất tiêu chí"), you("Họp hai đội để chốt"), ai("Viết câu hỏi lọc và quy tắc trả lại"), you("Xem lại tiêu chí sau một tháng")],
        next: { title: "Muốn hai đội thôi tranh cãi về lead?", text: "Eric cùng hai đội chốt tiêu chí lead tốt và quy tắc trả lại lead." },
        article: "pipeline-stage-definitions",
      },
    ],
  },
];

export const tasks = roles.flatMap((r) => r.tasks.map((t) => ({ ...t, role: r })));
