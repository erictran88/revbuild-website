"use client";

import { useEffect, useSyncExternalStore } from "react";
import Script from "next/script";
import { ui } from "@content/ui";
import { buttonClass } from "@/components/button";
import { trackEvent } from "@/lib/analytics";
import { gaId, metaPixelId } from "@/lib/env";
import type { Locale } from "@/lib/i18n";

const KEY = "rb-tracking";
const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => void listeners.delete(fn);
};
const read = () => {
  try {
    return localStorage.getItem(KEY) ?? "unset";
  } catch {
    return "denied"; // storage blocked: treat as no
  }
};
const choose = (value: "granted" | "denied") => {
  localStorage.setItem(KEY, value);
  listeners.forEach((fn) => fn());
};

/**
 * Loads GA4 and Meta Pixel only when an ID is configured AND the visitor accepts.
 * Without IDs there is no banner and no script. Also turns clicks on [data-event] into events.
 */
export function Analytics({ locale }: { locale: Locale }) {
  const consent = useSyncExternalStore(subscribe, read, () => "pending");

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.("a");
      if (!link) return;
      if (link.dataset.event) trackEvent(link.dataset.event, { page: location.pathname, locale });
      else if (link.hreflang) trackEvent("language_switch", { to: link.hreflang });
      else if (link.host && link.host !== location.host) trackEvent("outbound_click", { host: link.host });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [locale]);

  if (!gaId && !metaPixelId) return null;
  if (consent === "unset") {
    const t = ui[locale].tracking;
    return (
      <section aria-label={t.title} className="fixed inset-x-4 bottom-4 z-50 max-w-lg rounded-sm border border-control bg-white p-5 sm:left-auto">
        <p>{t.text}</p>
        <div className="mt-4 flex gap-3">
          <button type="button" onClick={() => choose("granted")} className={buttonClass("primary", "flex-1")}>{t.accept}</button>
          <button type="button" onClick={() => choose("denied")} className={buttonClass("outline", "flex-1")}>{t.decline}</button>
        </div>
      </section>
    );
  }
  if (consent !== "granted") return null;
  return (
    <>
      {gaId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};gtag('js',new Date());gtag('config','${gaId}');`}
          </Script>
        </>
      )}
      {metaPixelId && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${metaPixelId}');fbq('track','PageView');`}
        </Script>
      )}
    </>
  );
}
