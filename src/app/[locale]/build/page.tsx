import type { Metadata } from "next";
import { buildPage } from "@content/pages/others";
import { products } from "@content/products";
import { FinalCta } from "@/components/final-cta";
import { PageHeader } from "@/components/page-header";
import { ProductExplorer } from "@/components/product-explorer";
import { pageMetadata } from "@/lib/metadata";
import { getLocale } from "@/lib/page";

export async function generateMetadata({ params }: PageProps<"/[locale]/build">): Promise<Metadata> {
  const locale = await getLocale(params);
  return pageMetadata({ locale, ...buildPage[locale].seo, path: "/build", ogKey: "build" });
}

export default async function BuildPage({ params }: PageProps<"/[locale]/build">) {
  const locale = await getLocale(params);
  return (
    <>
      <PageHeader title={buildPage[locale].headline} intro={buildPage[locale].intro} />
      <section className="wrap pb-[clamp(4.5rem,9vw,8.5rem)]">
        <ProductExplorer products={products} locale={locale} />
      </section>
      <FinalCta locale={locale} kind="project" />
    </>
  );
}
