import type { Metadata } from "next";
import Image from "next/image";
import { notFound, permanentRedirect } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { articleCategories, audienceOf } from "@content/articles/categories";
import { mainNav } from "@content/navigation";
import { site } from "@content/site";
import { ui } from "@content/ui";
import { ReadMarker } from "@/components/article-tools";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FinalCta } from "@/components/final-cta";
import { JsonLd } from "@/components/json-ld";
import { LibraryRow } from "@/components/library";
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
  const next = getLibrary(locale).filter((i) => i.kind === "article" && i.audience === audience && i.id !== article.key).slice(0, 4);
  return (
    <>
      <article>
        <header className="wrap pt-10 pb-14">
          <Breadcrumbs locale={locale} parent={{ href: "/learn", label: learnNav.label[locale] }} current={article.title} />
          <h1 className="wide mt-6 max-w-[24ch] text-title">{article.title}</h1>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-1 text-muted">
            <span className="font-medium text-ink">{articleCategories[article.category][locale]}</span>
            <time dateTime={article.date}>{formatDate(article.date, locale)}</time>
            <span>{t.readMin(article.minutes)}</span>
            {!article.placeholder && <span>{t.by} {article.author}</span>}
          </p>
        </header>
        <div className="border-y border-line bg-white">
          <div className="wrap grid gap-x-16 py-[clamp(3rem,6vw,5.5rem)] lg:grid-cols-[1fr_42rem_1fr]">
            <div className="lg:col-start-2">
              {article.cover && <Image src={article.cover} alt="" width={1200} height={675} priority className="mb-10 rounded-sm" />}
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
          </div>
        </div>
      </article>
      {next.length > 0 && (
        <section className="wrap section-y">
          <h2 className="wide mb-8 text-section">{t.readNext}</h2>
          <ul className="grid gap-x-14 lg:grid-cols-2">{next.map((i) => <LibraryRow key={i.id} item={i} locale={locale} />)}</ul>
        </section>
      )}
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
