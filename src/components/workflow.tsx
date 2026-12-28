"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { workflowsUi as t, type WorkflowStep } from "@content/workflows";
import { trackEvent } from "@/lib/analytics";

type Props = {
  id: string;
  tone: string;
  name: string;
  title: string;
  job: string;
  steps: WorkflowStep[];
  prompt: { id: string; title: string };
  alt: string;
  /** The picture on the left, the words on the right. */
  flip?: boolean;
  children: ReactNode;
};

/**
 * One area of work: the words and a picture that follow the same four steps.
 * The parts of the picture carry data-at="0" to "3", see the .screen rules in globals.css.
 * It plays through once when it comes into view, in under four seconds. Without script or motion everything is shown.
 */
export function Workflow({ id, tone, name, title, job, steps, prompt, alt, flip, children }: Props) {
  const last = steps.length - 1;
  const [step, setStep] = useState(last);
  const screen = useRef<HTMLDivElement>(null);
  const timer = useRef<number>(undefined);
  /** Once the visitor picks a step, the picture stops playing by itself. */
  const picked = useRef(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      if (picked.current) return;
      let n = 0;
      setStep(0);
      timer.current = window.setInterval(() => {
        setStep(++n);
        if (n >= last) clearInterval(timer.current);
      }, 1200);
    }, { threshold: 0.35 });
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
    <article id={id} className={`workflow ${tone} ${flip ? "workflow-flip" : ""}`}>
      <header>
        <p className="inline-block rounded-[0.5rem] bg-(--tint) px-3 py-1 text-sm font-semibold text-(--tone-ink)">{name}</p>
        <h3 className="wide mt-4 text-[clamp(1.5rem,2.6vw,2.125rem)] leading-tight">{title}</h3>
        <p className="mt-4 text-lead text-muted">{job}</p>
      </header>
      <div ref={screen} role="img" aria-label={alt} data-step={step} className="screen">{children}</div>
      <div>
        <h4 className="font-semibold">{t.steps}</h4>
        <ol className="mt-3">
          {steps.map((s, n) => (
            <li key={s.title}>
              <button type="button" aria-pressed={step === n} onClick={() => pick(n)} className="workflow-step">
                <span className={`mt-0.5 w-16 shrink-0 self-start rounded-[0.5rem] py-0.5 text-center text-sm font-semibold ${s.who === "ai" ? "bg-accent-tint text-accent" : "bg-apricot-tint text-orange-ink"}`}>{t[s.who]}</span>
                <span><span className="block font-semibold">{s.title}</span><span className="block text-base leading-snug text-muted">{s.text}</span></span>
              </button>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-base text-muted">{t.try} <a href={`#${prompt.id}`} className="link-line text-ink">{prompt.title}</a></p>
      </div>
    </article>
  );
}
