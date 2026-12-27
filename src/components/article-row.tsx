import Link from "next/link";
import { articleCategories, type ArticleCategory } from "@content/articles/categories";
import { ui } from "@content/ui";
import { SampleTag } from "@/components/sample-tag";
import { formatDate, localePath, type Locale } from "@/lib/i18n";

export type ArticleSummary = {
  slug: string;
  title: string;
  description: string;
  category: ArticleCategory;
  tags: string[];
  date: string;
  minutes: number;
  placeholder: boolean;
};

export function ArticleRow({ article, locale, compact = false }: { article: ArticleSummary; locale: Locale; compact?: boolean }) {
  return (
    <article className={`group relative border-t border-line py-7 ${compact ? "" : "lg:grid lg:grid-cols-[16rem_1fr] lg:gap-10"}`}>
      <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-base text-muted lg:content-start">
        <span className="font-medium text-ink">{articleCategories[article.category][locale]}</span>
        {!compact && (
          <span className="lg:w-full">
            <time dateTime={article.date}>{formatDate(article.date, locale)}</time>, {ui[locale].readMin(article.minutes)}
          </span>
        )}
        {article.placeholder && <SampleTag locale={locale} />}
      </div>
      <div>
        <h3 className="wide text-item">
          <Link
            href={localePath(locale, `/learn/${article.slug}`)}
            className="decoration-accent decoration-2 underline-offset-[0.25em] group-hover:underline after:absolute after:inset-0"
          >
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 max-w-[40rem] text-muted">{article.description}</p>
      </div>
    </article>
  );
}
