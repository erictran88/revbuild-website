"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { audiences, libraryUi, type Audience, type LibraryKind } from "@content/library";
import { CopyPrompt } from "@/components/copy-prompt";
import { Cover } from "@/components/cover";
import { FilterChips } from "@/components/filter-chips";
import { Video } from "@/components/video";
import type { Locale } from "@/lib/i18n";
import type { LibraryItem } from "@/lib/library";
import { matches } from "@/lib/search";

const kinds: LibraryKind[] = ["video", "article", "ebook", "prompt"];
/** The `short` version is on the homepage. The full one adds search and keeps the audience in the URL: ?cho=doanh-nghiep */
export function Library({ items, locale, short }: { items: LibraryItem[]; locale: Locale; short?: boolean }) {
  const t = libraryUi[locale];
  const [audience, setAudience] = useState<Audience>("individual");
  const [kind, setKind] = useState<LibraryKind | "all">("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const read = () => { if (!short && new URLSearchParams(location.search).get("cho") === "doanh-nghiep") setAudience("business"); };
    read();
  }, [short]);

  function pick(next: Audience) {
    setAudience(next);
    setKind("all");
    if (!short) history.replaceState(null, "", next === "business" ? "?cho=doanh-nghiep" : location.pathname);
  }

  const mine = items.filter((i) => i.audience === audience);
  const found = mine.filter((i) => (kind === "all" || i.kind === kind) && matches([i.title, i.text, i.topic, i.prompt].join(" "), query));
  const of = (k: LibraryKind) => found.filter((i) => i.kind === k);
  let [films, cards, prompts] = [of("video"), [...of("article"), ...of("ebook")], of("prompt")];
  if (short) {
    const all = kind === "all";
    // One prompt from each job first, and room for an ebook when there is one.
    const firsts = prompts.filter((i, n) => prompts.findIndex((x) => x.topic === i.topic) === n);
    films = films.slice(0, all ? 1 : 4);
    cards = all ? [...of("article").slice(0, of("ebook").length ? 2 : 3), ...of("ebook")].slice(0, 3) : cards.slice(0, 6);
    prompts = [...new Set([...firsts, ...prompts])].slice(0, all ? 4 : 6);
  }
  // The full library opens with the newest piece, large, and two more beside it.
  const lead = !short && cards.length >= 3 ? cards.slice(0, 3) : [];
  const rest = cards.slice(lead.length);
  const options = (["all", ...kinds] as const).filter((k) => k === "all" || mine.some((i) => i.kind === k)).map((k) => ({ value: k, label: t.kinds[k] }));

  return (
    <>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <div role="group" aria-label={t.audience} className="switch">
          {audiences.map((a) => <button key={a} type="button" aria-pressed={audience === a} onClick={() => pick(a)}>{t.audiences[a]}</button>)}
        </div>
        <FilterChips label={t.kind} options={options} value={kind} onChange={setKind} />
        {!short && (
          <input type="search" aria-label={t.search} placeholder={t.search} value={query} onChange={(e) => setQuery(e.target.value)} className="min-h-12 w-full rounded-sm border border-control bg-white px-4 placeholder:text-muted lg:ml-auto lg:w-72" />
        )}
      </div>

      {films.length > 0 && (
        <ul className="mt-9 grid gap-8 sm:grid-cols-2">
          {films.map((v, i) => (
            <li key={v.id} className={i === 0 && films.length % 2 ? "grid items-center gap-x-10 sm:col-span-2 sm:grid-cols-[1.4fr_1fr]" : ""}>
              <Video id={v.id} title={v.title} play={t.play} />
              <div>
                <p className="mt-4 text-sm font-semibold text-muted">{t.kinds.video}, {v.topic}</p>
                <h3 className="wide mt-1 text-item">{v.title}</h3>
                <p className="mt-1 text-muted">{v.text}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
      {lead.length > 0 && (
        <ul className="mt-9 grid gap-x-10 gap-y-9 lg:grid-cols-[1.1fr_1fr] lg:grid-rows-2">
          {lead.map((i, n) => <LibraryCard key={i.id} item={i} locale={locale} look={n === 0 ? "large" : "side"} />)}
        </ul>
      )}
      {rest.length > 0 && (
        <ul className={`mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 ${rest.length === 2 || rest.length === 4 ? "" : "lg:grid-cols-3"}`}>
          {rest.map((i) => <LibraryCard key={i.id} item={i} locale={locale} />)}
        </ul>
      )}
      {prompts.length > 0 && (
        <>
          {!short && cards.length > 0 && <h2 className="wide mt-16 text-2xl">{t.kinds.prompt}</h2>}
          <ul className={`grid items-start gap-x-14 lg:grid-cols-2 ${cards.length > 0 && short ? "mt-10" : "mt-7"}`}>
            {prompts.map((i) => <PromptRow key={i.id} item={i} locale={locale} />)}
          </ul>
        </>
      )}
      {found.length === 0 && (
        <p role="status" className="py-8 text-lead">
          {t.none}{" "}
          <button type="button" className="min-h-11 cursor-pointer link-line" onClick={() => { setKind("all"); setQuery(""); }}>{t.clear}</button>
        </p>
      )}
    </>
  );
}

const stretched = "text-left before:absolute before:inset-0 before:rounded-lg decoration-accent decoration-2 underline-offset-[0.2em] group-hover:underline";

/** An article or an ebook. `large` leads the library, `side` stands beside it. */
function LibraryCard({ item, locale, look = "normal" }: { item: LibraryItem; locale: Locale; look?: "normal" | "large" | "side" }) {
  const side = look === "side";
  return (
    <li className={`group relative ${look === "large" ? "lg:row-span-2" : ""} ${side ? "grid content-start gap-x-6 sm:grid-cols-2 sm:items-center" : ""}`}>
      <Cover id={item.id} audience={item.audience} image={item.cover} />
      <div className={side ? "mt-4 sm:mt-0" : "mt-4"}>
        <p className="text-sm font-semibold text-muted">{libraryUi[locale].kinds[item.kind]}, {item.topic}</p>
        <h3 className={`wide mt-1 ${look === "large" ? "text-[clamp(1.375rem,2.4vw,2rem)] leading-tight" : "text-xl leading-snug"}`}>
          <Link href={item.href!} className={stretched}>{item.title}</Link>
        </h3>
        <p className={`mt-2 text-muted ${look === "large" ? "text-lead" : "text-base leading-normal"}`}>{item.text}</p>
      </div>
    </li>
  );
}

/** Opens in place. */
function PromptRow({ item, locale }: { item: LibraryItem; locale: Locale }) {
  const [open, setOpen] = useState(false);
  return (
    <li className="border-t border-line py-5">
      <div className="group relative grid grid-cols-[1fr_1.25rem] items-center gap-x-5">
        <div>
          <p className="text-sm font-semibold text-muted">{item.topic}</p>
          <h3 className="wide text-lg leading-snug">
            <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className={`cursor-pointer ${stretched}`}>{item.title}</button>
          </h3>
          <p className="mt-1 text-base leading-snug text-muted">{item.text}</p>
        </div>
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-none stroke-accent" strokeWidth="2.2" strokeLinecap="round"><path d={open ? "M5 12h14" : "M12 5v14M5 12h14"} /></svg>
      </div>
      <div hidden={!open} className="mt-5 rounded-sm bg-paper p-5"><CopyPrompt id={item.id} text={item.prompt!} locale={locale} /></div>
    </li>
  );
}
