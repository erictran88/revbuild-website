import { deliver } from "@/lib/contact/delivery";
import { contactSchema, toFieldErrors, type FieldErrors, type SubmitError } from "@/lib/contact/schema";
import { createRateLimiter, looksLikeSpam } from "@/lib/contact/spam";

const allow = createRateLimiter(5, 10 * 60 * 1000);
const MAX_BYTES = 40_000;

const fail = (status: number, error: SubmitError, fields?: FieldErrors) =>
  Response.json({ ok: false, error, fields }, { status });

function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  return URL.canParse(origin) && new URL(origin).host === host;
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return fail(403, "spam");

  const raw = await request.text();
  if (raw.length > MAX_BYTES) return fail(413, "invalid");

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
    if (typeof body !== "object" || body === null) throw new Error();
  } catch {
    return fail(400, "invalid");
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return fail(422, "invalid", toFieldErrors(parsed.error));
  // Tell the sender instead of silently dropping it: a false positive here is a lost lead.
  if (looksLikeSpam(body)) return fail(422, "spam");

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (!allow(ip)) return fail(429, "rate_limited");

  const result = await deliver(parsed.data);
  if (result === "not_configured") {
    console.error("[contact] No destination configured. Set CONTACT_WEBHOOK_URL or the RESEND variables.");
    return fail(503, "not_configured");
  }
  if (result === "failed") return fail(502, "delivery_failed");
  return Response.json({ ok: true });
}
