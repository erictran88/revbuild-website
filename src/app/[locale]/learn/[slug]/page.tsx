import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { articleCategories, audienceOf } from "@content/articles/categories";
import { mainNav } from "@content/navigation";
import { site } from "@content/site";
import { tasks } from "@content/tasks";
import { ui } from "@content/ui";
import { ReadMarker } from "@/components/article-tools";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Cover } from "@/components/cover";
import { FinalCta } from "@/components/final-cta";
import { JsonLd } from "@/components/json-ld";
import { Mark } from "@/components/logo";
import { SampleNotice } from "@/components/sample-tag";
import { findBySlugInAnyLocale, getAllSlugs, getArticle, getTranslation } from "@/lib/articles";
import { siteUrl } from "@/lib/env";
import { formatDate, localePath, locales } from "@/lib/i18n";
import { getLibrary } from "@/lib/library";
import { pageMetadata } from "@/lib/metadata";
import { getLocale } from "@/lib/page";

const learnNav = mainNav.find((n) => n.href === "/learn")!;

type Props = PageProps<"/[locale]/learn/[slug]">;

// Slugs from both languages are generated under each language: a slug from the other
// language becomes a redirect, which is how the language switcher finds the translation.
export const dynamicParams = false;
export const generateStaticParams = () => getAllSlugs().map((slug) => ({ slug }));

async function load(params: Props["params"]) {
  const locale = await getLocale(params);
  const { slug } = await params;
  const article = getArticle(locale, slug);
  if (article) return { locale, article };
  const other = findBySlugInAnyLocale(slug);
  if (!other) notFound();
  const translated = getTranslation(other, locale);
  permanentRedirect(localePath(locale, translated ? `/learn/${translated.slug}` : "/learn"));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, article } = await load(params);
  const path = Object.fromEntries(
    locales.flatMap((l) => {
      const version = getTranslation(article, l);
      return version ? [[l, `/learn/${version.slug}`]] : [];
    }),
  );
  return pageMetadata({
    locale,
    title: article.title,
    description: article.description,
    path,
    ogKey: `article-${article.key}`,
    ogImage: article.cover,
    noindex: article.placeholder,
    article: { publishedTime: article.date, modifiedTime: article.updated },
  });
}

export default async function ArticlePage({ params }: Props) {
  const { locale, article } = await load(params);
  const t = ui[locale];
  const url = `${siteUrl}${localePath(locale, `/learn/${article.slug}`)}`;
  const audience = audienceOf(article.category);
  const next = getLibrary(locale).filter((i) => i.kind === "article" && i.audience === audience && i.id !== article.key).slice(0, 3);
  // Tasks are written in Vietnamese only.
  const tryOut = locale === "vi" ? tasks.filter((x) => x.article === article.key) : [];
  return (
    <>
      <article>
        <header className="wrap grid items-center gap-x-16 gap-y-8 pt-10 pb-14 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <Breadcrumbs locale={locale} parent={{ href: "/learn", label: learnNav.label[locale] }} current={article.title} />
            <h1 className="wide mt-6 max-w-[24ch] text-title">{article.title}</h1>
            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-1 text-muted">
              <span className="font-medium text-ink">{articleCategories[article.category][locale]}</span>
              <time dateTime={article.date}>{formatDate(article.date, locale)}</time>
              <span>{t.readMin(article.minutes)}</span>
            </p>
          </div>
          <Cover id={article.key} audience={audience} image={article.cover} />
        </header>
        <div className="border-y border-line bg-white">
          <div className="wrap grid justify-between gap-x-16 gap-y-14 py-[clamp(3rem,5vw,4.5rem)] lg:grid-cols-[minmax(0,42rem)_21rem]">
            <div>
              {article.placeholder && <div className="mb-10 text-muted"><SampleNotice>{t.placeholderArticle}</SampleNotice></div>}
              <p className="mb-10 text-item font-semibold">{article.description}</p>
              <div className="prose"><Markdown remarkPlugins={[remarkGfm]}>{article.body}</Markdown></div>
              <ReadMarker article={article.key} />
              <div className="mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-line pt-6 text-base">
                <ul className="flex flex-wrap gap-2">
                  {article.tags.map((tag) => <li key={tag} className="rounded-sm bg-accent-tint px-3 py-1">{tag}</li>)}
                </ul>
                <p className="flex flex-wrap gap-x-5">
                  <span className="text-muted">{t.share}</span>
                  <a className="link-line" target="_blank" rel="noopener" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}>Facebook</a>
                  <a className="link-line" target="_blank" rel="noopener" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}>LinkedIn</a>
                </p>
              </div>
            </div>
            <aside className="space-y-10 self-start lg:sticky lg:top-28">
              {!article.placeholder && (
                <div className="flex items-center gap-4">
                  <span className="grid size-13 shrink-0 place-items-center rounded-sm bg-paper"><Mark className="size-7" /></span>
                  <p className="leading-snug"><span className="font-semibold">{t.by} {article.author}</span><br /><span className="text-base text-muted">{t.authorNote}</span></p>
                </div>
              )}
              {tryOut.length > 0 && (
                <div className="rounded-lg bg-green-tint p-6">
                  <h2 className="wide text-item">{t.tryNow}</h2>
                  <ul className="mt-3">
                    {tryOut.map((x) => <li key={x.id} className="border-t border-ink/15"><Link href={localePath(locale, `/#${x.id}`)} className="flex min-h-12 items-center py-2.5 font-medium decoration-accent decoration-2 underline-offset-4 hover:underline">{x.title}</Link></li>)}
                  </ul>
                </div>
              )}
              {next.length > 0 && (
                <div>
                  <h2 className="wide text-item">{t.readNext}</h2>
                  <ul className="mt-4 space-y-5">
                    {next.map((i) => (
                      <li key={i.id} className="group relative grid grid-cols-[6.5rem_1fr] items-center gap-4">
                        <Cover id={i.id} audience={i.audience} image={i.cover} className="rounded-sm [&_.line-art]:[stroke-width:1.25]" />
                        <Link href={i.href!} className="leading-snug font-medium decoration-accent decoration-2 underline-offset-4 before:absolute before:inset-0 group-hover:underline">{i.title}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>
        </div>
      </article>
      <FinalCta locale={locale} kind={audience === "business" ? "business" : "personal"} />
      {!article.placeholder && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            description: article.description,
            datePublished: article.date,
            dateModified: article.updated ?? article.date,
            inLanguage: locale,
            mainEntityOfPage: url,
            author: { "@type": article.author === site.name ? "Organization" : "Person", name: article.author },
            publisher: { "@type": "Organization", name: site.name, url: siteUrl },
          }}
        />
      )}
    </>
  );
}
