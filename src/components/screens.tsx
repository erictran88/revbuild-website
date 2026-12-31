import type { ReactNode } from "react";
import { deliverables, leads, marketing, pipeline, workflowsUi } from "@content/workflows";

/**
 * The pictures of the three areas of work, built from text so they stay sharp and easy to edit.
 * data-at says at which step (0 to 3) a part appears.
 */
function Frame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3 sm:px-6">
        <p className="font-semibold">{title}</p>
        <p className="text-sm text-muted">{workflowsUi.sample}</p>
      </div>
      <div className="grid gap-5 p-4 sm:p-6">{children}</div>
    </>
  );
}

const Label = ({ children }: { children: ReactNode }) => <p className="mb-2 text-sm font-semibold text-muted">{children}</p>;
const Done = ({ children }: { children: ReactNode }) => (
  <span className="inline-flex items-center gap-1.5 font-semibold text-accent">
    <svg viewBox="0 0 24 24" className="size-4 shrink-0 fill-none stroke-current" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10" /></svg>
    {children}
  </span>
);

export function MarketingScreen() {
  const s = marketing.screen;
  return (
    <Frame title={s.title}>
      <div data-at="0">
        <Label>{s.asked}</Label>
        <ul className="flex flex-wrap gap-2">{s.questions.map((q) => <li key={q} className="rounded-[0.625rem] rounded-bl-none bg-band px-3 py-1.5">{q}</li>)}</ul>
      </div>
      <div data-at="1">
        <Label>{s.week}</Label>
        <ul className="grid gap-2.5 sm:grid-cols-3">
          {s.posts.map((p, i) => (
            <li key={p.day} className={`rounded-sm border p-3 ${i === 0 ? "border-(--tone) bg-(--tint)" : "border-line"}`}>
              <p className="flex justify-between gap-2 text-sm"><span className="font-semibold">{p.day}</span><span className={i === 0 ? "text-(--tone-ink)" : "text-muted"}>{p.channel}</span></p>
              <p className="mt-1.5 leading-snug font-medium">{p.title}</p>
            </li>
          ))}
        </ul>
      </div>
      <div data-at="2" className="paper">
        <Label>{s.draft}</Label>
        <p>{s.body}</p>
        <div className="mt-3 grid text-sm *:[grid-area:1/1]">
          <p data-at="2" data-until="2" className="justify-self-start rounded-[0.5rem] border border-dashed border-orange px-2.5 py-1 font-semibold text-orange-ink">{s.gap}</p>
          <p data-at="3" className="flex flex-wrap items-center gap-x-5 gap-y-1"><Done>{s.example}</Done><Done>{s.approved}</Done></p>
        </div>
      </div>
    </Frame>
  );
}

const levelLook = { high: "bg-orange text-ink", mid: "bg-apricot-tint text-orange-ink", low: "bg-band text-muted" };

export function LeadScreen() {
  const s = leads.screen;
  return (
    <Frame title={s.title}>
      <div data-at="0">
        <Label>{s.rules}</Label>
        <ul className="flex flex-wrap gap-2">{s.criteria.map((c) => <li key={c} className="rounded-[0.5rem] border border-line px-3 py-1"><Done><span className="font-medium text-ink">{c}</span></Done></li>)}</ul>
      </div>
      <ul className="border-t border-line">
        {s.rows.map((r) => (
          <li key={r.name} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 border-b border-line py-2.5 sm:grid-cols-[1fr_7rem_6.5rem]">
            <div>
              <p className="text-sm text-muted"><span className="font-semibold text-ink">{r.name}</span>, {r.source}</p>
              <p className="leading-snug">{r.ask}</p>
            </div>
            <p data-at="1" className={`rounded-[0.5rem] px-2 py-1 text-center text-sm font-semibold ${levelLook[r.level]}`}>{s.levels[r.level]}</p>
            <p data-at="1" className="text-sm leading-snug max-sm:col-span-2"><span className="font-semibold">{r.owner}</span><span className="text-muted sm:block"><span className="sm:hidden">, </span>{r.due}</span></p>
          </li>
        ))}
      </ul>
      <div data-at="2" className="paper">
        <Label>{s.draft}</Label>
        <p>{s.message}</p>
        <p data-at="3" className="mt-3 text-sm"><Done>{s.logged}</Done></p>
      </div>
    </Frame>
  );
}

export function PipelineScreen() {
  const s = pipeline.screen;
  return (
    <Frame title={s.title}>
      <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {s.stages.map((g) => (
          <li key={g.name} className="rounded-sm bg-paper p-2.5">
            <p className="font-semibold">{g.name}</p>
            <p data-at="0" className="min-h-10 text-sm leading-snug text-muted">{g.rule}</p>
            <ul className="mt-2 grid gap-2">
              {g.deals.map((d) => (
                <li key={d.name} className="relative rounded-[0.5rem] border border-line bg-white px-2.5 py-2 text-sm leading-snug">
                  <p className="font-semibold">{d.name}</p>
                  <p className="text-muted">{d.value}</p>
                  {d.risk && <p data-at="1" className="mt-1 font-semibold text-orange-ink before:absolute before:inset-[-1px] before:rounded-[0.5rem] before:border-2 before:border-orange">{d.risk}</p>}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <div data-at="2" className="paper">
        <Label>{s.meeting}</Label>
        <ul className="grid gap-1.5">{s.questions.map((q) => <li key={q.deal}><span className="font-semibold">{q.deal}:</span> {q.text}</li>)}</ul>
      </div>
      <dl data-at="3" className="grid grid-cols-2 gap-2.5">
        {s.forecast.map((f, i) => (
          <div key={f.label} className={`rounded-sm px-4 py-2.5 ${i === 0 ? "bg-(--tint)" : "bg-apricot-tint"}`}>
            <dt className="text-sm">{f.label}</dt>
            <dd className={`text-xl font-semibold ${i === 0 ? "text-accent" : "text-orange-ink"}`}>{f.value}</dd>
          </div>
        ))}
      </dl>
    </Frame>
  );
}

/** A sheet that shows what the team gets, on the dark cards of the homepage. */
function Sheet({ title, alt, children }: { title: string; alt: string; children: ReactNode }) {
  return (
    <div role="img" aria-label={alt} className="sheet">
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3"><p className="font-semibold">{title}</p><p className="text-sm text-muted">{deliverables.sample}</p></div>
      <div className="grid gap-2 p-4 sm:p-5">{children}</div>
    </div>
  );
}

export function ProcessSheet() {
  const s = deliverables.process;
  const row = "grid grid-cols-[1fr_1.7fr_1fr] gap-3 px-3";
  return (
    <Sheet title={s.title} alt={s.alt}>
      <p className={`${row} text-sm text-muted`}>{s.columns.map((c) => <span key={c}>{c}</span>)}</p>
      {s.rows.map((r, i) => (
        <p key={r[0]} className={`${row} items-center rounded-sm py-2.5 leading-snug ${i === s.rows.length - 1 ? "bg-accent-tint" : "bg-band"}`}>
          <span className="font-semibold">{r[0]}</span><span>{r[1]}</span><span className="text-muted">{r[2]}</span>
        </p>
      ))}
      <p className="mt-1 rounded-sm bg-apricot-tint px-3 py-2.5 leading-snug text-orange-ink">{s.rule}</p>
    </Sheet>
  );
}

export function CrmSheet() {
  const s = deliverables.crm;
  return (
    <Sheet title={s.title} alt={s.alt}>
      {s.keep.map((k) => <p key={k.field} className="flex justify-between gap-4 rounded-sm border border-line px-3 py-2"><span className="font-semibold">{k.field}</span><span className="text-accent">{k.user}</span></p>)}
      {s.drop.map((d) => <p key={d} className="flex justify-between gap-4 rounded-sm border border-dashed border-line px-3 py-2 text-muted"><span className="line-through">{d}</span><span>{s.dropped}</span></p>)}
    </Sheet>
  );
}

export function PromptSheet() {
  const s = deliverables.ai;
  return (
    <Sheet title={s.title} alt={s.alt}>
      {s.prompts.map((p) => <p key={p.role} className="flex items-center gap-3 rounded-sm bg-band px-3 py-2"><span className="w-24 shrink-0 text-muted">{p.role}</span><span className="font-semibold">{p.name}</span></p>)}
      <div className="mt-1 grid grid-cols-2 gap-2 leading-snug">
        <p className="rounded-sm bg-accent-tint px-3 py-2"><span className="block text-sm font-semibold text-accent">{s.allow.label}</span>{s.allow.text}</p>
        <p className="rounded-sm bg-apricot-tint px-3 py-2"><span className="block text-sm font-semibold text-orange-ink">{s.deny.label}</span>{s.deny.text}</p>
      </div>
    </Sheet>
  );
}
