"use client";

import { useRef, useState } from "react";
import { home } from "@content/pages/home";
import { buttonClass } from "@/components/button";
import { trackEvent } from "@/lib/analytics";
import type { Locale } from "@/lib/i18n";

/** A prompt visitors can take away. If the browser refuses to copy, the text is selected for them. */
export function CopyPrompt({ locale }: { locale: Locale }) {
  const t = home[locale].takeaway;
  const textRef = useRef<HTMLDivElement>(null);
  const [message, setMessage] = useState(t.hint);

  async function copy() {
    trackEvent("prompt_copy", { locale });
    try {
      await navigator.clipboard.writeText(t.prompt.join("\n"));
      setMessage(t.copied);
    } catch {
      if (textRef.current) window.getSelection()?.selectAllChildren(textRef.current);
      setMessage(t.selected);
    }
  }

  return (
    <div className="sheet p-5 sm:p-8">
      <h3 className="wide text-item">{t.promptTitle}</h3>
      <div ref={textRef} className="mt-4 text-base text-accent">{t.prompt.map((line) => <p key={line}>{line}</p>)}</div>
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="button" onClick={copy} className={buttonClass("primary", "cursor-pointer")}>{t.copy}</button>
        <p role="status" className="text-base text-muted">{message}</p>
      </div>
    </div>
  );
}
