"use client";

import { useState } from "react";
import { home } from "@content/pages/home";
import type { WorkStep } from "@content/use-cases";

const t = home.vi.split;

/** One job cut into blocks: yours stand above the line, AI's hang below it. */
export function Split({ jobs }: { jobs: { title: string; steps: WorkStep[] }[] }) {
  const [job, setJob] = useState(0);
  return (
    <>
      <div role="group" aria-label={t.pick} className="mt-8 flex flex-wrap gap-2">
        {jobs.map((j, i) => (
          <button key={j.title} type="button" aria-pressed={job === i} onClick={() => setJob(i)} className="min-h-11 cursor-pointer rounded-sm border-2 border-white/45 px-4 py-2 font-semibold transition-colors hover:border-white aria-pressed:border-bright aria-pressed:bg-bright aria-pressed:text-ink">{j.title}</button>
        ))}
      </div>
      <ol key={job} className="split mt-10">
        {jobs[job].steps.map((s, i) => (
          <li key={s.title} data-who={s.who} style={{ "--i": i } as React.CSSProperties}>
            <p className="text-sm font-semibold">{t[s.who === "ai" ? "ai" : "you"]}</p>
            <p className="wide mt-1 text-lg leading-snug">{s.title}</p>
            <p className="mt-2 text-[0.9375rem] leading-snug">{s.text}</p>
          </li>
        ))}
      </ol>
    </>
  );
}
