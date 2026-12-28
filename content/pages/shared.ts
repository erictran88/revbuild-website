import type { Localized } from "@/lib/i18n";

/** Labels of the person/AI workflow diagram. */
export const lanes: Localized<{ human: string; ai: string }> = {
  vi: { human: "Con người", ai: "AI" },
  en: { human: "Human", ai: "AI" },
};

/** Closing section. Pages choose the variant that fits their visitor. */
export const finalCta: Localized<Record<"both" | "workshop" | "project" | "personal" | "business", { title: string; text: string }>> = {
  vi: {
    both: { title: "Có ý tưởng? Cùng xây với\u00a0AI.", text: "Tự học từ hướng dẫn, hoặc kể cho RevBuild nghe bài toán của bạn." },
    workshop: { title: "Học nhanh hơn khi làm trên việc\u00a0của\u00a0bạn.", text: "Để lại thông tin, RevBuild sẽ báo khi có lịch workshop." },
    project: { title: "Có một việc muốn giao cho\u00a0AI?", text: "Doanh nghiệp được tư vấn miễn phí 30 phút để xem việc đó có phù hợp không." },
    personal: { title: "Muốn có người làm\u00a0cùng?", text: "Một buổi 1:1 với Eric, làm trên chính việc của bạn. Không cần biết công nghệ." },
    business: { title: "Đội bán hàng của bạn đang vướng ở\u00a0đâu?", text: "Buổi trao đổi đầu dài 30 phút, miễn phí. Quy trình trước, CRM và AI theo sau." },
  },
  en: {
    both: { title: "Have an idea? Let's build something with AI.", text: "Learn from the guides, or tell RevBuild about the problem you want to solve." },
    workshop: { title: "Learn faster by working on your own task.", text: "Leave your details and RevBuild will tell you when dates open." },
    project: { title: "Have a task in mind for AI?", text: "Businesses get a free 30-minute consultation to see whether it's a good fit." },
    personal: { title: "Want someone to work through it with you?", text: "A one-on-one session with Eric, on your own task. No technical background needed." },
    business: { title: "Where does your sales team get stuck?", text: "The first 30-minute call is free. Process first, then CRM and AI." },
  },
};
