"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { articleCategories, type ArticleCategory } from "@content/articles/categories";
import { ui } from "@content/ui";
import { ArticleRow, type ArticleSummary } from "@/components/article-row";
import { FilterChips } from "@/components/filter-chips";
import type { Locale } from "@/lib/i18n";
import { matches } from "@/lib/search";
import { useState } from "react";

type Props = { articles: ArticleSummary[]; locale: Locale };

/** Reads ?topic= and ?q= so a filtered view can be shared as a link. */
export function ArticleExplorer(props: Props) {
  const params = useSearchParams();
  const topic = params.get("topic") ?? "";
  return <ExplorerView {...props} initialTopic={topic in articleCategories ? (topic as ArticleCategory) : "all"} initialQuery={params.get("q") ?? ""} />;
}

export function ExplorerView({ articles, locale, initialTopic = "all", initialQuery = "" }: Props & { initialTopic?: ArticleCategory | "all"; initialQuery?: string }) {
  const t = ui[locale];
  const pathname = usePathname();
  const [topic, setTopic] = useState(initialTopic);
  const [query, setQuery] = useState(initialQuery);

  function update(nextTopic: ArticleCategory | "all", nextQuery: string) {
    setTopic(nextTopic);
    setQuery(nextQuery);
    const params = new URLSearchParams();
    if (nextTopic !== "all") params.set("topic", nextTopic);
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    const search = params.toString();
    window.history.replaceState(null, "", search ? `${pathname}?${search}` : pathname);
  }

  const shown = articles.filter(
    (a) => (topic === "all" || a.category === topic) && matches(`${a.title} ${a.description} ${a.tags.join(" ")} ${articleCategories[a.category][locale]}`, query),
  );
  const options = [
    { value: "all" as const, label: t.all },
    ...(Object.keys(articleCategories) as ArticleCategory[]).map((c) => ({ value: c, label: articleCategories[c][locale] })),
  ];

  return (
    <>
      <div className="grid items-end gap-8 lg:grid-cols-[1fr_22rem]">
        <FilterChips label={t.filterBy} options={options} value={topic} onChange={(v) => update(v, query)} />
        <div>
          <label htmlFor="article-search" className="mb-2 block font-medium">{t.search}</label>
          <input
            id="article-search"
            type="search"
            value={query}
            onChange={(e) => update(topic, e.target.value)}
            aria-describedby="article-search-hint"
            className="h-12 w-full rounded-sm border border-control bg-white px-4"
          />
          <p id="article-search-hint" className="mt-2 text-base text-muted">{t.searchHint}</p>
        </div>
      </div>
      <p role="status" className="mt-10 mb-5 text-muted">{t.results(shown.length)}</p>
      {shown.length === 0 ? (
        <div className="border-t border-line py-12">
          <p className="text-lead">{t.noResults}</p>
          <button type="button" onClick={() => update("all", "")} className="mt-3 min-h-11 font-semibold text-accent link-line">{t.clear}</button>
        </div>
      ) : (
        <ul>
          {shown.map((a) => <li key={a.slug}><ArticleRow article={a} locale={locale} /></li>)}
        </ul>
      )}
    </>
  );
}
