import type { Metadata } from "next";
import Image from "next/image";
import { founder } from "@content/founder";
import { cta } from "@content/navigation";
import { nextPublicWorkshop, offers, showPrices } from "@content/offers";
import { home } from "@content/pages/home";
import { ButtonLink } from "@/components/button";
import { CopyPrompt } from "@/components/copy-prompt";
import { ProjectLink } from "@/components/cta-links";
import { FollowUpExample } from "@/components/follow-up-example";
import { RegisterBar } from "@/components/register-bar";
import { WorkshopForm } from "@/components/workshop-form";
import { formatDate, localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { formatVnd } from "@/lib/money";
import { getLocale } from "@/lib/page";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const locale = await getLocale(params);
  return pageMetadata({ locale, ...home[locale].seo, path: "/", ogKey: "home" });
}

/** Amount and unit of an offer, or null when its price is hidden in content/offers.ts */
function priceOf(id: string, locale: Locale) {
  const price = offers.find((o) => o.id === id && !o.hidden)?.price;
  return showPrices && price ? { amount: formatVnd(price.from, locale), unit: price.unit[locale] } : null;
}

function RegisterLink({ locale, className }: { locale: Locale; className?: string }) {
  return (
    <ButtonLink href={localePath(locale, "/#register")} data-event="workshop_cta_click" variant="light" className={className}>
      {cta.register[locale]}
    </ButtonLink>
  );
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = await getLocale(params);
  const t = home[locale];
  const price = priceOf("public-workshop", locale);
  const companyPrice = priceOf("corporate-workshop", locale);
  const date = nextPublicWorkshop && formatDate(nextPublicWorkshop.date, locale);
  const { pick, prepare } = t.tasks;

  return (
    <div className="bg-white">
      <section className="on-dark bg-accent text-white">
        <div className="wrap grid items-start gap-x-[clamp(2rem,5vw,5rem)] gap-y-10 pt-[clamp(2.5rem,5vw,4.5rem)] lg:grid-cols-[1fr_1.08fr]">
          <div className="lg:pt-12 lg:pb-10">
            <h1 className="wide text-[clamp(1.9rem,9.6vw,4rem)] leading-[1.14] tracking-[-0.02em] lg:text-[clamp(2.1rem,4.4vw,4rem)]">
              {t.hero.headline.map((line) => <span key={line} className="block">{line} </span>)}
            </h1>
            <p className="mt-6 max-w-[32em] text-lead">{t.hero.intro}</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3.5">
              {price && (
                <p className="w-full sm:order-1 sm:w-auto">
                  <span className="wide text-[1.75rem] leading-tight tracking-[-0.02em]">{price.amount}</span> / {price.unit}
                </p>
              )}
              <div data-hides-bar="" className="w-full sm:w-auto"><RegisterLink locale={locale} className="w-full" /></div>
            </div>
            <p className="mt-5">{nextPublicWorkshop ? `${date}, ${nextPublicWorkshop.detail[locale]}` : t.noDate.hero}</p>
          </div>
          <FollowUpExample locale={locale} />
        </div>
      </section>

      <section id="workshop" className="pt-[clamp(7.5rem,11vw,11rem)] pb-[clamp(4rem,8vw,7.5rem)]">
        <div className="wrap">
          <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[1.2fr_1fr]">
            <h2 className="wide text-section">{t.tasks.title}</h2>
            <p>{t.tasks.intro}</p>
          </div>
          <div className="mt-[clamp(2.25rem,4vw,3.5rem)] grid gap-6 lg:grid-cols-[1.25fr_1fr]">
            <article className="flex flex-col rounded-sm bg-accent-tint p-5 sm:p-8">
              <h3 className="wide text-item">{pick.title}</h3>
              <p className="mt-2">{pick.text}</p>
              <ul className="marked mt-6 grow divide-y divide-line rounded-sm bg-white px-5 py-1.5">
                {pick.rows.map((r) => (
                  <li key={r.company} className="grid items-center gap-x-4 gap-y-1 py-3.5 sm:grid-cols-[1fr_auto]">
                    <div>
                      <p className="font-bold">{r.company}</p>
                      {r.verdict === "no" ? <del>{r.reason}</del> : <p className="text-accent">{r.reason}</p>}
                    </div>
                    <p className={`pen relative justify-self-start py-1 whitespace-nowrap ${r.verdict === "first" ? "px-3" : "sm:px-3"}`}>
                      {r.decision}
                      {r.verdict === "first" && (
                        <svg viewBox="0 0 100 40" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="absolute -inset-x-1 -inset-y-1.5 h-[calc(100%+0.75rem)] w-[calc(100%+0.5rem)] overflow-visible">
                          <path vectorEffect="non-scaling-stroke" d="M62 3C30-1 4 7 3 21c-1 13 26 17 52 16 26-1 43-8 42-19C96 7 72 2 40 5" />
                        </svg>
                      )}
                    </p>
                  </li>
                ))}
              </ul>
            </article>
            <article className="flex flex-col rounded-sm bg-accent-tint p-5 sm:p-8">
              <h3 className="wide text-item">{prepare.title}</h3>
              <p className="mt-2">{prepare.text}</p>
              <ul className="marked mt-6 grow divide-y divide-line rounded-sm bg-white px-5 py-1.5 *:py-3">
                {prepare.keep.map((q) => <li key={q} className="text-accent">{q}</li>)}
                <li><del>{prepare.cut}</del></li>
                <li className="pen">{prepare.add}</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="on-dark bg-ink text-white">
        <div className="wrap grid items-center gap-x-[clamp(2rem,6vw,6rem)] gap-y-10 py-[clamp(4rem,8vw,7.5rem)] lg:grid-cols-[1fr_1.15fr]">
          <div>
            <h2 className="wide text-section">{t.takeaway.title}</h2>
            <ul className="mt-8 text-lg">
              {t.takeaway.items.map((item) => <li key={item} className="border-t border-ink-line py-4">{item}</li>)}
            </ul>
          </div>
          <CopyPrompt locale={locale} />
        </div>
      </section>

      <section id="eric">
        <div className={`wrap grid gap-x-[clamp(2rem,6vw,6rem)] gap-y-8 py-[clamp(4rem,8vw,7.5rem)] ${founder.photo ? "items-center lg:grid-cols-[5fr_7fr]" : "lg:grid-cols-2"}`}>
          {founder.photo && <Image src={founder.photo} alt={t.instructor.photoAlt} width={800} height={1000} className="aspect-4/5 w-full rounded-sm object-cover" />}
          <div className={founder.photo ? "" : "contents"}>
            <h2 className="wide text-section">{t.instructor.title}</h2>
            <div className={`max-w-[34em] space-y-5 text-lg ${founder.photo ? "mt-6" : ""}`}>{t.instructor.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <dl className="wrap grid gap-x-12 gap-y-8 py-[clamp(4rem,7vw,6rem)] lg:grid-cols-3">
          {t.questions.map(({ q, a }) => (
            <div key={q}>
              <dt className="wide text-item">{q}</dt>
              <dd className="mt-2.5 text-muted">{a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="register" data-hides-bar="" className="on-dark bg-accent text-white">
        <div className="wrap grid items-start gap-x-[clamp(2rem,6vw,6rem)] gap-y-10 py-[clamp(4rem,8vw,7.5rem)] lg:grid-cols-2">
          <div>
            <h2 className="wide text-section">{t.register.title}</h2>
            <dl className="mt-9 *:flex *:justify-between *:gap-4 *:border-t *:border-white/40 *:py-3.5 [&_dd]:text-right [&_dd]:font-bold">
              {price && <div><dt>{t.register.price}</dt><dd>{price.amount} / {price.unit}</dd></div>}
              <div><dt>{t.register.date}</dt><dd>{date ?? t.register.dateLater}</dd></div>
              {nextPublicWorkshop && <div><dt>{t.register.place}</dt><dd>{nextPublicWorkshop.detail[locale]}</dd></div>}
            </dl>
          </div>
          <WorkshopForm locale={locale} hasDate={Boolean(nextPublicWorkshop)} />
        </div>
      </section>

      <section id="business">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-12 gap-y-6 py-[clamp(3rem,5vw,4.5rem)]">
          <div>
            <h2 className="wide text-section">{t.business.title}</h2>
            <p className="mt-2 text-lg text-muted">
              {companyPrice && `${t.business.from} ${companyPrice.amount} / ${companyPrice.unit}. `}{t.business.text}
            </p>
          </div>
          <ProjectLink locale={locale} type="corporate-workshop" variant="outline">{t.business.link}</ProjectLink>
        </div>
      </section>

      <RegisterBar>
        <p className="leading-snug">
          {price && <b className="block text-lg">{price.amount}</b>}
          <span className="text-[0.9375rem]">{date ?? t.noDate.bar}</span>
        </p>
        <RegisterLink locale={locale} />
      </RegisterBar>
    </div>
  );
}
