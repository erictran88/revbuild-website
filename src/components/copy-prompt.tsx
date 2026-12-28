"use client";

import { useRef, useState, type ReactNode } from "react";
import { libraryUi } from "@content/library";
import { buttonClass } from "@/components/button";
import { trackEvent } from "@/lib/analytics";
import type { Locale } from "@/lib/i18n";

/**
 * A prompt to open in Claude, already typed into the chat box, or to copy. The parts to fill in, in [brackets], stand out.
 * With a `heading` the buttons come first, so they are seen without scrolling.
 */
export function CopyPrompt({ id, text, locale, heading }: { id: string; text: string; locale: Locale; heading?: ReactNode }) {
  const t = libraryUi[locale];
  const [message, setMessage] = useState("");
  const body = useRef<HTMLDivElement>(null);

  async function copy() {
    trackEvent("prompt_copy", { prompt: id });
    try {
      await navigator.clipboard.writeText(text);
      setMessage(t.copied);
    } catch {
      // The browser refused: select the text so one shortcut is enough.
      if (body.current) window.getSelection()?.selectAllChildren(body.current);
      setMessage(t.selected);
    }
  }

  const buttons = (
    <div className="flex flex-wrap gap-3">
      <a href={`https://claude.ai/new?q=${encodeURIComponent(text)}`} target="_blank" rel="noopener" onClick={() => trackEvent("prompt_open", { prompt: id })} className={buttonClass("primary", "max-sm:px-4")}>
        {t.open}<span className="sr-only"> ({t.newTab})</span>
      </a>
      <button type="button" onClick={copy} className={buttonClass("outline", "cursor-pointer max-sm:px-4")}>{t.copy}</button>
    </div>
  );

  return (
    <>
      {heading && <div className="mb-5">{heading}<div className="mt-3">{buttons}</div></div>}
      <div ref={body} className="space-y-2">
        {text.split("\n").map((line) => (
          <p key={line}>{line.split(/(\[[^\]]+\])/).map((part, i) => (i % 2 ? <span key={i} className="font-semibold text-accent">{part}</span> : part))}</p>
        ))}
      </div>
      {!heading && <div className="mt-5">{buttons}</div>}
      <p role="status" className="mt-3 text-sm text-muted empty:hidden">{message}</p>
    </>
  );
}
