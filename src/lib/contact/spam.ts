/** Hidden field. People never see it, simple bots fill in everything. */
export const HONEYPOT = "rb_ref_code";
/** Time from opening the form to submitting. Faster than this is not a person typing. */
export const MIN_FILL_MS = 3000;

export function looksLikeSpam(body: Record<string, unknown>): boolean {
  if (typeof body[HONEYPOT] === "string" && body[HONEYPOT] !== "") return true;
  return typeof body.elapsedMs !== "number" || body.elapsedMs < MIN_FILL_MS;
}

/** In-memory limiter: enough for v1. Each server instance counts separately. */
export function createRateLimiter(limit: number, windowMs: number) {
  const hits = new Map<string, number[]>();
  return function allow(key: string, now = Date.now()): boolean {
    if (hits.size > 5000) {
      for (const [k, times] of hits) if (now - times[times.length - 1] > windowMs) hits.delete(k);
    }
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    if (recent.length >= limit) return false;
    recent.push(now);
    hits.set(key, recent);
    return true;
  };
}
