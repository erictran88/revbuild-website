import { contactForm } from "@content/contact-form";
import type { ContactInput } from "./schema";

const t = contactForm.vi;

/** zalo.me wants the country code without a plus sign. Numbers starting with 0 are Vietnamese. */
export const zaloLink = (phone: string) => `https://zalo.me/${phone.replace(/\D/g, "").replace(/^0/, "84")}`;

/** The message RevBuild receives. It leaves out everything the visitor did not fill in. */
export function inquiryEmail(input: ContactInput, submittedAt: Date) {
  const workshop = input.inquiryType === "public-workshop";
  const goal = input.inquiryType === "sme-consulting" ? "Chỗ đang vướng" : workshop || input.inquiryType === "one-on-one" ? "Việc muốn làm cùng Claude" : "Điều muốn đạt được";
  const subject = `${workshop ? "Giữ chỗ workshop" : t.inquiryTypes[input.inquiryType]}: ${input.fullName}${input.company && `, ${input.company}`}`;
  const rows: [string, string][] = [
    ["Tên", input.fullName],
    ["Số điện thoại", input.phone],
    ["Mở Zalo", input.phone && zaloLink(input.phone)],
    ["Email", input.email],
    [t.labels.company, input.company],
    [t.labels.jobTitle, input.jobTitle],
    ["Muốn liên hệ qua", t.methods[input.contactMethod]],
    [t.labels.budget, input.budget === "undecided" ? "" : t.budgets[input.budget]],
  ];
  const time = submittedAt.toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", dateStyle: "short", timeStyle: "short" });
  const text = [
    rows.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`).join("\n"),
    `${goal}:\n${input.goal}`,
    `Gửi từ revbuild.vn lúc ${time}. Khách đã đồng ý để RevBuild liên hệ lại.`,
  ].join("\n\n");
  return { subject: subject.replace(/\s+/g, " "), text };
}
