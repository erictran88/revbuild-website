type EventParams = Record<string, string | number | boolean>;
type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
};

/** Meta's standard names, so ad campaigns can optimize for them. Everything else is sent as custom. */
const metaStandard: Record<string, string> = { generate_lead: "Lead" };

/**
 * Sends an event to whichever tools the visitor agreed to. Does nothing when none is loaded.
 * Never pass personal data (name, email, phone) in params.
 */
export function trackEvent(name: string, params: EventParams = {}) {
  const w = window as AnalyticsWindow;
  if (w.gtag) w.gtag("event", name, params);
  else w.dataLayer?.push({ event: name, ...params });
  if (w.fbq) {
    if (metaStandard[name]) w.fbq("track", metaStandard[name], params);
    else w.fbq("trackCustom", name, params);
  }
}
