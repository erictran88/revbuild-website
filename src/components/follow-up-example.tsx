"use client";

import { useState, type KeyboardEvent } from "react";
import { home, type Marked } from "@content/pages/home";
import type { Locale } from "@/lib/i18n";

const steps = ["notes", "draft", "final"] as const;
type Step = (typeof steps)[number];

const marked = (parts: Marked[]) =>
  parts.map((p, i) => (typeof p === "string" ? p : <span key={i}><del>{p.cut}</del><ins> {p.add}</ins></span>));

/** One follow-up email in three steps: the notes, the AI draft in blue, and the person's corrections in red pen. */
export function FollowUpExample({ locale }: { locale: Locale }) {
  const t = home[locale].example;
  const [step, setStep] = useState<Step>("final");

  function onKeyDown(e: KeyboardEvent) {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!move) return;
    e.preventDefault();
    const next = steps[(steps.indexOf(step) + move + steps.length) % steps.length];
    setStep(next);
    document.getElementById(`tab-${next}`)?.focus();
  }

  return (
    <div className="sheet relative -mb-14">
      <div role="tablist" aria-label={t.label} onKeyDown={onKeyDown} className="grid grid-cols-3 border-b border-line">
        {steps.map((s) => (
          <button
            key={s}
            id={`tab-${s}`}
            type="button"
            role="tab"
            aria-selected={step === s}
            aria-controls="example"
            tabIndex={step === s ? 0 : -1}
            onClick={() => setStep(s)}
            className={`min-h-15 cursor-pointer border-b-4 border-transparent px-2 py-2 text-[0.9375rem] leading-tight font-medium text-muted hover:text-ink aria-selected:font-bold sm:text-base ${s === "draft" ? "aria-selected:border-accent aria-selected:text-accent" : "aria-selected:border-pen aria-selected:text-ink"}`}
          >
            {t.tabs[s]}
          </button>
        ))}
      </div>
      {/* All three steps share one cell, so the sheet keeps its height when switching. */}
      <div id="example" role="tabpanel" aria-labelledby={`tab-${step}`} className="grid *:[grid-area:1/1] *:p-5 *:sm:p-8">
        <div className={`font-hand text-[1.3rem] leading-normal sm:text-[1.4rem] ${step === "notes" ? "" : "invisible"}`}>
          <p>{t.notesTitle}</p>
          <ul className="mt-2 list-disc space-y-1 pl-6">{t.notes.map((n) => <li key={n}>{n}</li>)}</ul>
        </div>
        {(["draft", "final"] as const).map((s) => (
          <div key={s} className={step === s ? "" : "invisible"}>
            <p className="border-b border-line pb-3 text-[0.9375rem] text-muted">{t.to}</p>
            <div data-draft={s === "draft" ? "" : undefined} className="marked mt-3.5 space-y-3 text-accent">
              <p>{t.hello}</p>
              <p>{marked(t.opening)}</p>
              <ul className="list-disc pl-5">{t.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <p>{marked(t.closing)}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="flex flex-wrap gap-x-5 gap-y-1 border-t border-line px-5 py-3 text-[0.9375rem] text-muted sm:px-8">
        <span><b className="text-accent">{t.key.ai[0]}</b> {t.key.ai[1]}</span>
        <span><b className="text-pen">{t.key.person[0]}</b> {t.key.person[1]}</span>
        <span className="sm:ml-auto">{t.key.sample}</span>
      </p>
    </div>
  );
}
