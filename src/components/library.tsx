"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { audiences, libraryUi, type Audience, type LibraryKind } from "@content/library";
import { CopyPrompt } from "@/components/copy-prompt";
import { FilterChips } from "@/components/filter-chips";
import { Video } from "@/components/video";
import type { Locale } from "@/lib/i18n";
import type { LibraryItem } from "@/lib/library";
import { matches } from "@/lib/search";

const kinds: LibraryKind[] = ["video", "article", "ebook", "prompt"];
const icons: Record<LibraryKind, string> = {
  video: "M7 5v14l12-7z",
  article: "M6 3h9l4 4v14H6zM9 11h7M9 15h7",
  ebook: "M12 6c-2-1.6-5-2-8-2v14c3 0 6 .4 8 2 2-1.6 5-2 8-2V4c-3 0-6 .4-8 2zM12 6v14",
  prompt: "M8 8h12v12H8zM16 8V4H4v12h4",
};
const tiles: Record<LibraryKind, string> = { video: "bg-sky", article: "bg-sky", ebook: "bg-green", prompt: "bg-green-tint" };

/** The short version (`limit`) is on the homepage. The full one adds search and keeps the audience in the URL: ?cho=doanh-nghiep */
export function Library({ items, locale, limit }: { items: LibraryItem[]; locale: Locale; limit?: number }) {
  const t = libraryUi[locale];
  const [audience, setAudience] = useState<Audience>("individual");
  const [kind, setKind] = useState<LibraryKind | "all">("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const read = () => { if (!limit && new URLSearchParams(location.search).get("cho") === "doanh-nghiep") setAudience("business"); };
    read();
  }, [limit]);

  function pick(next: Audience) {
    setAudience(next);
    setKind("all");
    if (!limit) history.replaceState(null, "", next === "business" ? "?cho=doanh-nghiep" : location.pathname);
  }

  const mine = items.filter((i) => i.audience === audience);
  const found = mine.filter((i) => (kind === "all" || i.kind === kind) && matches([i.title, i.text, i.topic, i.prompt].join(" "), query));
  // The short list mixes kinds, and takes one prompt from each job.
  const firsts = found.filter((i, n) => i.kind !== "prompt" || found.findIndex((x) => x.kind === "prompt" && x.topic === i.topic) === n);
  const mix = [...new Set([...kinds.flatMap((k) => firsts.filter((i) => i.kind === k).slice(0, limit && limit / 2)), ...found])];
  const shown = limit ? (kind === "all" ? mix : found).slice(0, limit) : found;
  const film = shown.filter((i) => i.kind === "video");
  const options = (["all", ...kinds] as const).filter((k) => k === "all" || mine.some((i) => i.kind === k)).map((k) => ({ value: k, label: t.kinds[k] }));

  return (
    <>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <div role="group" aria-label={t.audience} className="switch">
          {audiences.map((a) => <button key={a} type="button" aria-pressed={audience === a} onClick={() => pick(a)}>{t.audiences[a]}</button>)}
        </div>
        <FilterChips label={t.kind} options={options} value={kind} onChange={setKind} />
        {!limit && (
          <input type="search" aria-label={t.search} placeholder={t.search} value={query} onChange={(e) => setQuery(e.target.value)} className="min-h-12 w-full rounded-sm border border-control bg-white px-4 placeholder:text-muted lg:ml-auto lg:w-72" />
        )}
      </div>

      {film.length > 0 && (
        <ul className="mt-9 grid gap-8 sm:grid-cols-2">
          {film.map((v, i) => (
            <li key={v.id} className={i === 0 && film.length % 2 ? "grid items-center gap-x-10 sm:col-span-2 sm:grid-cols-[1.4fr_1fr]" : ""}>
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
      <ul className="mt-7 grid items-start gap-x-14 lg:grid-cols-2">
        {shown.filter((i) => i.kind !== "video").map((i) => <LibraryRow key={i.id} item={i} locale={locale} />)}
      </ul>
      {shown.length === 0 && (
        <p role="status" className="py-8 text-lead">
          {t.none}{" "}
          <button type="button" className="min-h-11 cursor-pointer link-line" onClick={() => { setKind("all"); setQuery(""); }}>{t.clear}</button>
        </p>
      )}
    </>
  );
}

/** An article or ebook leads somewhere. A prompt opens in place. */
export function LibraryRow({ item, locale }: { item: LibraryItem; locale: Locale }) {
  const [open, setOpen] = useState(false);
  const title = "text-left before:absolute before:inset-0 decoration-accent decoration-2 underline-offset-[0.25em] group-hover:underline";
  return (
    <li className="border-t border-line py-5">
      <div className="group relative grid grid-cols-[4rem_1fr_1.25rem] items-center gap-x-5">
        <span className={`grid size-16 place-items-center rounded-sm ${tiles[item.kind]}`}>
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-7 fill-none stroke-ink" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={icons[item.kind]} /></svg>
        </span>
        <div>
          <p className="text-sm font-semibold text-muted">{libraryUi[locale].kinds[item.kind]}, {item.topic}</p>
          <h3 className="wide text-lg leading-snug">
            {item.prompt ? (
              <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className={`cursor-pointer ${title}`}>{item.title}</button>
            ) : (
              <Link href={item.href!} className={title}>{item.title}</Link>
            )}
          </h3>
          {item.text && <p className="mt-1 text-base leading-snug text-muted">{item.text}</p>}
        </div>
        {/* An arrow leads to a page, a plus opens in place. */}
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-none stroke-accent" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d={item.prompt ? (open ? "M5 12h14" : "M12 5v14M5 12h14") : "M5 12h14M13 6l6 6-6 6"} /></svg>
      </div>
      {item.prompt && <div hidden={!open} className="mt-5 rounded-sm bg-paper p-5 sm:ml-[5.25rem]"><CopyPrompt id={item.id} text={item.prompt} locale={locale} /></div>}
    </li>
  );
}
