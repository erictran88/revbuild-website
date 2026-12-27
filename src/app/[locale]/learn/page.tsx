import type { Metadata } from "next";
import { Suspense } from "react";
import { learnPage } from "@content/pages/others";
import { ArticleExplorer, ExplorerView } from "@/components/article-explorer";
import { FinalCta } from "@/components/final-cta";
import { PageHeader } from "@/components/page-header";
import { getArticles } from "@/lib/articles";
import { pageMetadata } from "@/lib/metadata";
import { getLocale } from "@/lib/page";

export async function generateMetadata({ params }: PageProps<"/[locale]/learn">): Promise<Metadata> {
  const locale = await getLocale(params);
  return pageMetadata({ locale, ...learnPage[locale].seo, path: "/learn", ogKey: "learn" });
}

export default async function LearnPage({ params }: PageProps<"/[locale]/learn">) {
  const locale = await getLocale(params);
  const articles = getArticles(locale).map(({ slug, title, description, category, tags, date, minutes, placeholder }) => ({
    slug, title, description, category, tags, date, minutes, placeholder,
  }));
  return (
    <>
      <PageHeader title={learnPage[locale].headline} intro={learnPage[locale].intro} />
      <section className="wrap pb-[clamp(4.5rem,9vw,8.5rem)]">
        {/* The fallback is the full list, so search engines and slow connections get every article. */}
        <Suspense fallback={<ExplorerView articles={articles} locale={locale} />}>
          <ArticleExplorer articles={articles} locale={locale} />
        </Suspense>
      </section>
      <FinalCta locale={locale} kind="workshop" />
    </>
  );
}
