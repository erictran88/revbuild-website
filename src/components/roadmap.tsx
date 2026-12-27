"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { home } from "@content/pages/home";
import { phases, weeks } from "@content/roadmap";
import { buttonClass } from "@/components/button";
import { Icon, WeekIcon } from "@/components/icons";
import { useOpenPrompt } from "@/components/prompts";

const t = home.vi.plan;
export const phaseOf = (week: number) => Math.floor(week / 2);
export const weekId = (week: number) => `tuan-${week + 1}`;

/** The six weeks as tabs. A link to #tuan-3 anywhere on the site opens week 3. */
export function Roadmap({ workshop }: { workshop: ReactNode }) {
  const [current, setCurrent] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);
  const openPrompt = useOpenPrompt();

  useEffect(() => {
    const read = () => {
      const i = weeks.findIndex((_, n) => location.hash === `#${weekId(n)}`);
      if (i < 0) return;
      setCurrent(i);
      document.getElementById("chi-tiet-tuan")?.scrollIntoView();
    };
    read();
    // A second click on the same link changes no hash, so clicks are watched too.
    const again = (e: MouseEvent) => {
      const link = e.target instanceof Element && e.target.closest("a");
      if (link && link.hash && link.hash === location.hash) read();
    };
    addEventListener("hashchange", read);
    document.addEventListener("click", again);
    return () => {
      removeEventListener("hashchange", read);
      document.removeEventListener("click", again);
    };
  }, []);

  const tabAt = (i: number) => tabs.current?.children[0].children[i] as HTMLElement | undefined;

  // On phones the tabs scroll sideways: keep the open week in the middle.
  useEffect(() => {
    const row = tabs.current;
    const tab = row?.children[0].children[current];
    if (row && tab instanceof HTMLElement) row.scrollLeft = tab.offsetLeft - row.clientWidth / 2 + tab.clientWidth / 2;
  }, [current]);

  function select(i: number, focus = false) {
    setCurrent(i);
    if (focus) tabAt(i)?.focus({ preventScroll: true });
  }

  function onKeyDown(e: KeyboardEvent) {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!move) return;
    e.preventDefault();
    select((current + move + weeks.length) % weeks.length, true);
  }

  return (
    <div id="chi-tiet-tuan" className="mt-10">
      <div ref={tabs} className="scroller relative rounded-full border border-line bg-white shadow-card">
        <div role="tablist" aria-label={t.label} onKeyDown={onKeyDown} className="flex min-w-max p-1.5 lg:min-w-0">
          {weeks.map((w, i) => (
            <button
              key={w.tab}
              id={`tab-${i + 1}`}
              type="button"
              role="tab"
              aria-selected={current === i}
              aria-controls={`panel-${i + 1}`}
              tabIndex={current === i ? 0 : -1}
              onClick={() => select(i)}
              className="group flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2.5 rounded-full px-5 text-[0.9375rem] font-semibold whitespace-nowrap text-muted transition-colors hover:text-ink focus-visible:outline-offset-[-3px] aria-selected:bg-accent-tint aria-selected:text-ink"
            >
              <span className="grid size-6 place-items-center rounded-full bg-band text-[0.8125rem] text-ink group-aria-selected:bg-accent group-aria-selected:text-white">{i + 1}</span>
              {w.tab}
            </button>
          ))}
        </div>
      </div>

      {weeks.map((w, i) => (
        <div key={w.tab} id={`panel-${i + 1}`} role="tabpanel" aria-labelledby={`tab-${i + 1}`} hidden={current !== i} className="mt-4 rounded-lg border border-line bg-white p-5 shadow-float sm:p-8">
          <div className="grid gap-x-9 gap-y-8 lg:grid-cols-[1fr_1.66fr]">
            <div>
              <p className="flex items-center gap-2.5 text-sm text-soft">
                <span className="rounded-full bg-accent px-3 py-1 font-semibold text-white">{t.week} {i + 1}</span>
                {t.phase} {phaseOf(i) + 1}, {phases[phaseOf(i)].toLowerCase()}
              </p>
              <h3 className="wide mt-4 text-[1.625rem] leading-tight">{w.title}</h3>
              <p className="mt-3 text-lead text-muted">{w.text}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {w.tools.map((tool) => <li key={tool} className="rounded-full border border-line px-3.5 py-1.5 text-[0.9375rem] font-medium">{tool}</li>)}
              </ul>
              <div className="mt-6 border-t border-dashed border-line pt-5">
                <p className="label mb-3">{t.practice}</p>
                {workshop}
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {w.sessions.map((s, n) => (
                <section key={s.title} className="flex flex-col rounded-[1.25rem] border border-line bg-paper p-5">
                  <p className="text-sm font-semibold text-accent">{t.session} {n + 1}</p>
                  <h4 className="mt-1.5 text-lg leading-snug font-semibold tracking-tight">{s.title}</h4>
                  <ul className="bullets mt-4 space-y-2.5 text-[0.9375rem] leading-normal text-muted">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  {n === 1 && (
                    <div className="mt-auto pt-5">
                      <div className="border-t border-line pt-4">
                        <p className="label">{t.result}</p>
                        <p className="mt-1 font-semibold">{w.result}</p>
                      </div>
                    </div>
                  )}
                </section>
              ))}
            </div>
          </div>
          <div className="mt-8 grid items-end gap-6 border-t border-line pt-6 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="label">{t.prompts}</p>
              <ul className="mt-3 flex flex-wrap gap-x-10 gap-y-4">
                {w.prompts.map((p) => (
                  <li key={p.id}>
                    <button type="button" aria-haspopup="dialog" onClick={() => openPrompt(p)} className="group flex cursor-pointer items-center gap-3 rounded-sm text-left">
                      <span className="grid size-11 shrink-0 place-items-center rounded-sm border border-line bg-white shadow-card"><WeekIcon name={w.icon} className="size-7" /></span>
                      <span><span className="block font-semibold group-hover:text-accent">{p.title}</span><span className="block text-sm text-accent">{t.open}</span></span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            {i < weeks.length - 1 ? (
              <button type="button" onClick={() => { select(i + 1, true); document.getElementById("chi-tiet-tuan")?.scrollIntoView(); }} className={buttonClass("outline", "cursor-pointer gap-2 justify-self-end")}>
                {t.next}: {t.week.toLowerCase()} {i + 2}, {weeks[i + 1].tab.toLowerCase()} <Icon name="arrow" />
              </button>
            ) : (
              <a href="#giu-cho" data-event="workshop_cta_click" className={buttonClass("primary", "gap-2 justify-self-end")}>{t.nextSession} <Icon name="arrow" /></a>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
