/** Prompts for salespeople, shown in the business half of the library. Written to be pasted: fill in the [square brackets]. */
export type Prompt = { id: string; title: string; use: string; text: string };

export const salesPrompts: Prompt[] = [
  {
    id: "gioi-thieu",
    title: "Để Claude hiểu việc của bạn",
    use: "Làm một lần, dán vào đầu mọi cuộc trò chuyện sau này.",
    text:
      "Hãy phỏng vấn tôi để viết một trang mô tả công việc sales của tôi.\nHỏi từng câu một, tối đa 8 câu, về: sản phẩm tôi bán, khách hàng chính, lý do họ mua, lý do họ từ chối, đối thủ, cách tôi xưng hô với khách.\nKhi đủ thông tin, viết lại thành một trang dưới 250 chữ để tôi dán vào các cuộc trò chuyện sau.\nKhông thêm điều gì tôi chưa nói.",
  },
  {
    id: "kiem-tra",
    title: "Nhờ Claude tự soát lỗi",
    use: "Dùng ngay sau khi Claude trả lời, trước khi gửi cho khách.",
    text:
      "Soát lại câu trả lời vừa rồi của bạn.\nLập bảng gồm ba cột: dữ kiện, nguồn, mức chắc chắn.\nĐánh dấu mọi tên riêng, con số, ngày tháng và lời hứa mà tôi chưa cung cấp.\nChỗ nào bạn suy đoán, ghi rõ là suy đoán.\nSau đó viết lại bản sạch, bỏ hết phần suy đoán.",
  },
  {
    id: "chan-dung-khach",
    title: "Viết chân dung khách phù hợp",
    use: "Khi bạn thấy công ty nào cũng có thể là khách.",
    text:
      "Đây là 5 khách hàng tốt nhất của tôi, đã đổi tên: [mô tả ngành, quy mô, vì sao họ mua].\nĐây là 3 khách tôi mất nhiều công mà không hợp: [mô tả].\nTìm điểm chung và điểm khác giữa hai nhóm.\nViết cho tôi: 5 tiêu chí chọn, 3 tiêu chí loại, 5 dấu hiệu công khai cho thấy một công ty đang cần.\nMỗi tiêu chí phải kiểm tra được trên website hoặc tin tuyển dụng.",
  },
  {
    id: "tim-hieu-cong-ty",
    title: "Tìm hiểu một công ty trước khi gọi",
    use: "Cần một lý do cụ thể để mở lời.",
    text:
      "Tìm thông tin công khai về công ty [tên công ty, website].\nDựa trên tiêu chí của tôi: [dán tiêu chí].\nTrả lời: họ đang làm gì, có thay đổi gì trong 6 tháng qua, vì sao có thể cần [sản phẩm của tôi].\nMỗi ý kèm đường dẫn nguồn. Không tìm thấy thì ghi \"không có thông tin\".\nChấm điểm phù hợp từ 1 đến 5 và viết một câu mở lời dưới 30 chữ.",
  },
  {
    id: "chuan-bi-gap",
    title: "Một trang chuẩn bị cuộc gặp",
    use: "Mười phút trước khi gặp khách.",
    text:
      "Tôi sắp gặp [chức danh] của một công ty [ngành, quy mô].\nLịch sử trao đổi, đã đổi tên: [dán ghi chú].\nViết một trang gồm: 3 dòng tóm tắt, việc còn dở của hai bên, 3 vấn đề có thể họ đang gặp, 5 câu hỏi mở.\nCâu hỏi phải dựa trên ghi chú, không dùng câu hỏi chung chung.\nĐiều gì là phỏng đoán thì ghi rõ.",
  },
  {
    id: "dong-vai",
    title: "Tập trả lời phản đối",
    use: "Trước một cuộc đàm phán khó.",
    text:
      "Bạn đóng vai [chức danh] của một công ty đang xem sản phẩm của tôi: [mô tả sản phẩm].\nBạn quan tâm nhưng lo về [giá, thời gian triển khai, đội ngũ ngại thay đổi].\nMỗi lần chỉ nói một câu phản đối, đợi tôi trả lời rồi mới tiếp.\nSau 5 lượt, dừng đóng vai và nhận xét: câu nào tôi trả lời tốt, câu nào né tránh, nên nói lại thế nào.",
  },
  {
    id: "email-theo-sat",
    title: "Email sau cuộc gặp",
    use: "Gửi trong ngày, khi khách còn nhớ câu chuyện.",
    text:
      "Đây là ghi chú cuộc họp của tôi với khách, đã đổi tên: [dán ghi chú].\nViết email theo sát, tối đa 120 chữ, xưng [em/tôi].\nMở đầu bằng vấn đề khách lo nhất, không cảm ơn chung chung.\nNhắc lại việc tôi đã hứa. Kết bằng một câu hỏi có ngày giờ cụ thể.\nChỗ nào ghi chú không có, hỏi lại tôi, không tự đoán.",
  },
  {
    id: "khach-im-lang",
    title: "Ba tin nhắn khi khách im lặng",
    use: "Khi bạn định nhắn \"anh xem đến đâu rồi ạ\".",
    text:
      "Khách đã nhận báo giá [số ngày] ngày mà chưa trả lời. Bối cảnh, đã đổi tên: [dán ghi chú].\nViết 3 tin nhắn cách nhau 4 đến 5 ngày, mỗi tin dưới 60 chữ.\nTin 1 đưa thêm một thông tin có ích cho vấn đề của họ.\nTin 2 hỏi một câu dễ trả lời bằng có hoặc không.\nTin 3 lịch sự khép lại, để ngỏ khả năng quay lại.\nKhông trách móc, không tạo gấp gáp giả.",
  },
  {
    id: "y-tuong-bai",
    title: "Tìm đề tài từ câu hỏi của khách",
    use: "Khi không biết hôm nay viết gì.",
    text:
      "Đây là những câu khách hàng hỏi tôi tháng này: [dán câu hỏi, đã bỏ tên].\nGom thành các nhóm chủ đề.\nVới mỗi nhóm, đề xuất 2 bài viết: tiêu đề, ý chính trong một câu, và câu hỏi bạn cần hỏi tôi để có ví dụ thật.\nBỏ qua đề tài mà ai cũng viết được nếu không có trải nghiệm của tôi.",
  },
  {
    id: "giu-giong",
    title: "Viết bài mà vẫn là giọng bạn",
    use: "Khi bài Claude viết nghe giống mọi người khác.",
    text:
      "Đây là 3 bài tôi tự viết: [dán bài].\nMô tả giọng văn của tôi trong 5 gạch đầu dòng: độ dài câu, cách mở đầu, từ hay dùng, từ không bao giờ dùng, cách kết.\nSau đó viết bài mới về [chủ đề], dùng câu chuyện này: [kể ngắn].\nTối đa 200 chữ. Không thêm số liệu hay trải nghiệm mà tôi chưa kể.",
  },
  {
    id: "doc-pipeline",
    title: "Tìm deal đang có vấn đề",
    use: "Sáng thứ Hai, trước buổi họp sales.",
    text:
      "Đây là danh sách deal đang mở, đã đổi tên khách: [dán bảng gồm giai đoạn, giá trị, ngày cập nhật gần nhất, bước tiếp theo, ngày dự kiến chốt].\nTìm: deal không cập nhật trên 14 ngày, deal không có bước tiếp theo, deal đã quá ngày dự kiến chốt.\nXếp theo mức cần xử lý trước và nêu lý do.\nVới 3 deal đầu, viết một câu hỏi quản lý nên hỏi người phụ trách.\nKhông tự tính lại giá trị deal.",
  },
  {
    id: "chon-viec-tu-dong",
    title: "Chọn việc giao cho Claude trước",
    use: "Trước khi tốn tiền cho bất kỳ công cụ nào.",
    text:
      "Đây là những việc tôi lặp lại mỗi tuần: [liệt kê việc, số lần, số phút mỗi lần].\nChấm từng việc theo ba tiêu chí: tốn thời gian, có quy tắc rõ, sai thì hậu quả nhỏ.\nChọn một việc nên giao cho Claude trước.\nVẽ quy trình tối đa 6 bước, ghi rõ bước nào AI làm, bước nào người duyệt.\nNêu 2 rủi ro và cách phát hiện sớm.",
  },
];
