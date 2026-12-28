import { afterEach, describe, expect, it, vi } from "vitest";
import { deliver } from "@/lib/contact/delivery";
import { inquiryEmail, zaloLink } from "@/lib/contact/email";
import { contactSchema, emailKind, toFieldErrors, type ContactInput } from "@/lib/contact/schema";
import { createRateLimiter, HONEYPOT, looksLikeSpam } from "@/lib/contact/spam";

const valid: ContactInput = {
  fullName: "Nguyễn Văn A",
  company: "Công ty Mẫu",
  email: "a@example.com",
  phone: "+84 900 000 000",
  inquiryType: "ai-workflow",
  jobTitle: "",
  budget: "undecided",
  contactMethod: "phone",
  consent: true,
  goal: "Muốn tự động hóa bước tạo đơn hàng.",
  locale: "vi",
};

const errorsFor = (patch: object) => {
  const r = contactSchema.safeParse({ ...valid, ...patch });
  return r.success ? {} : toFieldErrors(r.error);
};

describe("contact schema", () => {
  it("accepts a valid inquiry, with optional fields left out", () => {
    expect(errorsFor({})).toEqual({});
    expect(errorsFor({ phone: undefined, contactMethod: undefined, budget: undefined, jobTitle: undefined })).toEqual({});
  });
  it("asks for a company on business inquiries only", () => {
    expect(errorsFor({ company: " " })).toEqual({ company: "required" });
    expect(errorsFor({ company: "", inquiryType: "public-workshop" })).toEqual({});
  });
  it("asks for a number when the visitor prefers a call or Zalo", () => {
    expect(errorsFor({ phone: "" })).toEqual({ phone: "required" });
    expect(errorsFor({ phone: "", contactMethod: "zalo" })).toEqual({ phone: "required" });
    expect(errorsFor({ phone: "", contactMethod: "email" })).toEqual({});
  });
  it("lets the short form leave only a Zalo number and a few words", () => {
    const seat = { inquiryType: "public-workshop", contactMethod: "zalo", company: "", email: "", goal: "Báo giá" };
    expect(errorsFor(seat)).toEqual({});
    expect(errorsFor({ ...seat, inquiryType: "sme-consulting" })).toEqual({ company: "required" });
    expect(errorsFor({ ...seat, contactMethod: "email" })).toEqual({ email: "required" });
    expect(errorsFor({ ...seat, email: "abc" })).toEqual({ email: "email" });
    expect(errorsFor({ email: "" })).toEqual({ email: "required" });
  });
  it("returns one translatable code per invalid field", () => {
    expect(errorsFor({ fullName: "  ", company: undefined, email: "abc", phone: "12", consent: false, goal: "ngắn" })).toEqual({
      fullName: "required", company: "required", email: "email", phone: "phone", consent: "consent", goal: "tooShort",
    });
    expect(errorsFor({ inquiryType: "" })).toEqual({ inquiryType: "choose" });
    expect(errorsFor({ goal: "" }).goal).toBe("required");
    expect(errorsFor({ goal: "x".repeat(5001) }).goal).toBe("tooLong");
  });
  it("flags free email addresses without rejecting them", () => {
    expect(emailKind("ceo@Gmail.com")).toBe("free");
    expect(emailKind("ceo@congty.vn")).toBe("business");
    expect(emailKind("")).toBe("none");
  });
});

describe("spam checks", () => {
  it("catches the honeypot and instant submissions", () => {
    expect(looksLikeSpam({ elapsedMs: 9000, [HONEYPOT]: "" })).toBe(false);
    expect(looksLikeSpam({ elapsedMs: 9000, [HONEYPOT]: "x" })).toBe(true);
    expect(looksLikeSpam({ elapsedMs: 200 })).toBe(true);
    expect(looksLikeSpam({})).toBe(true);
  });
  it("limits per key and recovers after the window", () => {
    const allow = createRateLimiter(2, 1000);
    expect([allow("a", 0), allow("a", 1), allow("a", 2), allow("b", 2)]).toEqual([true, true, false, true]);
    expect(allow("a", 1500)).toBe(true);
  });
});

describe("delivery", () => {
  afterEach(() => vi.restoreAllMocks());
  const mockFetch = (fn: (url: string) => Response) =>
    vi.spyOn(globalThis, "fetch").mockImplementation(async (url) => fn(String(url)));

  it("reports when nothing is configured, even if dev logging is on in production", async () => {
    expect(await deliver(valid, {})).toBe("not_configured");
    expect(await deliver(valid, { NODE_ENV: "production", CONTACT_DEV_LOG: "true" })).toBe("not_configured");
  });
  it("posts the inquiry to the webhook with the secret", async () => {
    const f = mockFetch(() => new Response("ok"));
    expect(await deliver(valid, { CONTACT_WEBHOOK_URL: "https://hook.test", CONTACT_WEBHOOK_SECRET: "s" })).toBe("sent");
    const init = f.mock.calls[0][1]!;
    expect(JSON.parse(init.body as string)).toMatchObject({ ...valid, emailKind: "business" });
    expect(init.headers).toMatchObject({ Authorization: "Bearer s" });
  });
  it("keeps email subjects on one line and replies to the sender", async () => {
    const f = mockFetch(() => new Response("ok"));
    await deliver({ ...valid, company: "A\r\nBcc: x@y.z" }, { RESEND_API_KEY: "k", CONTACT_TO_EMAIL: "to@test.vn", CONTACT_FROM_EMAIL: "from@test.vn" });
    const mail = JSON.parse(f.mock.calls[0][1]!.body as string);
    expect(mail.subject).not.toMatch(/[\r\n]/);
    expect(mail.reply_to).toBe(valid.email);
    await deliver({ ...valid, email: "" }, { RESEND_API_KEY: "k", CONTACT_TO_EMAIL: "to@test.vn", CONTACT_FROM_EMAIL: "from@test.vn" });
    expect(JSON.parse(f.mock.calls[1][1]!.body as string)).not.toHaveProperty("reply_to");
  });
  it("writes an email a person can read, with a Zalo link and no empty rows", () => {
    const { subject, text } = inquiryEmail({ ...valid, inquiryType: "public-workshop", contactMethod: "zalo", company: "", email: "", phone: "0900 000 000" }, new Date("2027-01-05T02:30:00Z"));
    expect(subject).toBe("Giữ chỗ workshop: Nguyễn Văn A");
    expect(text).toContain("https://zalo.me/84900000000");
    expect(text).toContain(valid.goal);
    expect(text).toContain("09:30");
    expect(text).not.toMatch(/Email|Công ty|Ngân sách|undecided/);
    expect(zaloLink("+84 900 000 000")).toBe("https://zalo.me/84900000000");
  });
  it("succeeds if one destination works and fails if none do", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const env = { CONTACT_WEBHOOK_URL: "https://hook.test", RESEND_API_KEY: "k", CONTACT_TO_EMAIL: "a@b.vn", CONTACT_FROM_EMAIL: "a@b.vn" };
    mockFetch((url) => new Response("", { status: url.includes("hook") ? 500 : 200 }));
    expect(await deliver(valid, env)).toBe("sent");
    mockFetch(() => new Response("", { status: 500 }));
    expect(await deliver(valid, env)).toBe("failed");
  });
});
