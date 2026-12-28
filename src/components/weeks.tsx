"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { home } from "@content/pages/home";
import { weeks, type Prompt } from "@content/roadmap";
import { buttonClass } from "@/components/button";
import { trackEvent } from "@/lib/analytics";

const t = home.vi.weeks;

/** The six weeks as stacked blocks. Closed blocks grow wider week by week; a link to #tuan-3 opens week 3. */
export function Weeks({ pictures }: { pictures: ReactNode[] }) {
  const [open, setOpen] = useState(0);

  useEffect(() => {
    const read = () => {
      const i = weeks.findIndex((_, n) => location.hash === `#tuan-${n + 1}`);
      if (i < 0) return;
      setOpen(i);
      // Wait for the other week to close, or the page would stop at the wrong height.
      requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById(`tuan-${i + 1}`)?.scrollIntoView()));
    };
    // A second click on the same link changes no hash, so clicks are watched too.
    const again = (e: MouseEvent) => {
      const link = e.target instanceof Element && e.target.closest("a");
      if (link && link.getAttribute("href")?.startsWith("#tuan-") && link.getAttribute("href") === location.hash) read();
    };
    read();
    addEventListener("hashchange", read);
    document.addEventListener("click", again);
    return () => {
      removeEventListener("hashchange", read);
      document.removeEventListener("click", again);
    };
  }, []);

  return (
    <ol className="weeks">
      {weeks.map((w, i) => (
        <li key={w.tab} id={`tuan-${i + 1}`} className="week" data-phase={w.phase} data-open={open === i || undefined} style={{ "--i": i } as React.CSSProperties}>
          <h3>
            <button type="button" aria-expanded={open === i} aria-controls={`noi-dung-${i + 1}`} onClick={() => setOpen(open === i ? -1 : i)} className="week-bar">
              <span className="week-number"><span className="sr-only">{t.week} </span>{i + 1}</span>
              <span className="min-w-0 grow">{w.title}</span>
              <svg viewBox="0 0 24 24" aria-hidden="true" className="week-sign"><path d="M4 12h16" /><path d="M12 4v16" /></svg>
            </button>
          </h3>
          <div id={`noi-dung-${i + 1}`} hidden={open !== i} className="week-body">
            <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[1fr_minmax(0,26rem)]">
              <div>
                <div className="flex items-start gap-6">
                  <div className="min-w-0 grow">
                    <p className="max-w-[34rem] text-lead">{w.text}</p>
                    <p className="mt-6 text-sm">{t.result}</p>
                    <p className="wide mt-1 max-w-[24rem] text-item leading-tight">{w.result}</p>
                  </div>
                  <div className="hidden w-36 shrink-0 sm:block xl:w-44">{pictures[i]}</div>
                </div>
                <div className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2">
                  {w.sessions.map((s, n) => (
                    <section key={s.title} className="border-t border-ink/25 pt-4">
                      <h4 className="font-semibold">{t.session} {n + 1}: {s.title.charAt(0).toLowerCase() + s.title.slice(1)}</h4>
                      <ul className="mt-3 list-[square] space-y-2 pl-5">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
                    </section>
                  ))}
                </div>
              </div>
              <PromptSheet prompts={w.prompts} />
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Two prompts on one sheet, ready to copy. */
function PromptSheet({ prompts }: { prompts: Prompt[] }) {
  const [current, setCurrent] = useState(0);
  const [message, setMessage] = useState("");
  const text = useRef<HTMLDivElement>(null);
  const prompt = prompts[current];

  async function copy() {
    trackEvent("prompt_copy", { prompt: prompt.id });
    try {
      await navigator.clipboard.writeText(prompt.text);
      setMessage(t.copied);
    } catch {
      // The browser refused: select the text so one shortcut is enough.
      if (text.current) window.getSelection()?.selectAllChildren(text.current);
      setMessage(t.selected);
    }
  }

  return (
    <div className="flex flex-col self-start overflow-hidden rounded-lg border border-line bg-white">
      <div role="group" aria-label={t.prompts} className="grid grid-cols-2">
        {prompts.map((p, i) => (
          <button key={p.id} type="button" aria-pressed={current === i} onClick={() => { setCurrent(i); setMessage(""); }} className="sheet-tab">{p.title}</button>
        ))}
      </div>
      <div className="p-5 sm:p-6">
        <p className="text-sm text-muted">{prompt.use}</p>
        <div ref={text} className="mt-3 space-y-2">{prompt.text.split("\n").map((l) => <p key={l}>{l}</p>)}</div>
        <button type="button" onClick={copy} className={buttonClass("primary", "mt-5 w-full cursor-pointer")}>{t.copy}</button>
        <p role="status" className="mt-3 text-sm text-muted empty:hidden">{message}</p>
      </div>
    </div>
  );
}
