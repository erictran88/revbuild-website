import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { founder } from "@content/founder";
import { tasks } from "@content/tasks";
import { leads, marketing, pipeline, workflowsUi } from "@content/workflows";
import { Accented } from "@/components/accented";
import { Areas } from "@/components/areas";
import { Bento } from "@/components/bento";
import { buttonClass, ButtonLink } from "@/components/button";
import { Finder } from "@/components/finder";
import { ClosingBand } from "@/components/final-cta";
import { Library } from "@/components/library";
import { Questions } from "@/components/questions";
import { LeadScreen, MarketingScreen, PipelineScreen } from "@/components/screens";
import { Workflow } from "@/components/workflow";
import { getArticles } from "@/lib/articles";
import { homeFor } from "@/lib/home";
import { localePath } from "@/lib/i18n";
import { getLibrary } from "@/lib/library";
import { pageMetadata } from "@/lib/metadata";
import { getLocale } from "@/lib/page";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const locale = await getLocale(params);
  return pageMetadata({ locale, ...homeFor(locale).seo, path: "/", ogKey: "home" });
}

/** The tabs under the headline: the words of each area, its picture and the prompt to try. */
const areas = [
  { id: "marketing", area: marketing, screen: <MarketingScreen /> },
  { id: "quan-ly-lead", area: leads, screen: <LeadScreen /> },
  { id: "sales-pipeline", area: pipeline, screen: <PipelineScreen /> },
].map(({ id, area: { name, title, job, steps, alt, task }, screen }) => ({
  id,
  name,
  panel: <Workflow id={id} title={title} job={job} steps={steps} alt={alt} prompt={{ id: task, title: tasks.find((x) => x.id === task)!.title }}>{screen}</Workflow>,
}));

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = await getLocale(params);
  const t = homeFor(locale);
  const articles = Object.fromEntries(getArticles(locale).map((a) => [a.key, { title: a.title, href: localePath(locale, `/learn/${a.slug}`) }]));

  const place = (id: string) => (t.library.first.includes(id) ? t.library.first.indexOf(id) : t.library.first.length);
  const library = getLibrary(locale).sort((a, b) => place(a.id) - place(b.id));

  return (
    // The homepage is written in Vietnamese only, see content/pages/home.ts
    <div lang="vi">
      <section className="hero-glow">
        <div className="wrap pt-[clamp(2rem,3vw,2.5rem)] pb-[clamp(3.5rem,6vw,5.5rem)]">
          <div className="text-center">
            <p lang="en" className="inline-block rounded-full border border-line bg-white px-4 py-1.5 text-base font-semibold text-muted">{t.hero.eyebrow}</p>
            <h1 className="wide mx-auto mt-5 max-w-[20ch] text-display"><Accented text={t.hero.title} part={t.hero.accent} /></h1>
            <p className="mx-auto mt-5 max-w-[46rem] text-lead">{t.hero.text}</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <ButtonLink href={localePath(locale, "/contact")} data-event="consult_cta_click">{t.closing.button}</ButtonLink>
              <a href="#chon-van-de" className={buttonClass("line")}>{t.closing.tryFirst}</a>
            </div>
          </div>
          <h2 className="sr-only">{workflowsUi.title}</h2>
          <Areas label={workflowsUi.title} items={areas} />
        </div>
      </section>

      <section className="bg-white">
        <div className="wrap section-y">
          <div className="field"><Finder locale={locale} articles={articles} /></div>
          <p className="mt-5 text-center text-muted">{t.hero.note}</p>
        </div>
      </section>

      <Bento
        id="dich-vu"
        title={t.work.title}
        text={t.work.text}
        items={t.work.parts.map((p) => ({
          title: p.title,
          body: (["pain", "work", "get"] as const).map((k) => <p key={k} className="mt-4"><span className="block text-sm font-semibold text-green">{t.work.labels[k]}</span>{p[k]}</p>),
        }))}
      >
        <ButtonLink href={localePath(locale, "/business")} variant="light">{t.work.button}</ButtonLink>
      </Bento>

      <section id="eric" className="bg-white">
        <div className="wrap section-y grid items-center gap-x-16 gap-y-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            {founder.photo && <Image src={founder.photo} alt={founder.name} width={240} height={240} className="mb-6 size-28 rounded-sm object-cover" />}
            <h2 className="wide text-section">{t.founder.title}</h2>
            <div className="mt-5 max-w-[36rem] space-y-4 text-lead">{t.founder.text.map((p) => <p key={p}>{p}</p>)}</div>
          </div>
          <div className="card p-6 sm:p-9">
            <h3 className="wide text-2xl">{t.founder.callTitle}</h3>
            <ol className="steps mt-6 gap-y-5">
              {t.founder.steps.map((x) => <li key={x.title} className="flex gap-4"><p><strong className="block font-semibold">{x.title}</strong>{x.text}</p></li>)}
            </ol>
            <Link href={localePath(locale, "/contact")} data-event="consult_cta_click" className={buttonClass("primary", "mt-7")}>{t.founder.button}</Link>
          </div>
        </div>
      </section>

      <section id="thu-vien">
        <div className="wrap section-y">
          <h2 className="wide text-center text-section">{t.library.title}</h2>
          <p className="mx-auto mt-4 mb-8 max-w-[42rem] text-center text-lead text-muted">{t.library.text}</p>
          <Library items={library} locale={locale} short />
          <div className="mt-9 text-center"><ButtonLink href={localePath(locale, "/learn")} variant="line">{t.library.all}</ButtonLink></div>
        </div>
      </section>

      <Questions {...t.questions} className="bg-white" />

      <ClosingBand title={t.closing.title} text={t.closing.text}>
        <ButtonLink href={localePath(locale, "/contact")} data-event="consult_cta_click" >{t.closing.button}</ButtonLink>
        <a href="#chon-van-de" className={buttonClass("line")}>{t.closing.tryFirst}</a>
      </ClosingBand>
    </div>
  );
}
