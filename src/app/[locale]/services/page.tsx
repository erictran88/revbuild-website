import type { Metadata } from "next";
import { cta } from "@content/navigation";
import { nextPublicWorkshop, showPrices, visibleOffers, type Offer } from "@content/offers";
import { servicesPage } from "@content/pages/others";
import { ProjectLink, WorkshopLink } from "@/components/cta-links";
import { FinalCta } from "@/components/final-cta";
import { PageHeader } from "@/components/page-header";
import { formatDate, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { formatVnd } from "@/lib/money";
import { getLocale } from "@/lib/page";

export async function generateMetadata({ params }: PageProps<"/[locale]/services">): Promise<Metadata> {
  const locale = await getLocale(params);
  return pageMetadata({ locale, ...servicesPage[locale].seo, path: "/services", ogKey: "services" });
}

function Price({ offer, locale }: { offer: Offer; locale: Locale }) {
  const t = servicesPage[locale];
  if (!showPrices || !offer.price) return <p className="font-medium">{t.quoted}</p>;
  return (
    <p>
      {t.from} <span className="wide text-section whitespace-nowrap">{formatVnd(offer.price.from, locale)}</span> / {offer.price.unit[locale]}
    </p>
  );
}

function Deliverables({ offer, locale }: { offer: Offer; locale: Locale }) {
  return (
    <>
      <h4 className="font-semibold">{servicesPage[locale].includes}</h4>
      <ul className="mt-3">{offer.deliverables[locale].map((x) => <li key={x} className="border-t border-line py-3">{x}</li>)}</ul>
    </>
  );
}

export default async function ServicesPage({ params }: PageProps<"/[locale]/services">) {
  const locale = await getLocale(params);
  const t = servicesPage[locale];
  const individual = visibleOffers.filter((o) => o.audience === "individual");
  const business = visibleOffers.filter((o) => o.audience === "business");
  const featured = business.filter((o) => o.featured);
  const larger = business.filter((o) => !o.featured);

  return (
    <>
      <PageHeader title={t.headline} intro={t.intro} />

      {individual.length > 0 && (
        <section id="individual" className="border-t border-line bg-white">
          <div className="wrap py-[clamp(3.5rem,7vw,6rem)]">
            <h2 className="wide text-section">{t.individual.title}</h2>
            <p className="mt-2 text-lead text-muted">{t.individual.intro}</p>
            {individual.map((o) => (
              <article key={o.id} className="mt-10 grid gap-x-16 gap-y-10 rounded-sm bg-accent-tint p-7 sm:p-10 lg:grid-cols-2">
                <div>
                  <h3 className="wide text-section">{o.name[locale]}</h3>
                  <p className="mt-3 text-lead">{o.description[locale]}</p>
                  <div className="mt-7"><Price offer={o} locale={locale} /></div>
                  <WorkshopLink locale={locale} className="mt-7" />
                  <p className="mt-4 max-w-[30rem] text-base">
                    {nextPublicWorkshop
                      ? `${t.nextDate}: ${formatDate(nextPublicWorkshop.date, locale)}, ${nextPublicWorkshop.detail[locale]}`
                      : t.waitlist}
                  </p>
                </div>
                <div className="[&_li]:border-ink/20">
                  <h4 className="font-semibold">{t.fit}</h4>
                  <p className="mt-1 mb-7">{o.fit[locale]}</p>
                  <Deliverables offer={o} locale={locale} />
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <section id="business" className="border-t border-line">
        <div className="wrap section-y">
          <h2 className="wide text-section">{t.business.title}</h2>
          <p className="mt-2 text-lead text-muted">{t.business.intro}</p>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {featured.map((o) => (
              <article key={o.id} className="flex flex-col rounded-sm border-2 border-ink bg-white p-7 sm:p-10">
                <h3 className="wide text-section">{o.name[locale]}</h3>
                <p className="mt-3 text-lead">{o.description[locale]}</p>
                <p className="mt-5 mb-7"><span className="font-semibold">{t.fit}:</span> {o.fit[locale]}</p>
                <Deliverables offer={o} locale={locale} />
                <div className="mt-auto pt-8">
                  <Price offer={o} locale={locale} />
                  <ProjectLink locale={locale} type={o.inquiry} className="mt-5">
                    {cta.project[locale]}<span className="sr-only">: {o.name[locale]}</span>
                  </ProjectLink>
                </div>
              </article>
            ))}
          </div>

          {larger.length > 0 && (
            <>
              <h3 className="wide mt-16 text-item">{t.larger}</h3>
              <ul className="mt-5">
                {larger.map((o) => (
                  <li key={o.id} className="grid gap-x-12 gap-y-5 border-t border-line py-8 lg:grid-cols-[1fr_1.2fr_auto]">
                    <div>
                      <h4 className="wide text-item">{o.name[locale]}</h4>
                      <p className="mt-2 text-muted">{o.description[locale]}</p>
                    </div>
                    <ul className="list-[square] space-y-1.5 pl-5">{o.deliverables[locale].map((x) => <li key={x}>{x}</li>)}</ul>
                    <ProjectLink locale={locale} type={o.inquiry} variant="outline" className="self-start justify-self-start">
                      {cta.project[locale]}<span className="sr-only">: {o.name[locale]}</span>
                    </ProjectLink>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>

      <section className="on-dark bg-ink text-white">
        <div className="wrap section-y grid gap-x-16 gap-y-10 lg:grid-cols-[5fr_7fr]">
          <div>
            <h2 className="wide text-section">{t.solo.title}</h2>
            <p className="mt-4 text-lead text-ink-muted">{t.solo.intro}</p>
          </div>
          <dl>
            {t.solo.items.map((x) => (
              <div key={x.q} className="border-t border-ink-line py-6 first:border-0 first:pt-0">
                <dt className="text-lead font-semibold">{x.q}</dt>
                <dd className="mt-2 text-ink-muted">{x.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <FinalCta locale={locale} kind="project" />
    </>
  );
}
