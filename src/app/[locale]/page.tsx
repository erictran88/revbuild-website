import type { Metadata } from "next";
import Image from "next/image";
import { contactInfo } from "@content/contact";
import { founder } from "@content/founder";
import { cta } from "@content/navigation";
import { nextPublicWorkshop, showPrices, visibleOffers } from "@content/offers";
import { phases, projects, weeks, type IconName } from "@content/roadmap";
import { buttonClass } from "@/components/button";
import { ProjectLink } from "@/components/cta-links";
import { Icon, WeekIcon, type LineIcon } from "@/components/icons";
import { PromptLibrary, PromptProvider } from "@/components/prompts";
import { Roadmap } from "@/components/roadmap";
import { ContactDetails } from "@/components/site-footer";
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

const offerIcons: Record<string, LineIcon> = { "public-workshop": "user", "corporate-workshop": "team", "ai-workflow-starter": "flow", "ai-business-workflow": "operations", "custom-ai-project": "gear" };

/** Cover of each week in the "pick one" row. */
const covers: Record<IconName, string> = {
  chat: "from-[#0d1b6b] to-[#2f55ff]",
  search: "from-[#4a1f00] to-[#c96a0a]",
  calendar: "from-[#022c1c] to-[#0f8a58]",
  mail: "from-[#4d0a06] to-[#cf3a2b]",
  pen: "from-[#280a57] to-[#7d3bd6]",
  chip: "from-[#0b0d12] to-[#3a4358]",
};

type HeadingProps = { label: string; lead: string; accent: string; text: string; center?: boolean };

function SectionHeading({ label, lead, accent, text, center }: HeadingProps) {
  return (
    <div className={center ? "mx-auto max-w-[46rem] text-center" : "max-w-[36rem]"}>
      <p className={`flex items-center gap-2 text-sm font-semibold text-accent ${center ? "justify-center" : ""}`}>
        <span className="size-2 rounded-[2px] bg-accent" />{label}
      </p>
      <h2 className="wide mt-3 text-section">{lead} <span className="inline-block text-accent">{accent}</span></h2>
      <p className="mt-4 text-lead text-muted">{text}</p>
    </div>
  );
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = await getLocale(params);
  const t = homeFor(locale);
  const price = priceOf("public-workshop", locale);
  const date = nextPublicWorkshop ? `${formatDate(nextPublicWorkshop.date, locale)}, ${nextPublicWorkshop.detail[locale]}` : t.register.dateLater;

  const photo = (size: string) =>
    founder.photo ? (
      <Image src={founder.photo} alt="" width={160} height={160} className={`${size} rounded-sm object-cover`} />
    ) : (
      <span aria-hidden="true" className={`${size} grid shrink-0 place-items-center rounded-sm bg-accent text-xl font-semibold text-white`}>ET</span>
    );

  return (
    // The homepage is written in Vietnamese only, see content/pages/home.ts
    <div lang="vi">
      <PromptProvider>
        <section className="glow relative -mt-18 pt-18">
          <div className="wrap relative pt-[clamp(3rem,6vw,4.75rem)] pb-[clamp(3rem,6vw,5rem)] text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 text-sm font-medium text-muted shadow-card">
              <span className="size-2 rounded-[2px] bg-accent" />{t.hero.badge}
            </p>
            <h1 className="wide mx-auto mt-6 max-w-[58rem] text-display">{t.hero.lead} <span className="inline-block text-accent">{t.hero.accent}</span></h1>
            <p className="mx-auto mt-5 max-w-[35rem] text-lead text-muted">{t.hero.text}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a href="#lo-trinh" className={buttonClass("primary", "gap-2")}>{t.hero.primary} <Icon name="arrow" /></a>
              <a href="#mau-ai" className={buttonClass("outline")}>{t.hero.secondary}</a>
            </div>

            <div className="mt-13 rounded-lg border border-line bg-white p-4 shadow-float sm:p-5.5">
              <ol className="hidden grid-cols-3 gap-3 lg:grid">
                {phases.map((p, i) => (
                  <li key={p} className="rounded-full bg-paper py-1.5 text-sm text-soft"><b className="font-semibold text-accent">{t.plan.phase} {i + 1}</b>&ensp;{p}</li>
                ))}
              </ol>
              <ol className="grid grid-cols-2 gap-x-2 gap-y-7 py-4 min-[22rem]:grid-cols-3 lg:grid-cols-6 lg:pt-8 lg:pb-5">
                {weeks.map((w, i) => (
                  <li key={w.tab} className="relative">
                    {i > 0 && <span aria-hidden="true" className="dots absolute top-[2.125rem] right-[calc(50%+2.5rem)] left-[calc(-50%+2.25rem)] hidden text-accent lg:block" />}
                    <a href={`#tuan-${i + 1}`} className="group block rounded-sm">
                      <span className="mx-auto grid size-18 place-items-center rounded-[1.125rem] border border-line bg-white shadow-card transition group-hover:-translate-y-1 group-hover:border-accent"><WeekIcon name={w.icon} /></span>
                      <span className="mt-4 block text-sm font-semibold text-accent">{t.plan.week} {i + 1}</span>
                      <span className="block font-semibold">{w.tab}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>

            <dl className="mx-auto mt-10 grid max-w-[56rem] grid-cols-2 gap-y-6 sm:grid-cols-4 sm:divide-x sm:divide-line">
              {t.hero.stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse justify-end px-3">
                  <dt className="text-[0.9375rem] text-soft">{s.label}</dt>
                  <dd className="wide text-[1.75rem] leading-tight">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="lo-trinh" className="border-y border-line bg-band">
          <div className="wrap section-y">
            <div className="flex flex-wrap items-end justify-between gap-8">
              <SectionHeading {...t.plan} />
              <div className="flex w-full items-center gap-4 rounded-[1.25rem] border border-line bg-white p-3 pr-6 shadow-card sm:w-auto">
                {photo("size-20")}
                <div>
                  <p className="text-sm font-semibold text-accent">{t.plan.author.label}</p>
                  <p className="font-semibold">{t.plan.author.name}</p>
                  <p className="text-[0.9375rem] leading-snug text-soft">{t.plan.author.text}</p>
                </div>
              </div>
            </div>
            <Roadmap
              workshop={
                <a href="#giu-cho" data-event="workshop_cta_click" className="group flex items-center gap-3 rounded-sm border border-line p-2.5 pr-4 transition-colors hover:border-accent">
                  <span className="grid size-13 shrink-0 place-items-center rounded-[0.625rem] bg-linear-140 from-[#0d1b6b] to-[#2f55ff] text-white"><Icon name="user" className="size-6" /></span>
                  <span className="grow">
                    <span className="block leading-snug font-semibold">{t.plan.learnTitle}</span>
                    <span className="block text-sm text-soft">{t.plan.learnText}</span>
                  </span>
                  <span className="text-accent"><Icon name="open" /></span>
                </a>
              }
            />
          </div>
        </section>

        <section id="thuc-hanh">
          <div className="wrap section-y">
            <SectionHeading {...t.projects} center />
            <ul className="mt-11 grid gap-5 lg:grid-cols-3">
              {projects.map((p) => (
                <li key={p.name} className="flex flex-col rounded-lg border border-line bg-white p-6 shadow-card">
                  <div className="flex items-start gap-4 pb-5">
                    <span className="grid size-12 shrink-0 place-items-center rounded-sm bg-accent-tint text-accent"><Icon name={p.icon} className="size-6" /></span>
                    <div><h3 className="text-xl leading-tight font-semibold tracking-tight">{p.name}</h3><p className="mt-1 text-[0.9375rem] text-muted">{p.text}</p></div>
                  </div>
                  <ol className="mb-6">
                    {p.levels.map((l, i) => (
                      <li key={l.title} className="border-t border-line py-4">
                        <p className="label flex items-center gap-2">
                          <span aria-hidden="true" className="flex gap-0.5">{[0, 1, 2].map((n) => <span key={n} className={`h-2 w-2.5 rounded-[2px] ${n <= i ? "bg-accent" : "bg-line"}`} />)}</span>
                          {t.projects.levels[i]}
                        </p>
                        <p className="mt-1.5 font-semibold">{l.title}</p>
                        <p className="mt-2 flex flex-wrap gap-1.5">{l.tools.map((tool) => <span key={tool} className="rounded-full border border-line px-2.5 py-0.5 text-sm text-muted">{tool}</span>)}</p>
                      </li>
                    ))}
                  </ol>
                  <a href={`#tuan-${p.week}`} className="mt-auto flex items-center gap-3.5 rounded-sm border border-line bg-paper p-3 transition-colors hover:border-accent">
                    <span className="grid size-11 shrink-0 place-items-center rounded-[0.625rem] border border-line bg-white"><WeekIcon name={weeks[p.week - 1].icon} className="size-7" /></span>
                    <span className="grow"><span className="label block">{t.projects.start}</span><span className="block leading-snug font-semibold">{t.plan.week} {p.week}, {weeks[p.week - 1].tab.toLowerCase()}</span></span>
                    <span className="text-accent"><Icon name="open" /></span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-center text-muted">
              {t.projects.note} <ProjectLinkInline locale={locale} />
            </p>
          </div>
        </section>

        <section id="mau-ai" className="border-y border-line bg-band">
          <div className="wrap section-y">
            <SectionHeading {...t.prompts} center />
            <PromptLibrary />
          </div>
        </section>
      </PromptProvider>

      <section id="workshop">
        <div className="wrap section-y">
          <SectionHeading {...t.offers} center />
          <div className="mt-11 grid overflow-hidden rounded-lg border border-line bg-white shadow-float lg:grid-cols-[1.35fr_1fr]">
            <div className="p-5 sm:p-8">
              <p className="label">{t.offers.listTitle}</p>
              <ul className="mt-3">
                {visibleOffers.map((o) => {
                  const p = priceOf(o.id, locale);
                  return (
                    <li key={o.id} className="flex items-start gap-4 py-3">
                      <span className="grid size-13 shrink-0 place-items-center rounded-sm bg-linear-140 from-[#0d1b6b] to-[#2f55ff] text-white"><Icon name={offerIcons[o.id] ?? "flow"} className="size-6" /></span>
                      <div className="grow">
                        <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span className="font-semibold">{o.name[locale]}</span>
                          <span className={`rounded-full border px-2.5 py-0.5 text-sm font-medium ${o.audience === "individual" ? "border-accent bg-accent text-white" : "border-line bg-paper text-muted"}`}>{t.offers.badges[o.id]}</span>
                        </p>
                        <p className="mt-0.5 text-[0.9375rem] leading-snug text-muted">{o.description[locale]}</p>
                        <p className="mt-1 text-[0.9375rem] font-medium text-accent">{p ? `${o.audience === "business" ? `${t.offers.from} ` : ""}${p.amount} / ${p.unit}` : t.offers.quoted}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="flex flex-col items-start justify-center border-t border-line bg-linear-160 from-accent-tint to-white p-6 sm:p-9 lg:border-t-0 lg:border-l">
              <p className="label">{t.offers.panelTitle}</p>
              {price && <p className="wide mt-3 text-[clamp(2.25rem,4vw,3rem)] leading-tight tabular-nums">{price.amount}<span className="text-lg font-normal tracking-normal text-muted"> / {price.unit}</span></p>}
              <p className="mt-3 text-muted">{t.offers.panelText}</p>
              <p className="mt-3 font-medium text-accent">{date}</p>
              <a href="#giu-cho" data-event="workshop_cta_click" className={buttonClass("primary", "mt-7 w-full gap-2 sm:w-auto")}>{cta.register[locale]} <Icon name="arrow" /></a>
              <ProjectLink locale={locale} type="corporate-workshop" variant="outline" className="mt-3 w-full sm:w-auto">{cta.project[locale]}</ProjectLink>
            </div>
          </div>

          <p className="label mt-12 text-center">{t.offers.pickOne}</p>
          <div className="scroller -mx-5 mt-3 px-5 py-2 sm:-mx-8 sm:px-8">
            <ul className="grid w-max grid-cols-6 gap-3.5 lg:w-auto">
              {weeks.map((w, i) => (
                <li key={w.tab} className="w-40 lg:w-auto">
                  <a href={`#tuan-${i + 1}`} className="group block text-center">
                    <span className={`relative flex aspect-square flex-col overflow-hidden rounded-[1.25rem] bg-linear-140 p-3.5 text-left text-white transition group-hover:-translate-y-1 group-hover:shadow-float ${covers[w.icon]}`}>
                      <span className="self-start rounded-[0.375rem] bg-white px-2 py-0.5 text-[0.8125rem] font-semibold text-ink">{t.plan.week} {i + 1}</span>
                      <span className="mt-2.5 text-[1.0625rem] leading-tight font-semibold">{w.title}</span>
                      <span className="absolute -right-2 -bottom-2 grid size-18 rotate-[-8deg] place-items-center rounded-[1.125rem] bg-white shadow-float"><WeekIcon name={w.icon} /></span>
                    </span>
                    <span className="mt-2.5 block font-semibold">{w.tab}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="giu-cho" className="border-t border-line bg-band">
        <div className="wrap grid items-center gap-x-14 gap-y-10 section-y lg:grid-cols-[1.05fr_1fr]">
          <div>
            <SectionHeading {...t.register} />
            <ol className="mt-8 space-y-5">
              {t.register.steps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-[0.625rem] bg-white font-semibold text-accent">{i + 1}</span>
                  <div><p className="font-semibold">{s.title}</p><p className="text-[0.9375rem] text-muted">{s.text}</p></div>
                </li>
              ))}
            </ol>
            {(contactInfo.email || contactInfo.phone) && <div className="mt-8 border-t border-line pt-4"><ContactDetails locale={locale} /></div>}
          </div>
          <div className="rounded-lg border border-line bg-white p-5 shadow-float sm:p-8">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-1 border-b border-line pb-5">
              <div><h3 className="text-xl font-semibold tracking-tight">{t.register.formTitle}</h3><p className="text-[0.9375rem] text-muted">{date}</p></div>
              {price && <p className="text-xl font-semibold tabular-nums">{price.amount}</p>}
            </div>
            <WorkshopForm locale={locale} hasDate={Boolean(nextPublicWorkshop)} />
          </div>
        </div>
      </section>
    </div>
  );
}

function ProjectLinkInline({ locale }: { locale: Locale }) {
  return <a href={`/${locale}/contact`} className="font-semibold text-accent link-line">{cta.ask[locale]}</a>;
}
