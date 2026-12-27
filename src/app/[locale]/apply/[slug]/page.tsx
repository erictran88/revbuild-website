import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { mainNav } from "@content/navigation";
import { applyPage } from "@content/pages/others";
import { businessFunctions, useCases } from "@content/use-cases";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProjectLink } from "@/components/cta-links";
import { FinalCta } from "@/components/final-cta";
import { WorkLanes } from "@/components/work-lanes";
import { localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { getLocale } from "@/lib/page";

type Props = PageProps<"/[locale]/apply/[slug]">;

export const generateStaticParams = () => useCases.map((u) => ({ slug: u.slug }));

async function load(params: Props["params"]) {
  const locale = await getLocale(params);
  const { slug } = await params;
  const useCase = useCases.find((u) => u.slug === slug);
  if (!useCase) notFound();
  return { locale, useCase };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, useCase } = await load(params);
  return pageMetadata({
    locale,
    title: useCase.title[locale],
    description: useCase.summary[locale],
    path: `/apply/${useCase.slug}`,
    ogKey: `apply-${useCase.slug}`,
  });
}

export default async function UseCasePage({ params }: Props) {
  const { locale, useCase: u } = await load(params);
  const t = applyPage[locale].detail;
  const nav = mainNav.find((n) => n.href === "/apply")!;
  const list = (items: string[]) => <ul className="mt-4">{items.map((x) => <li key={x} className="border-t border-line py-3">{x}</li>)}</ul>;
  return (
    <>
      <article>
        <header className="wrap pt-10 pb-14">
          <Breadcrumbs locale={locale} parent={{ href: "/apply", label: nav.label[locale] }} current={u.title[locale]} />
          <h1 className="wide mt-6 max-w-[20ch] text-title">{u.title[locale]}</h1>
          <p className="mt-5 max-w-[42rem] text-lead text-muted">{u.summary[locale]}</p>
          <p className="mt-4 font-medium text-accent">{businessFunctions[u.fn].name[locale]}</p>
        </header>

        <div className="border-t border-line bg-white">
          <div className="wrap grid gap-x-16 gap-y-12 py-[clamp(3.5rem,7vw,6rem)] lg:grid-cols-2">
            <section>
              <h2 className="wide text-section">{t.problem}</h2>
              <p className="mt-4 text-lead">{u.problem[locale]}</p>
            </section>
            <section>
              <h2 className="wide text-item">{t.current}</h2>
              {list(u.current[locale])}
            </section>
          </div>
        </div>

        <section className="border-t border-line">
          <div className="wrap py-[clamp(3.5rem,7vw,6rem)]">
            <h2 className="wide text-section">{t.approach}</h2>
            <p className="mt-4 max-w-[46rem] text-lead">{u.approach[locale]}</p>
            <h3 className="wide mt-14 mb-8 text-item">{t.workflow}</h3>
            <WorkLanes steps={u.workflow[locale]} locale={locale} />
          </div>
        </section>

        <div className="border-t border-line bg-white">
          <div className="wrap py-[clamp(3.5rem,7vw,6rem)]">
            <section>
              <h2 className="wide text-section">{t.outcome}</h2>
              <p className="mt-4 max-w-[46rem] text-lead">{u.outcome[locale]}</p>
            </section>
            <div className="mt-12 grid gap-x-16 gap-y-10 lg:grid-cols-2">
              <section><h2 className="wide text-item">{t.measures}</h2>{list(u.measures[locale])}</section>
              <section><h2 className="wide text-item">{t.tools}</h2>{list(u.tools[locale])}</section>
            </div>
            <p className="mt-10 max-w-[46rem] text-muted">{t.note}</p>
            <ProjectLink locale={locale} type="ai-workflow" className="mt-8" />
          </div>
        </div>
      </article>

      <section className="border-t border-line">
        <div className="wrap py-[clamp(3rem,6vw,5rem)]">
          <h2 className="wide text-item">{t.others}</h2>
          <ul className="mt-5 grid gap-x-10 md:grid-cols-2">
            {useCases.filter((x) => x.slug !== u.slug).map((x) => (
              <li key={x.slug} className="border-t border-line py-5">
                <Link href={localePath(locale, `/apply/${x.slug}`)} className="text-lead font-semibold text-accent link-line">{x.title[locale]}</Link>
                <p className="mt-1 text-muted">{x.summary[locale]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCta locale={locale} kind="workshop" />
    </>
  );
}
