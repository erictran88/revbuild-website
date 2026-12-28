"use client";

import { useRef, useState } from "react";
import { libraryUi } from "@content/library";
import { buttonClass } from "@/components/button";
import { trackEvent } from "@/lib/analytics";
import type { Locale } from "@/lib/i18n";

/** A prompt with its copy button. The parts to fill in, in [brackets], stand out. */
export function CopyPrompt({ id, text, locale }: { id: string; text: string; locale: Locale }) {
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

  return (
    <>
      <div ref={body} className="space-y-2">
        {text.split("\n").map((line) => (
          <p key={line}>{line.split(/(\[[^\]]+\])/).map((part, i) => (i % 2 ? <span key={i} className="font-semibold text-accent">{part}</span> : part))}</p>
        ))}
      </div>
      <button type="button" onClick={copy} className={buttonClass("primary", "mt-5 cursor-pointer")}>{t.copy}</button>
      <p role="status" className="mt-3 text-sm text-muted empty:hidden">{message}</p>
    </>
  );
}
