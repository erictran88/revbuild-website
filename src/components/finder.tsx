"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { libraryUi } from "@content/library";
import { home } from "@content/pages/home";
import { roles, tasks } from "@content/tasks";
import { buttonClass } from "@/components/button";
import { CopyPrompt } from "@/components/copy-prompt";
import { Video } from "@/components/video";
import { trackEvent } from "@/lib/analytics";
import { localePath, type Locale } from "@/lib/i18n";

const t = home.vi.finder;

/** A real select under a word of the sentence: it looks like text and works with keyboard, touch and screen readers. */
function Choice({ label, value, options, onChange }: { label: string; value: string; options: { id: string; label: string }[]; onChange: (id: string) => void }) {
  return (
    <span className="choice">
      <span aria-hidden="true">{options.find((o) => o.id === value)?.label}</span>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 9 7 7 7-7" /></svg>
      <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
      </select>
    </span>
  );
}

/** "Tôi là …, tuần nào cũng đau đầu vì …" and the answer. Every task has its own link: /vi#bao-cao */
export function Finder({ locale, articles }: { locale: Locale; articles: Record<string, { title: string; href: string }> }) {
  const [id, setId] = useState(tasks[0].id);
  const panel = useRef<HTMLDivElement>(null);
  const task = tasks.find((x) => x.id === id)!;
  const article = task.article && articles[task.article];
  const next = t.next[task.role.audience];

  useEffect(() => {
    const read = () => {
      const wanted = tasks.find((x) => `#${x.id}` === location.hash);
      if (!wanted) return;
      setId(wanted.id);
      panel.current?.scrollIntoView();
    };
    read();
    addEventListener("hashchange", read);
    return () => removeEventListener("hashchange", read);
  }, []);

  function choose(next: string) {
    setId(next);
    history.replaceState(null, "", `#${next}`);
    trackEvent("task_pick", { task: next });
  }

  return (
    <div ref={panel} className="finder">
      <p className="finder-sentence">
        {t.sentence[0]}{" "}
        <span className="whitespace-nowrap">
          <Choice label={t.roleLabel} value={task.role.id} options={roles} onChange={(r) => choose(roles.find((x) => x.id === r)!.tasks[0].id)} />,
        </span>{" "}
        {t.sentence[1]}{" "}
        <Choice label={t.taskLabel} value={id} options={task.role.tasks} onChange={choose} />
      </p>
      <div key={id} className="finder-answer">
        <section>
          <CopyPrompt
            id={id}
            text={task.prompt}
            locale={locale}
            heading={
              <div>
                <h2 className="font-semibold">{t.prompt}</h2>
                <p className="text-sm text-muted">{t.fillIn}</p>
              </div>
            }
          />
          <p className="mt-4 text-sm text-muted">{t.noAccount} <a href="https://claude.ai" target="_blank" rel="noopener" className="link-line text-ink">{t.signUp}</a></p>
        </section>
        <section>
          <h2 className="mb-3 font-semibold">{t.split}</h2>
          <ol className="grid gap-2.5">
            {task.steps.map((s) => (
              <li key={s.text} data-who={s.who} className="flex items-baseline gap-3">
                <span className={`w-16 shrink-0 rounded-[0.5rem] py-0.5 text-center text-sm font-semibold ${s.who === "ai" ? "bg-accent-tint text-accent" : "bg-apricot-tint text-orange-ink"}`}>{t[s.who]}</span>
                <span>{s.text}</span>
              </li>
            ))}
          </ol>
          {article && <p className="mt-6 text-base text-muted">{t.read} <Link href={article.href} className="link-line text-ink">{article.title}</Link></p>}
        </section>
        <section className={task.youtube ? "" : `soft rounded-sm p-5 sm:p-6 ${task.role.audience === "business" ? "" : "[--cover:var(--color-apricot-tint)]"}`}>
          {task.youtube && <div className="mb-5"><Video id={task.youtube} title={task.title} play={libraryUi[locale].play} /></div>}
          <h2 className="wide text-item">{next.title}</h2>
          <p className="mt-2">{next.text}</p>
          <Link
            href={`${localePath(locale, "/contact")}?type=${task.role.audience === "business" ? "sme-consulting" : "one-on-one"}&viec=${id}`}
            data-event="consult_cta_click"
            className={buttonClass("line", "mt-5")}
          >
            {next.button}
          </Link>
        </section>
      </div>
    </div>
  );
}
