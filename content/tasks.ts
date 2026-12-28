/**
 * THE SENTENCE ON THE HOMEPAGE: "Tôi là [role], tuần nào cũng đau đầu vì [task]". Vietnamese only for now.
 *
 * - Add a job: add a role. Add a pain: add a task to its role. The page, the library and the links follow.
 * - `id` is the link to share: revbuild.vn/vi#soan-bai opens the homepage with that task chosen.
 * - Prompts are pasted as they are. The parts in [square brackets] are what the reader fills in.
 * - Steps start and end with the person. Claude never has the last word.
 */
import type { Audience } from "@content/library";

export type Task = {
  id: string;
  /** Finishes the sentence, so it starts in lower case. */
  label: string;
  /** Name of the prompt in the library, and when to reach for it. */
  title: string;
  use: string;
  prompt: string;
  steps: { who: "you" | "ai"; text: string }[];
  /** Folder name in content/articles */
  article?: string;
  /** The part after "v=" in a YouTube link. The video box stays hidden until this is filled in. */
  youtube?: string;
};

export type Role = { id: string; label: string; audience: Audience; tasks: Task[] };

const you = (text: string) => ({ who: "you" as const, text });
const ai = (text: string) => ({ who: "ai" as const, text });

export const roles: Role[] = [
  {
    id: "giao-vien",
    label: "giáo viên",
    audience: "individual",
    tasks: [
      {
        id: "soan-bai",
        label: "soạn bài",
        title: "Soạn nháp giáo án một tiết",
        use: "Khi có mục tiêu bài học mà chưa có khung.",
        prompt:
          "Soạn nháp giáo án 45 phút cho bài [tên bài], môn [môn], lớp [lớp].\nCuối giờ học sinh phải làm được: [mục tiêu]. Lớp tôi còn yếu: [chỗ yếu].\nGồm khởi động, hoạt động chính, ba câu hỏi cuối giờ, kèm thời gian cho từng phần.\nThiếu thông tin thì hỏi lại tôi trước khi viết.",
        steps: [you("Chốt mục tiêu bài học"), ai("Soạn nháp giáo án, câu hỏi"), you("Chỉnh cho hợp lớp mình"), ai("Tạo bài tập ba mức"), you("Tự giải lại đáp án")],
        article: "four-parts-of-a-prompt",
      },
      {
        id: "ra-de",
        label: "ra đề và chấm bài",
        title: "Ra đề kiểm tra có đáp án",
        use: "Khi cần đủ ba mức độ, kèm thang điểm.",
        prompt:
          "Soạn đề kiểm tra [15 phút / một tiết] môn [môn], lớp [lớp].\nChỉ dùng kiến thức trong phần này: [dán nội dung bài].\nChia ba mức nhận biết, thông hiểu, vận dụng theo tỉ lệ [tỉ lệ].\nMỗi câu ghi mức độ, đáp án và thang điểm.\nCâu nào bạn không chắc đáp án thì đánh dấu để tôi kiểm tra.",
        steps: [you("Chọn nội dung và tỉ lệ mức độ"), ai("Soạn câu hỏi, đáp án, thang điểm"), you("Giải thử, bỏ câu mơ hồ"), ai("Gom lỗi sai hay gặp sau khi chấm"), you("Cho điểm và quyết định dạy lại gì")],
        article: "what-not-to-share",
      },
      {
        id: "nhan-xet",
        label: "viết nhận xét học sinh",
        title: "Viết nhận xét cho từng học sinh",
        use: "Khi cả lớp cần nhận xét mà ghi chú đang rời rạc.",
        prompt:
          "Viết nhận xét cuối kỳ cho từng học sinh từ ghi chú của tôi, mỗi em 2 đến 3 câu.\nMỗi nhận xét có: một điểm tiến bộ cụ thể, một điều cần cải thiện, một gợi ý cho phụ huynh.\nGiọng ấm áp và thẳng thắn. Không dùng câu chung chung như \"ngoan, chăm chỉ\".\nChỉ dựa vào ghi chú. Em nào thiếu thông tin thì hỏi lại tôi.\nGhi chú, đã thay tên bằng mã: [HS01: ..., HS02: ...]",
        steps: [you("Ghi chú nhanh, thay tên bằng mã"), ai("Viết nháp từng nhận xét"), you("Sửa cho đúng từng em"), ai("Tìm những câu bị trùng giữa các em"), you("Điền tên thật rồi gửi")],
        article: "what-not-to-share",
      },
    ],
  },
  {
    id: "van-phong",
    label: "nhân viên văn phòng",
    audience: "individual",
    tasks: [
      {
        id: "bao-cao",
        label: "báo cáo tuần",
        title: "Viết báo cáo tuần từ ghi chú",
        use: "Khi ghi chú cả tuần nằm rải rác nhiều chỗ.",
        prompt:
          "Viết báo cáo tuần gửi [người nhận] từ ghi chú dưới đây, dưới 250 chữ.\nThứ tự: kết quả chính, việc chậm và lý do, việc tuần tới, điều cần sếp quyết.\nGiữ nguyên con số tôi đưa, không tự suy ra số mới.\nChỗ nào thiếu số liệu thì ghi \"cần bổ sung\".\nGhi chú của tôi: [dán ghi chú]",
        steps: [you("Gom ghi chú trong tuần"), ai("Sắp xếp và viết nháp"), you("Đối chiếu từng con số"), ai("Rút thành ba dòng để nhắn sếp"), you("Đọc lại rồi gửi")],
        article: "four-parts-of-a-prompt",
      },
      {
        id: "bang-tinh",
        label: "gộp bảng tính",
        title: "Gộp nhiều file Excel thành một",
        use: "Khi mỗi phòng ban gửi một kiểu bảng.",
        prompt:
          "Tôi có [số] file Excel cùng loại dữ liệu nhưng tên cột khác nhau.\nTên cột của từng file: [dán dòng tiêu đề].\nTôi cần một bảng tổng hợp theo [phòng ban / tháng].\nHướng dẫn từng bước trên Excel cho người chưa làm bao giờ, viết sẵn công thức để tôi chép.\nCuối cùng, chỉ tôi cách kiểm tra tổng có khớp với các file gốc không.",
        steps: [you("Chỉ đưa tên cột, không đưa dữ liệu thật"), ai("Viết các bước và công thức"), you("Làm thử trên bản sao"), ai("Sửa công thức khi báo lỗi"), you("Đối chiếu tổng với file gốc")],
        article: "what-not-to-share",
      },
      {
        id: "bien-ban",
        label: "biên bản họp",
        title: "Viết biên bản họp một trang",
        use: "Khi họp xong ai cũng nhớ một kiểu.",
        prompt:
          "Từ ghi chú cuộc họp dưới đây, viết biên bản trong một trang.\nGồm: việc đã chốt, bảng việc cần làm (việc, người phụ trách, hạn), câu hỏi còn mở.\nKhông thêm quyết định nào không có trong ghi chú.\nViệc chưa rõ người hoặc hạn thì ghi \"chưa chốt\".\nGhi chú: [dán ghi chú]",
        steps: [you("Ghi ý chính, xin phép nếu ghi âm"), ai("Lọc quyết định và việc cần làm"), you("Kiểm tra tên người và hạn"), ai("Soạn tin nhắc cho từng người"), you("Gửi biên bản")],
        article: "what-to-automate-first",
      },
    ],
  },
  {
    id: "chuyen-gia",
    label: "chuyên gia",
    audience: "individual",
    tasks: [
      {
        id: "de-xuat",
        label: "viết đề xuất",
        title: "Soạn nháp đề xuất gửi khách",
        use: "Khi vừa gặp khách và còn nhớ rõ câu chuyện.",
        prompt:
          "Soạn nháp đề xuất gửi khách hàng, tối đa hai trang.\nVấn đề của khách, theo lời họ kể: [dán ghi chú, đã bỏ tên].\nViệc tôi sẽ làm: [phạm vi]. Thời gian: [các mốc].\nThứ tự: vấn đề, cách làm, kết quả bàn giao, việc khách cần chuẩn bị, việc không nằm trong phạm vi.\nKhông hứa kết quả bằng con số. Để trống phần phí cho tôi điền.",
        steps: [you("Ghi lại lời khách kể"), ai("Soạn nháp theo khung"), you("Chốt phạm vi và phí"), ai("Đóng vai khách, hỏi chỗ chưa rõ"), you("Sửa rồi gửi")],
        article: "four-parts-of-a-prompt",
      },
      {
        id: "tai-lieu",
        label: "đọc tài liệu dài",
        title: "Đọc nhanh một tài liệu dài",
        use: "Khi phải ra quyết định từ vài chục trang.",
        prompt:
          "Đọc tài liệu tôi gửi kèm. Tôi là [nghề của bạn] và cần quyết định về [việc].\nNêu năm ý chính, mỗi ý kèm số trang.\nChỉ ra điểm nào ảnh hưởng trực tiếp đến quyết định của tôi.\nNêu chỗ tài liệu mâu thuẫn hoặc bỏ ngỏ.\nĐiều gì không có trong tài liệu thì nói là không có, đừng suy đoán.",
        steps: [you("Bỏ thông tin mật trước khi gửi"), ai("Tóm tắt, kèm số trang"), you("Mở lại trang gốc của ý quan trọng"), ai("Trả lời câu hỏi sâu hơn"), you("Kết luận và chịu trách nhiệm")],
        article: "what-not-to-share",
      },
      {
        id: "chia-se",
        label: "viết bài chia sẻ",
        title: "Viết bài chia sẻ từ chuyện thật",
        use: "Khi có chuyện hay mà không biết mở đầu.",
        prompt:
          "Tôi muốn viết một bài chia sẻ chuyên môn cho [người đọc].\nTrước khi viết, hỏi tôi từng câu một, tối đa 5 câu, để lấy ra một chuyện có thật và điều tôi rút ra.\nSau đó viết nháp 200 đến 300 chữ, mở đầu bằng tình huống cụ thể.\nDùng cách nói của tôi. Không bịa ví dụ hay số liệu.",
        steps: [you("Chọn một chuyện có thật"), ai("Hỏi để lấy chi tiết"), you("Trả lời bằng lời của mình"), ai("Viết nháp, gợi ý ba câu mở đầu"), you("Sửa giọng, kiểm tra rồi đăng")],
        article: "content-week-with-ai",
      },
    ],
  },
  {
    id: "chu-doanh-nghiep",
    label: "chủ doanh nghiệp",
    audience: "business",
    tasks: [
      {
        id: "lead",
        label: "lead không ai theo",
        title: "Viết quy tắc xử lý lead",
        use: "Khi lead về nhưng không rõ ai phải gọi.",
        prompt:
          "Giúp tôi viết quy tắc xử lý lead cho công ty [ngành, quy mô].\nLead đến từ [nguồn]. Đội có [số] người bán. Hiện đang làm: [mô tả].\nTrong một trang, ghi rõ: ai nhận lead, liên hệ trong bao lâu, liên hệ mấy lần, khi nào chuyển người khác, khi nào dừng.\nKèm ba mẫu tin nhắn cho ba lần liên hệ đầu.\nĐiểm nào bạn đang giả định thì ghi rõ để tôi xác nhận.",
        steps: [you("Chốt ai chịu trách nhiệm với lead"), ai("Soạn quy tắc và tin nhắn mẫu"), you("Chạy thử với một nhóm nhỏ"), ai("Lọc ra lead đã quá hạn"), you("Xử lý lead bị bỏ quên")],
        article: "crm-unclear-process",
      },
      {
        id: "du-bao",
        label: "dự báo theo cảm giác",
        title: "Soi lại dự báo doanh số",
        use: "Trước buổi họp doanh số.",
        prompt:
          "Đây là các cơ hội đang mở, đã đổi tên khách: [mã, giá trị, giai đoạn, ngày liên hệ gần nhất, bước tiếp theo, ngày dự kiến chốt].\nChỉ ra cơ hội có rủi ro: quá ngày chốt, lâu không liên hệ, chưa có bước tiếp theo.\nVới mỗi cơ hội đó, viết một câu tôi nên hỏi người phụ trách.\nCộng giá trị theo hai nhóm: đã có và chưa có bước tiếp theo.\nKhông tự đoán xác suất chốt.",
        steps: [you("Xuất danh sách, đổi tên khách"), ai("Chỉ ra cơ hội có rủi ro"), you("Hỏi người phụ trách"), ai("Gợi ý điều kiện cho từng giai đoạn"), you("Chốt con số dự báo")],
        article: "pipeline-stage-definitions",
      },
      {
        id: "crm",
        label: "đội không nhập CRM",
        title: "Bỏ bớt trường thừa trong CRM",
        use: "Khi đội nói nhập CRM mất thời gian.",
        prompt:
          "Đội tôi có CRM nhưng không nhập đủ. Các trường đang bắt nhập: [danh sách].\nNhững quyết định tôi cần từ dữ liệu này: [ví dụ: tuần này nên gặp ai].\nXếp từng trường vào một nhóm: bắt buộc, nhập sau, bỏ.\nMỗi trường ghi rõ phục vụ quyết định nào. Không phục vụ quyết định nào thì bỏ.\nSau đó viết năm câu để tôi hỏi đội vì sao họ không nhập.",
        steps: [you("Liệt kê quyết định cần dữ liệu"), ai("Xếp trường: giữ, để sau, bỏ"), you("Hỏi đội vì sao không nhập"), ai("Soạn hướng dẫn nhập một trang"), you("Chốt và làm gương dùng trước")],
        article: "crm-unclear-process",
      },
    ],
  },
];

export const tasks = roles.flatMap((r) => r.tasks.map((t) => ({ ...t, role: r })));
