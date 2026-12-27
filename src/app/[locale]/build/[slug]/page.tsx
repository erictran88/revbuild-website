import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { mainNav } from "@content/navigation";
import { buildPage } from "@content/pages/others";
import { productCategories, products } from "@content/products";
import { ui } from "@content/ui";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ButtonLink } from "@/components/button";
import { FinalCta } from "@/components/final-cta";
import { ProductCover, StatusBadge } from "@/components/product-card";
import { SampleNotice } from "@/components/sample-tag";
import { WorkLanes } from "@/components/work-lanes";
import { pageMetadata } from "@/lib/metadata";
import { getLocale } from "@/lib/page";

type Props = PageProps<"/[locale]/build/[slug]">;

export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

async function load(params: Props["params"]) {
  const locale = await getLocale(params);
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();
  return { locale, product };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, product } = await load(params);
  return pageMetadata({
    locale,
    title: product.name[locale],
    description: product.description[locale],
    path: `/build/${product.slug}`,
    ogKey: `build-${product.slug}`,
    noindex: product.placeholder,
  });
}

export default async function ProductPage({ params }: Props) {
  const { locale, product } = await load(params);
  const t = buildPage[locale];
  const d = product.detail[locale];
  const nav = mainNav.find((n) => n.href === "/build")!;
  return (
    <>
      <article className="wrap pt-10 pb-[clamp(4.5rem,9vw,8.5rem)]">
        <Breadcrumbs locale={locale} parent={{ href: "/build", label: nav.label[locale] }} current={product.name[locale]} />
        <h1 className="wide mt-6 max-w-[20ch] text-title">{product.name[locale]}</h1>
        <p className="mt-5 max-w-[42rem] text-lead text-muted">{product.description[locale]}</p>
        <div className="mt-6 mb-10 flex flex-wrap gap-x-8 gap-y-2">
          <StatusBadge status={product.status} locale={locale} />
          <span className="text-muted">{productCategories[product.category][locale]}</span>
        </div>
        {product.placeholder && <div className="mb-10 text-muted"><SampleNotice>{ui[locale].placeholderProduct}</SampleNotice></div>}
        <ProductCover product={product} locale={locale} className="md:aspect-[21/9]" />
        <div className="mt-16 grid gap-x-16 gap-y-12 lg:grid-cols-2">
          <section><h2 className="wide text-item">{t.problem}</h2><p className="mt-3 text-lead">{d.problem}</p></section>
          <section><h2 className="wide text-item">{t.approach}</h2><p className="mt-3 text-lead">{d.approach}</p></section>
        </div>
        {product.workflow && (
          <section className="mt-20">
            <h2 className="wide mb-10 text-section">{t.workflow}</h2>
            <WorkLanes steps={product.workflow[locale]} locale={locale} />
          </section>
        )}
        <section className="mt-16">
          <h2 className="wide text-item">{t.next}</h2>
          <ul className="mt-4">{d.next.map((n) => <li key={n} className="border-t border-line py-4 text-lead">{n}</li>)}</ul>
        </section>
        {product.url && <ButtonLink href={product.url} target="_blank" rel="noopener" className="mt-10">{t.visit}</ButtonLink>}
      </article>
      <FinalCta locale={locale} kind="project" />
    </>
  );
}
