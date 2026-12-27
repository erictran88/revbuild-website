import type { Metadata } from "next";
import Image from "next/image";
import { founder } from "@content/founder";
import { cta } from "@content/navigation";
import { nextPublicWorkshop, showPrices, visibleOffers } from "@content/offers";
import { weeks } from "@content/roadmap";
import { useCases } from "@content/use-cases";
import { buttonClass } from "@/components/button";
import { Climb, WeekBlock } from "@/components/climb";
import { ProjectLink } from "@/components/cta-links";
import { Split } from "@/components/split";
import { Weeks } from "@/components/weeks";
import { WorkshopForm } from "@/components/workshop-form";
import { homeFor } from "@/lib/home";
import { formatDate, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { formatVnd } from "@/lib/money";
import { getLocale } from "@/lib/page";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const locale = await getLocale(params);
  return pageMetadata({ locale, ...homeFor(locale).seo, path: "/", ogKey: "home" });
}

/** Amount and unit of an offer, or null when its price is hidden in content/offers.ts */
function priceOf(id: string, locale: Locale) {
  const price = visibleOffers.find((o) => o.id === id)?.price;
  return showPrices && price ? { amount: formatVnd(price.from, locale), unit: price.unit[locale] } : null;
}

const jobs = useCases.map((u) => ({ title: u.title.vi, steps: u.workflow.vi }));

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = await getLocale(params);
  const t = homeFor(locale);
  const price = priceOf("public-workshop", locale);
  const date = nextPublicWorkshop ? `${formatDate(nextPublicWorkshop.date, locale)}, ${nextPublicWorkshop.detail[locale]}` : t.register.dateLater;

  return (
    // The homepage is written in Vietnamese only, see content/pages/home.ts
    <div lang="vi">
      <section className="hero -mt-18 overflow-hidden bg-bright pt-18">
        <div className="wrap relative">
          <div className="hero-copy">
            <h1 className="wide text-display">{t.hero.title}</h1>
            <p className="mt-5 max-w-[30rem] text-lead">{t.hero.text}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#tuan-1" className={buttonClass("primary")}>{t.hero.primary}</a>
              <a href="#giu-cho" data-event="workshop_cta_click" className={buttonClass("line")}>{t.hero.secondary}</a>
            </div>
          </div>
          <Climb weekLabel={t.weeks.week} />
        </div>
      </section>

      <section id="lo-trinh">
        <div className="wrap section-y">
          <div className="grid items-end gap-x-16 gap-y-4 lg:grid-cols-2">
            <h2 className="wide text-section">{t.weeks.title}</h2>
            <p className="max-w-[34rem] text-lead text-muted">{t.weeks.text}</p>
          </div>
          <Weeks pictures={weeks.map((w, i) => <WeekBlock key={w.tab} week={i} className="w-full" />)} />
        </div>
      </section>

      <section id="nguoi-va-ai" className="on-dark bg-accent text-white">
        <div className="wrap section-y">
          <h2 className="wide max-w-[18ch] text-section">{t.split.title}</h2>
          <p className="mt-4 text-lead">{t.split.text}</p>
          <Split jobs={jobs} />
        </div>
      </section>

      <section id="giu-cho" className="bg-coral">
        <div className="wrap grid items-center gap-x-16 gap-y-10 section-y lg:grid-cols-[1.15fr_1fr]">
          <div>
            <h2 className="wide text-section">{t.register.title}</h2>
            <p className="mt-5 max-w-[34rem] text-lead">{t.register.text}</p>
            {price && <p className="mt-9 flex flex-wrap items-baseline gap-x-3 text-lead"><span className="wide text-[clamp(3rem,7vw,5.5rem)] leading-none tabular-nums">{price.amount}</span> / {price.unit}</p>}
            <div className="mt-8 flex max-w-[34rem] items-center gap-4 border-t-2 border-ink pt-5">
              {founder.photo && <Image src={founder.photo} alt="" width={160} height={160} className="size-20 shrink-0 rounded-sm object-cover" />}
              <div><p className="font-semibold">{t.register.host}</p><p>{date}</p></div>
            </div>
          </div>
          <div className="rounded-lg bg-white p-5 sm:p-8"><WorkshopForm locale={locale} hasDate={Boolean(nextPublicWorkshop)} /></div>
        </div>
      </section>

      <section id="doanh-nghiep">
        <div className="wrap section-y">
          <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[1fr_auto]">
            <div>
              <h2 className="wide text-section">{t.business.title}</h2>
              <p className="mt-4 max-w-[38rem] text-lead text-muted">{t.business.text}</p>
            </div>
            <ProjectLink locale={locale} type="corporate-workshop">{cta.project[locale]}</ProjectLink>
          </div>
          <ul className="mt-10 border-t-2 border-ink">
            {visibleOffers.filter((o) => o.audience === "business").map((o) => {
              const p = priceOf(o.id, locale);
              return (
                <li key={o.id} className="grid gap-x-10 gap-y-2 border-b border-line py-6 md:grid-cols-[1fr_1.7fr_auto] md:items-baseline">
                  <h3 className="wide text-item leading-tight">{o.name[locale]}</h3>
                  <p className="text-muted">{o.description[locale]}</p>
                  <p className="font-semibold md:w-44 md:text-right">{p ? `${t.business.from} ${p.amount} / ${p.unit}` : t.business.quoted}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}
