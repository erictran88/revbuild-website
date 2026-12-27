import type { Metadata } from "next";
import Link from "next/link";
import { cta } from "@content/navigation";
import { offers, showPrices } from "@content/offers";
import { home } from "@content/pages/home";
import { servicesPage } from "@content/pages/others";
import { site } from "@content/site";
import { useCases } from "@content/use-cases";
import { ArticleRow } from "@/components/article-row";
import { ButtonLink } from "@/components/button";
import { ProjectLink, WorkshopLink } from "@/components/cta-links";
import { FinalCta } from "@/components/final-cta";
import { IsoScene, StageDrawing } from "@/components/iso";
import { WorkLanesPicker } from "@/components/work-lanes";
import { getArticles } from "@/lib/articles";
import { localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { formatVnd } from "@/lib/money";
import { getLocale } from "@/lib/page";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const locale = await getLocale(params);
  return pageMetadata({ locale, ...home[locale].seo, path: "/", ogKey: "home" });
}

const pillarLinks = ["/learn", "/apply", "/build", "#latest"];

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = await getLocale(params);
  const t = home[locale];
  const articles = getArticles(locale).slice(0, 4);
  const workshop = offers.find((o) => o.id === "public-workshop" && !o.hidden);

  return (
    <>
      <section className="wrap pt-[clamp(3rem,6vw,5.5rem)] pb-[clamp(3rem,5vw,4.5rem)]">
        <h1 className="wide max-w-[15ch] text-display">{t.hero.headline}</h1>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
          <p className="max-w-[40rem] text-lead text-muted">{t.hero.sub}</p>
          <div className="flex w-full flex-wrap gap-3 sm:w-auto">
            <WorkshopLink locale={locale} className="flex-1 sm:flex-none" />
            <ProjectLink locale={locale} variant="outline" className="flex-1 sm:flex-none" />
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="wrap py-[clamp(2.5rem,5vw,4.5rem)]">
          <WorkLanesPicker locale={locale} items={useCases.map((u) => ({ label: u.title[locale], steps: u.workflow[locale] }))} />
        </div>
      </section>

      <section className="border-t border-line bg-white">
        <div className="wrap section-y">
          <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1fr]">
            <h2 className="wide max-w-[20ch] text-section">{t.philosophy.title}</h2>
            <div className="max-w-[42rem] space-y-5 text-lead">{t.philosophy.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
          </div>
          <ul className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {t.philosophy.pillars.map((p, i) => (
              <li key={p.name} className="group relative flex items-center gap-6 sm:flex-col sm:items-start sm:gap-5">
                <StageDrawing stage={(i + 1) as 1 | 2 | 3 | 4} className="w-20 shrink-0 sm:w-28" />
                <div className="flex grow flex-col">
                  <h3 className="wide text-section">{p.name}</h3>
                  <p className="mt-2 mb-4 max-w-[20rem] text-muted">{p.text}</p>
                  <Link
                    href={pillarLinks[i].startsWith("#") ? pillarLinks[i] : localePath(locale, pillarLinks[i])}
                    className="mt-auto self-start py-1 font-semibold text-accent link-line after:absolute after:inset-0"
                  >
                    {p.link}
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="wrap section-y">
          <h2 className="wide text-section">{t.paths.title}</h2>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="flex flex-col rounded-sm bg-white p-7 sm:p-10">
              <h3 className="wide text-section">{t.paths.individual.title}</h3>
              <p className="mt-1 text-lead text-muted">{t.paths.individual.text}</p>
              <ul className="mt-7 mb-9">
                {t.paths.individual.items.map((x) => <li key={x} className="border-t border-line py-3.5 text-lead">{x}</li>)}
              </ul>
              <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3">
                <ButtonLink href={localePath(locale, "/learn")} variant="outline">{cta.guides[locale]}</ButtonLink>
                {showPrices && workshop?.price && (
                  <Link href={`${localePath(locale, "/services")}#individual`} className="py-2 link-line">
                    Workshop {servicesPage[locale].from.toLowerCase()} {formatVnd(workshop.price.from, locale)}
                  </Link>
                )}
              </div>
            </div>
            <div className="on-dark flex flex-col rounded-sm bg-ink p-7 text-white sm:p-10">
              <h3 className="wide text-section">{t.paths.business.title}</h3>
              <p className="mt-1 text-lead text-ink-muted">{t.paths.business.text}</p>
              <ul className="mt-7 mb-9">
                {t.paths.business.items.map((x) => <li key={x} className="border-t border-ink-line py-3.5 text-lead">{x}</li>)}
              </ul>
              <div className="mt-auto"><ButtonLink href={`${localePath(locale, "/services")}#business`} variant="light">{cta.solutions[locale]}</ButtonLink></div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white">
        <div className="wrap section-y">
          <h2 className="wide text-section">{t.cases.title}</h2>
          <p className="mt-4 max-w-[40rem] text-lead text-muted">{t.cases.intro}</p>
          <ul className="mt-14 border-b-2 border-ink">
            {useCases.map((u) => (
              <li key={u.slug} className="group relative border-t-2 border-ink py-9">
                <div className="grid gap-x-10 gap-y-6 lg:grid-cols-[1fr_2.6fr]">
                  <div className="flex items-start gap-6 lg:flex-col lg:justify-between">
                    <h3 className="wide text-item">
                      <Link
                        href={localePath(locale, `/apply/${u.slug}`)}
                        className="decoration-accent decoration-2 underline-offset-[0.25em] group-hover:underline after:absolute after:inset-0"
                      >
                        {u.title[locale]}
                      </Link>
                    </h3>
                    <IsoScene name={u.scene} className="ml-auto h-20 w-auto shrink-0 lg:ml-0 lg:h-24" />
                  </div>
                  <dl className="grid gap-x-10 gap-y-6 md:grid-cols-3">
                    {([["problem", u.problem], ["approach", u.approach], ["outcome", u.outcome]] as const).map(([key, value]) => (
                      <div key={key}>
                        <dt className="font-semibold">{t.cases[key]}</dt>
                        <dd className="mt-1.5 text-muted">{value[locale]}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-[44rem] text-base text-muted">{t.cases.note}</p>
        </div>
      </section>

      <section className="on-dark bg-ink text-white">
        <div className="wrap section-y">
          <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_1fr] lg:items-end">
            <h2 className="wide max-w-[16ch] text-title">{t.model.title}</h2>
            <p className="max-w-[42rem] text-lead text-ink-muted">{t.model.text}</p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {([[t.lanes.human, t.model.humanItems, "bg-white text-ink", "border-line"], [t.lanes.ai, t.model.aiItems, "bg-accent", "border-white/30"]] as const).map(([name, items, tone, line]) => (
              <div key={name} className={`rounded-sm p-7 sm:p-10 ${tone}`}>
                <h3 className="wide text-section">{name}</h3>
                <ul className="mt-6 text-lead">{items.map((x) => <li key={x} className={`border-t py-3 ${line}`}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
          <p lang="en" className="wide mt-12 flex flex-wrap justify-between gap-x-10 gap-y-2 text-item"><span>{site.model}</span><span>{site.support}</span></p>
        </div>
      </section>

      <section id="latest" className="wrap section-y">
        <h2 className="wide text-section">{t.latest.title}</h2>
        <p className="mt-4 mb-12 max-w-[38rem] text-lead text-muted">{t.latest.intro}</p>
        {articles.map((a) => <ArticleRow key={a.slug} article={a} locale={locale} />)}
        <Link href={localePath(locale, "/learn")} className="mt-2 inline-block py-2 font-semibold text-accent link-line">{t.latest.all}</Link>
      </section>

      <FinalCta locale={locale} />
    </>
  );
}
