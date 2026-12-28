import type { Metadata } from "next";
import { learnPage } from "@content/pages/others";
import { FinalCta } from "@/components/final-cta";
import { Library } from "@/components/library";
import { PageHeader } from "@/components/page-header";
import { getLibrary } from "@/lib/library";
import { pageMetadata } from "@/lib/metadata";
import { getLocale } from "@/lib/page";

export async function generateMetadata({ params }: PageProps<"/[locale]/learn">): Promise<Metadata> {
  const locale = await getLocale(params);
  return pageMetadata({ locale, ...learnPage[locale].seo, path: "/learn", ogKey: "learn" });
}

export default async function LearnPage({ params }: PageProps<"/[locale]/learn">) {
  const locale = await getLocale(params);
  return (
    <>
      <PageHeader title={learnPage[locale].headline} intro={learnPage[locale].intro} />
      <section className="bg-white"><div className="wrap section-y"><Library items={getLibrary(locale)} locale={locale} /></div></section>
      <FinalCta locale={locale} kind="business" />
    </>
  );
}
