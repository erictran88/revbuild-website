# RevBuild: revbuild.vn

Website song ngữ Việt/Anh của RevBuild. Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4.
Mọi trang được render tĩnh khi build. Phần chạy trên server chỉ có `POST /api/contact` và chuyển hướng ngôn ngữ.

## Chạy trên máy

Cần Node.js 20.9 trở lên.

```bash
npm install
```

```bash
cp .env.example .env.local
```

```bash
npm run dev
```

Mở http://localhost:3000. Muốn thử form khi chưa có nơi nhận, đặt `CONTACT_DEV_LOG=true` trong `.env.local`: nội dung sẽ in ra terminal.

| Lệnh | Việc |
|---|---|
| `npm run check` | Lint, kiểm tra kiểu, unit test và build production. Chạy trước mỗi lần deploy |
| `npm run e2e` | Test trình duyệt ở desktop, tablet, mobile trên bản build. Cần `npm run build` trước; lần đầu cần `npx playwright install chromium` |
| `npm run build` rồi `npm start` | Chạy bản production |

## Việc cần làm trước khi go-live

- [ ] Đặt nơi nhận form: `CONTACT_WEBHOOK_URL` hoặc bộ biến Resend. **Chưa đặt thì form báo lỗi cho khách.** Gửi thử một lần trên bản production.
- [ ] Duyệt lời hứa và cách làm việc ở trang Cá nhân và Doanh nghiệp (`content/pages/consulting.ts`), cùng 12 mẫu yêu cầu trong `content/tasks.ts`.
- [ ] Duyệt tiểu sử trong `content/founder.ts`, thêm ảnh và liên kết.
- [ ] Đọc lại các bài viết đang đăng. Bài còn là mẫu thì không hiện trong thư viện: tìm `placeholder: true` trong thư mục `content/`.
- [ ] Xin Anthropic xác nhận cách nhắc tên Claude: trang Về RevBuild (`content/pages/about.ts`), chủ đề "Claude thực hành" và bài viết về Claude. Không dùng logo của họ.
- [ ] Thêm trang chính sách quyền riêng tư. Form đã có ô đồng ý liên hệ; cả hai cần người có chuyên môn pháp lý xem lại.
- [ ] Khi nội dung đã duyệt, đặt `ALLOW_INDEXING=true` rồi deploy lại. **Chưa đặt thì Google không index trang nào.**
- [ ] Đặt ID cho GA4 và Meta Pixel nếu dùng, xác minh Search Console rồi gửi `https://revbuild.vn/sitemap.xml`.

## Cấu trúc

```
content/                 Toàn bộ nội dung. Sửa chữ ở đây, không cần động vào giao diện
  launch.ts              TRANG VÀ NGÔN NGỮ NÀO ĐANG MỞ cho khách xem
  tasks.ts               CÂU Ở TRANG CHỦ: nghề, việc đang vướng, mẫu yêu cầu, ai làm phần nào
  library.ts             THƯ VIỆN: video, ebook, nhãn bộ lọc
  sales-prompts.ts       12 mẫu yêu cầu cho người bán hàng
  offers.ts              (trang đang ẩn) WORKSHOP, DỊCH VỤ, GIÁ, lịch workshop
  use-cases.ts           Tình huống ứng dụng và quy trình người/AI
  products.ts            Sản phẩm trong trang Xây dựng, danh mục, trạng thái
  site.ts                Tên, tagline, các câu thương hiệu
  navigation.ts          Menu và nhãn CTA
  inquiry-types.ts       Loại yêu cầu, dùng chung cho URL và form
  founder.ts  contact.ts Hồ sơ founder, thông tin liên hệ công khai
  contact-form.ts  ui.ts Nhãn form, thông báo lỗi, nhãn giao diện
  pages/                 Nội dung từng trang và thẻ SEO. consulting.ts là trang Cá nhân và Doanh nghiệp
  articles/<tên>/        vi.md và en.md của cùng một bài viết
src/
  app/[locale]/          Các trang: learn, personal, business, apply, build, services, about, contact
  app/api/contact/       Nhận form
  app/og/                Ảnh chia sẻ mạng xã hội, tự tạo lúc build
  app/globals.css        Design token: màu, cỡ chữ, khoảng cách
  components/            Component dùng lại
  lib/                   Ngôn ngữ, SEO, bài viết, tìm kiếm, xử lý form
  proxy.ts               Chuyển URL không có ngôn ngữ về /vi
tests/  e2e/             Unit test và test trình duyệt
```

## Mở và ẩn trang

Web đang mở: trang chủ, Thư viện (`/learn`), Cá nhân (`/personal`), Doanh nghiệp (`/business`) và Liên hệ, chỉ tiếng Việt. Các trang Ứng dụng, Xây dựng, Workshop & Dịch vụ, Về RevBuild và bản tiếng Anh vẫn nằm trong code nhưng tự chuyển về trang chủ.

Mở lại trong `content/launch.ts`: thêm `"/services"` vào `livePages`, hoặc `"en"` vào `liveLocales`. Menu, chân trang và sitemap tự cập nhật. Trước khi mở, thay hết nội dung mẫu của trang đó.

Xem các trang đang ẩn trên máy: `SHOW_HIDDEN_PAGES=true npm run dev`.

## Sửa nội dung

Nội dung luôn có cặp `vi` và `en`. Thiếu một bên thì build hoặc test báo lỗi, nên không thể lỡ đăng trang thiếu bản dịch.
Có thể sửa ngay trên GitHub: mở file, bấm biểu tượng bút chì, lưu. Vercel tự build và cập nhật web.

**Đổi giá hoặc lịch workshop** (`content/offers.ts`):

| Muốn | Sửa |
|---|---|
| Đổi giá | `price: { from: 499_000, ... }` của gói đó |
| Ẩn giá một gói | `price: null` |
| Ẩn mọi giá trên web | `showPrices = false` |
| Ẩn hẳn một gói | thêm `hidden: true` |
| Mở lịch workshop | điền `nextPublicWorkshop`, có ví dụ sẵn trong file |

**Thêm video:** thêm một dòng vào `videos` trong `content/library.ts`, có ví dụ sẵn. Mã video là phần sau `v=` trong link YouTube. Muốn video hiện ngay trong câu trả lời ở trang chủ thì điền thêm `youtube` cho việc đó trong `content/tasks.ts`. YouTube chỉ được tải khi khách bấm phát.

**Thêm ebook:** thêm một dòng vào `ebooks` trong `content/library.ts`. Khách bấm vào sẽ tới form liên hệ đã điền sẵn tên ebook, bạn gửi file qua Zalo.

Loại nội dung nào chưa có gì thì tự ẩn khỏi bộ lọc.

**Thêm nghề hoặc việc ở trang chủ:** sửa `content/tasks.ts`. Mỗi việc có link riêng để chia sẻ, ví dụ `revbuild.vn/vi#soan-bai`. Link phần doanh nghiệp của thư viện: `/vi/learn?cho=doanh-nghiep`.

Trang chủ, Cá nhân và Doanh nghiệp chỉ có tiếng Việt: phải viết bản tiếng Anh trước khi mở `"en"`.

**Ảnh Eric:** bỏ ảnh vào `public/images/`, rồi điền `photo` trong `content/founder.ts`. Ảnh hiện ở phần giới thiệu Eric, cắt thành hình vuông nên để mặt ở giữa. Chưa có ảnh thì chỉ hiện chữ.

**Thêm bài viết:** tạo thư mục `content/articles/<tên-bất-kỳ>/` gồm `vi.md` và `en.md`:

```md
---
title: "Tiêu đề"
slug: duong-dan-cua-bai
description: "Một câu tóm tắt, dùng cho danh sách và Google."
category: sales
tags: [CRM, quy trình]
date: 2027-01-15
---

Nội dung Markdown.
```

`category` là một trong: `fundamentals`, `claude`, `sales`, `marketing`, `productivity`, `business`, `build`. Bài `sales`, `marketing`, `business` nằm ở phần Doanh nghiệp của thư viện, còn lại ở phần Cá nhân. Mỗi ngôn ngữ có slug riêng; nút đổi ngôn ngữ tự tìm đúng bản dịch. **Hình bìa:** điền `cover`, hoặc vẽ thêm một hình cùng tên thư mục bài trong `scenes` của `src/components/scene.tsx`. Trường tùy chọn: `cover` (ảnh 16:9 trong `public/`), `author`, `updated`, `placeholder`. Thời gian đọc được tính tự động.

**Thêm tình huống ứng dụng:** thêm một mục vào `content/use-cases.ts`.

**Thêm sản phẩm:** thêm một mục vào `content/products.ts`. `cover` nhận ảnh trong `public/` (`{ image: "/images/x.jpg" }`, tỷ lệ 16:10) hoặc hình vẽ có sẵn (`{ scene: "flow" }`). Không đưa dự án khách hàng, dữ liệu thật hoặc source code vào đây khi chưa được phép.

**Nhắc tên công cụ:** RevBuild chỉ dùng và chia sẻ Claude. Chỗ nào khách thao tác thì ghi "Claude"; chữ "AI" chỉ dùng cho chủ đề chung (tiêu đề, từ khóa tìm kiếm). Không giới thiệu trợ lý AI khác.

**`placeholder: true`** gắn nhãn "Nội dung mẫu", thêm `noindex`, loại khỏi sitemap và thư viện.

**Tiêu đề tiếng Việt:** dùng `\u00a0` thay dấu cách để giữ từ ghép trên cùng một dòng, ví dụ `"kinh\u00a0doanh"`.

## Biến môi trường

| Biến | Bắt buộc | Ý nghĩa |
|---|---|---|
| `CONTACT_WEBHOOK_URL` | Một trong hai cách nhận form | URL nhận JSON qua POST: CRM, n8n, Make, Zapier... |
| `CONTACT_WEBHOOK_SECRET` | Không | Gửi kèm dạng `Authorization: Bearer ...` |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Một trong hai cách nhận form, cần đủ cả ba | Gửi email qua Resend. `TO` nhận nhiều địa chỉ, cách nhau dấu phẩy. Domain của `FROM` phải được xác minh ở Resend. Khi chưa có domain, đặt `FROM` là `onboarding@resend.dev`: chỉ gửi được tới email đã đăng ký tài khoản Resend |
| `CONTACT_DEV_LOG` | Không | `true` để in ra terminal. Chỉ có tác dụng với `npm run dev` |
| `NEXT_PUBLIC_SITE_URL` | Không | Mặc định `https://revbuild.vn`. Dùng cho canonical, sitemap, ảnh chia sẻ |
| `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE` | Không | Hiện công khai trên web. Để trống thì ẩn |
| `ALLOW_INDEXING` | Khi ra mắt | `true` để cho Google index. Để trống thì mọi trang gửi `noindex` |
| `NEXT_PUBLIC_GA_ID` | Không | `G-XXXXXXXXXX` của Google Analytics 4 |
| `NEXT_PUBLIC_META_PIXEL_ID` | Không | Dãy số ID của Meta Pixel |
| `GOOGLE_SITE_VERIFICATION` | Không | Mã xác minh Search Console |

Biến `NEXT_PUBLIC_*`, `ALLOW_INDEXING` và `GOOGLE_SITE_VERIFICATION` được ghi vào trang lúc build: đổi xong phải deploy lại.

## Form liên hệ

Dữ liệu gửi tới webhook:

```json
{
  "inquiryType": "one-on-one | sme-consulting | public-workshop | corporate-workshop | ai-workflow | custom-project | other",
  "fullName": "", "email": "", "company": "", "jobTitle": "", "goal": "",
  "budget": "undecided | under-20m | 20-50m | 50-100m | over-100m",
  "contactMethod": "email | phone | zalo", "phone": "",
  "consent": true, "locale": "vi | en",
  "emailKind": "business | free | none",
  "source": "revbuild.vn", "submittedAt": "ISO 8601"
}
```

- Form ngắn (trang Cá nhân, Doanh nghiệp, Liên hệ) chỉ hỏi tên, số Zalo, việc đang vướng, thêm tên công ty với doanh nghiệp: `inquiryType` là `one-on-one` hoặc `sme-consulting`, `contactMethod` là `zalo`, `email` để trống.
- Công ty bắt buộc với yêu cầu doanh nghiệp. Số điện thoại bắt buộc khi khách chọn gọi điện hoặc Zalo.
- Web không lưu yêu cầu vào cơ sở dữ liệu. Nơi nhận là nơi duy nhất giữ dữ liệu cá nhân, nên hãy giới hạn người truy cập ở đó.
- Email miễn phí (Gmail...) vẫn được nhận nhưng đánh dấu `emailKind: "free"` để lọc lead.
- Cấu hình cả webhook lẫn email thì gửi cả hai. Chỉ cần một nơi nhận được là khách thấy thành công; nơi còn lại lỗi sẽ được ghi log.
- Chống spam: trường ẩn, thời gian điền tối thiểu 3 giây, kiểm tra nguồn gửi, tối đa 5 lần mỗi 10 phút cho mỗi IP.
- Giới hạn theo IP nằm trong bộ nhớ của từng server. Nếu bị spam nhiều, thêm Cloudflare Turnstile hoặc rate limit của nhà cung cấp hosting.
- Liên kết `/vi/contact?type=sme-consulting` chọn sẵn phần Doanh nghiệp, tiện cho chiến dịch quảng cáo.

## Đo lường

Khi có ID của GA4 hoặc Meta Pixel, khách thấy một ô hỏi đồng ý. Script chỉ tải sau khi khách bấm đồng ý. Không có ID thì không có ô hỏi và không tải gì.

| Sự kiện | Khi nào |
|---|---|
| `generate_lead` | Gửi form thành công, kèm `inquiry_type` và `audience`. Meta nhận là `Lead` |
| `consult_cta_click` | Bấm nút nhận tư vấn |
| `task_pick` | Chọn một việc ở trang chủ, kèm `task`. Cho biết khách đang vướng ở đâu nhiều nhất |
| `video_play` | Bấm phát video |
| `prompt_open`, `prompt_copy` | Mở một mẫu trong Claude, hoặc chép mẫu, kèm `prompt` |
| `article_read` | Đọc đến cuối bài |
| `language_switch`, `outbound_click` | Đổi ngôn ngữ, bấm liên kết ra ngoài |

Không sự kiện nào chứa dữ liệu cá nhân. Trong GA4, đánh dấu `generate_lead` là key event.

## Deploy

**Vercel (khuyến nghị):** đưa code lên GitHub, import vào Vercel, thêm biến môi trường, deploy. Sau đó thêm domain `revbuild.vn` và trỏ DNS theo hướng dẫn trên Vercel. Địa chỉ chính là `revbuild.vn`; `www.revbuild.vn` được chuyển về đó trong `next.config.ts`, nên trong Vercel đừng đặt `revbuild.vn` chuyển hướng sang `www` (sẽ bị lặp vòng). Bản preview không bao giờ được index; bản production chỉ được index khi có `ALLOW_INDEXING=true`.

**Server riêng:** `npm ci`, `npm run build`, rồi `npm start` sau một reverse proxy có HTTPS. Proxy cần chuyển tiếp `Host` và ghi đè `X-Forwarded-For` bằng IP thật của khách.

## Design system

**Ý tưởng:** RevBuild là Rev (doanh thu) và Build (xây). Hình chính là bốn khối ghép khít, mỗi khối mang một việc trong ngày làm. Logo là chữ R ghép từ các khối đó.

- **Nền sáng, một màu chữ:** nền trắng ấm, mọi chữ dùng một màu xanh đen. Tiêu đề nét 600, bo tròn.
- **Ba màu, có nghĩa cố định:** cam đào là cá nhân và việc người làm, xanh bạc hà là doanh nghiệp và việc AI làm, xanh rừng là nút và liên kết.
- **Nền trang luôn trơn.** Dải màu loang (`.wash`) chỉ dùng cho khung chứa form và nền chờ của video.
- **Khung nội dung** rộng tối đa 1280px (`wrap`), lề hai bên khoảng 80px trên màn hình 1440.
- Không đổ bóng, không tiêu đề hai màu.
- **Logo** là chữ R ghép từ ba khối, hai khối xanh đậm `#0f3b2b` và khối dưới xanh sáng `#2f9d6e` (nền tối: trắng và `#5fc497`): `src/components/logo.tsx`, `src/app/icon.svg`. File để dùng ngoài web nằm trong `brand/`. Chỗ nhỏ hơn 100px chiều ngang thì chỉ dùng biểu tượng.
- **Nền trắng là chính:** màu chỉ nằm ở viền trên của thẻ (`card`), một cụm từ trong tiêu đề (`accent` trong file nội dung), nút và quầng sáng đầu trang. Không tô màu cả mảng lớn.
- **Tên** trong logo một màu, chữ Plus Jakarta Sans đã chuyển thành nét vẽ. Trong câu văn viết RevBuild bình thường.
- **Hình vẽ** là nét mảnh dựng bằng code: `src/components/scene.tsx`. Mỗi hình có đúng một khối vuông màu, là việc đang được giải quyết: xanh lá, hoặc theo màu viền của thẻ chứa nó; không đổ bóng, không chữ, không thêm màu nhấn. `src/components/iso.tsx` là khối 3D cũ, chỉ còn ở các trang đang ẩn: vẽ lại trước khi mở.

Tất cả token nằm trong khối `@theme` của `src/app/globals.css`. Bảng màu mặc định của Tailwind đã bị gỡ, nên chỉ dùng được màu của thương hiệu.

| Token | Dùng cho |
|---|---|
| `paper`, `white`, `band` | Nền trắng ấm, nền trắng, nền xanh rất nhạt |
| `ink`, `muted` | Chữ chính (cũng là nền chân trang), chữ phụ |
| `line`, `control` | Đường kẻ, viền ô nhập |
| `apricot`, `green` | Cam đào và xanh bạc hà (cũng là màu của bước AI làm). Chữ trên hai màu này luôn là `ink`, không dùng chữ trắng. Bản nhạt: `apricot-tint`, `green-tint`, `green-soft` |
| `accent`, `accent-tint` | Xanh rừng: nút, liên kết; và bản nhạt |
| `ink-raised`, `ink-line`, `ink-muted` | Dùng trên nền tối |

Chữ: Nunito (giấy phép OFL, tự host), một file biến thiên từ 400 tới 700. Tiêu đề 600. Sơ đồ chia việc ở các trang con nằm trong `src/components/work-lanes.tsx`.

`cacheComponents` được tắt có chủ đích: site hoàn toàn tĩnh, và URL sai cần trả đúng mã 404.
