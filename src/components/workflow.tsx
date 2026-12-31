"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { workflowsUi as t, type WorkflowStep } from "@content/workflows";
import { trackEvent } from "@/lib/analytics";

type Props = {
  id: string;
  title: string;
  job: string;
  steps: WorkflowStep[];
  prompt: { id: string; title: string };
  alt: string;
  children: ReactNode;
};

/**
 * One area of work: four steps that open one at a time, and a picture that follows them.
 * The parts of the picture carry data-at="0" to "3", see the .screen rules in globals.css.
 * It plays through once when it comes into view, in under four seconds. With reduced motion, or without script, everything is shown.
 */
export function Workflow({ id, title, job, steps, prompt, alt, children }: Props) {
  const last = steps.length - 1;
  const [step, setStep] = useState(0);
  const screen = useRef<HTMLDivElement>(null);
  const timer = useRef<number>(undefined);
  /** Once the visitor picks a step, the picture stops playing by itself. */
  const picked = useRef(false);

  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => {
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!still && !entry.isIntersecting) return;
      seen.disconnect();
      if (picked.current) return;
      if (still) return setStep(last);
      let n = 0;
      timer.current = window.setInterval(() => {
        setStep(++n);
        if (n >= last) clearInterval(timer.current);
      }, 1200);
    }, { threshold: 0.2 });
    seen.observe(screen.current!);
    return () => { seen.disconnect(); clearInterval(timer.current); };
  }, [last]);

  function pick(n: number) {
    picked.current = true;
    clearInterval(timer.current);
    setStep(n);
    // On a phone the picture sits above the steps: bring it back when it has scrolled away.
    if (screen.current!.getBoundingClientRect().top < 0) screen.current!.scrollIntoView();
    trackEvent("workflow_step", { workflow: id, step: n + 1 });
  }

  return (
    <article className="workflow">
      <header>
        <h3 className="wide text-[clamp(1.5rem,2.2vw,1.875rem)] leading-tight">{title}</h3>
        <p className="mt-3 text-muted">{job}</p>
      </header>
      <div className="stage"><div ref={screen} role="img" aria-label={alt} data-step={step} className="screen">{children}</div></div>
      <div>
        <h4 className="font-semibold">{t.steps}</h4>
        <ol className="mt-3 grid gap-2.5">
          {steps.map((s, n) => (
            <li key={s.title} className="workflow-step">
              <button type="button" aria-expanded={step === n} aria-controls={`${id}-${n}`} onClick={() => pick(n)}>
                <span className={`w-16 shrink-0 rounded-full py-0.5 text-center text-sm font-semibold ${s.who === "ai" ? "bg-accent-tint text-accent" : "bg-apricot-tint text-orange-ink"}`}>{t[s.who]}</span>
                <span className="grow font-semibold">{s.title}</span>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
              </button>
              <p id={`${id}-${n}`} hidden={step !== n} className="pr-4 pb-3.5 pl-[5.75rem] text-base leading-snug text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-base text-muted">{t.try} <a href={`#${prompt.id}`} className="link-line text-ink">{prompt.title}</a></p>
      </div>
    </article>
  );
}
