"use client";

import { useRef, useState, type ReactNode } from "react";
import { libraryUi } from "@content/library";
import { buttonClass } from "@/components/button";
import { trackEvent } from "@/lib/analytics";
import type { Locale } from "@/lib/i18n";

/** A prompt with its copy button. The parts to fill in, in [brackets], stand out. With a `heading` the button sits beside it, so it is seen first. */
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

  const button = <button type="button" onClick={copy} className={buttonClass("primary", "shrink-0 cursor-pointer")}>{t.copy}</button>;

  return (
    <>
      {heading && <div className="mb-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-3">{heading}{button}</div>}
      <div ref={body} className="space-y-2">
        {text.split("\n").map((line) => (
          <p key={line}>{line.split(/(\[[^\]]+\])/).map((part, i) => (i % 2 ? <span key={i} className="font-semibold text-accent">{part}</span> : part))}</p>
        ))}
      </div>
      {!heading && <div className="mt-5">{button}</div>}
      <p role="status" className="mt-3 text-sm text-muted empty:hidden">{message}</p>
    </>
  );
}
