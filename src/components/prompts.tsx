"use client";

import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { home } from "@content/pages/home";
import { weeks, type Prompt } from "@content/roadmap";
import { buttonClass } from "@/components/button";
import { Icon, WeekIcon } from "@/components/icons";
import { trackEvent } from "@/lib/analytics";

const t = home.vi.prompts;
const all = weeks.flatMap((week, i) => week.prompts.map((prompt) => ({ prompt, week, number: i + 1 })));

const OpenPrompt = createContext<(prompt: Prompt) => void>(() => {});
export const useOpenPrompt = () => useContext(OpenPrompt);

/** Holds the one dialog that shows a prompt. Anything inside can open it. */
export function PromptProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const [prompt, setPrompt] = useState<Prompt | null>(null);
  const [message, setMessage] = useState("");

  function open(next: Prompt) {
    setPrompt(next);
    setMessage("");
    dialog.current?.showModal();
    trackEvent("prompt_open", { prompt: next.id });
  }

  async function copy() {
    if (!prompt) return;
    trackEvent("prompt_copy", { prompt: prompt.id });
    try {
      await navigator.clipboard.writeText(prompt.text);
      setMessage(t.copied);
    } catch {
      // The browser refused: select the text so one shortcut is enough.
      if (body.current) window.getSelection()?.selectAllChildren(body.current);
      setMessage(t.selected);
    }
  }

  return (
    <OpenPrompt value={open}>
      {children}
      <dialog
        ref={dialog}
        aria-labelledby="prompt-title"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto w-[min(40rem,calc(100vw-2rem))] rounded-lg bg-white p-0 text-ink shadow-float"
      >
        {prompt && (
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="prompt-title" className="wide text-item">{prompt.title}</h2>
                <p className="mt-1 text-muted">{prompt.use}</p>
              </div>
              <button type="button" onClick={() => dialog.current?.close()} aria-label={t.close} className="-mt-1 -mr-1 grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-line hover:border-ink">
                <Icon name="close" />
              </button>
            </div>
            <div ref={body} className="mt-5 space-y-2 rounded-sm bg-accent-tint p-5">{prompt.text.split("\n").map((l) => <p key={l}>{l}</p>)}</div>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <button type="button" onClick={copy} className={buttonClass("primary", "cursor-pointer")}>{t.copy}</button>
              <p role="status" className="text-muted">{message}</p>
            </div>
          </div>
        )}
      </dialog>
    </OpenPrompt>
  );
}

/** All prompts, filtered by the week they belong to. */
export function PromptLibrary() {
  const open = useOpenPrompt();
  const [topic, setTopic] = useState(0);
  const pill = (n: number, label: string, count: number) => (
    <button
      key={n}
      type="button"
      aria-pressed={topic === n}
      onClick={() => setTopic(n)}
      className="flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full border border-line bg-white px-4 text-[0.9375rem] font-semibold whitespace-nowrap text-muted shadow-card transition-colors hover:text-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
    >
      {label}
      <span className="rounded-full bg-band px-2 py-0.5 text-[0.8125rem] text-ink">{count}</span>
    </button>
  );
  return (
    <>
      <div className="scroller -mx-5 mt-9 px-5 py-3 sm:-mx-8 sm:px-8">
        <div className="mx-auto flex w-max gap-2">
          {pill(0, t.all, all.length)}
          {weeks.map((w, i) => pill(i + 1, w.tab, w.prompts.length))}
        </div>
      </div>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {all.filter((x) => !topic || x.number === topic).map(({ prompt, week, number }) => (
          <li key={prompt.id}>
            <button type="button" aria-haspopup="dialog" onClick={() => open(prompt)} className="flex h-full w-full cursor-pointer items-start gap-4 rounded-lg border border-line bg-white p-4 text-left shadow-card transition hover:-translate-y-0.5 hover:border-accent hover:shadow-float">
              <span className="grid size-15 shrink-0 place-items-center rounded-sm bg-accent-tint"><WeekIcon name={week.icon} className="size-9" /></span>
              <span>
                <span className="block font-semibold">{prompt.title}</span>
                <span className="block text-sm font-medium text-accent">{home.vi.plan.week} {number}, {week.tab}</span>
                <span className="mt-1 block text-[0.9375rem] leading-snug text-muted">{prompt.use}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
