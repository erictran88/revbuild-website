import { emailKind, type ContactInput } from "./schema";

export type DeliveryResult = "sent" | "not_configured" | "failed";
type Env = Record<string, string | undefined>;

const TIMEOUT_MS = 8000;

async function post(url: string, body: unknown, headers: Record<string, string> = {}) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
}

/**
 * Sends an inquiry to every configured destination.
 * It counts as sent when at least one accepts it. Logs never include the inquiry itself.
 */
export async function deliver(input: ContactInput, env: Env = process.env): Promise<DeliveryResult> {
  const inquiry = { ...input, emailKind: emailKind(input.email), source: "revbuild.vn", submittedAt: new Date().toISOString() };
  const jobs: { name: string; run: () => Promise<void> }[] = [];

  if (env.CONTACT_WEBHOOK_URL) {
    const headers: Record<string, string> = env.CONTACT_WEBHOOK_SECRET
      ? { Authorization: `Bearer ${env.CONTACT_WEBHOOK_SECRET}` }
      : {};
    jobs.push({ name: "webhook", run: () => post(env.CONTACT_WEBHOOK_URL!, inquiry, headers) });
  }

  if (env.RESEND_API_KEY && env.CONTACT_TO_EMAIL && env.CONTACT_FROM_EMAIL) {
    const oneLine = (s: string) => s.replace(/\s+/g, " ");
    jobs.push({
      name: "email",
      run: () =>
        post(
          "https://api.resend.com/emails",
          {
            from: env.CONTACT_FROM_EMAIL,
            to: env.CONTACT_TO_EMAIL!.split(",").map((s) => s.trim()),
            ...(input.email && { reply_to: input.email }),
            subject: oneLine(`[RevBuild] ${input.inquiryType}: ${input.fullName}${input.company && `, ${input.company}`}`),
            text: Object.entries(inquiry).map(([key, value]) => `${key}: ${value}`).join("\n"),
          },
          { Authorization: `Bearer ${env.RESEND_API_KEY}` },
        ),
    });
  }

  if (jobs.length === 0) {
    if (env.NODE_ENV === "development" && env.CONTACT_DEV_LOG === "true") {
      console.info("[contact] CONTACT_DEV_LOG is on, inquiry not sent anywhere:", inquiry);
      return "sent";
    }
    return "not_configured";
  }

  const results = await Promise.allSettled(jobs.map((job) => job.run()));
  results.forEach((r, i) => {
    if (r.status === "rejected") console.error(`[contact] ${jobs[i].name} delivery failed:`, r.reason instanceof Error ? r.reason.message : "unknown error");
  });
  return results.some((r) => r.status === "fulfilled") ? "sent" : "failed";
}
