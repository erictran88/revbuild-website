import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { founder } from "@content/founder";
import { tasks } from "@content/tasks";
import { leads, marketing, pipeline, workflowsUi } from "@content/workflows";
import { Accented } from "@/components/accented";
import { buttonClass, ButtonLink } from "@/components/button";
import { Finder } from "@/components/finder";
import { ClosingBand } from "@/components/final-cta";
import { Library } from "@/components/library";
import { Questions } from "@/components/questions";
import { Scene } from "@/components/scene";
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

/** Everything but the picture, with the name of the prompt to try. */
const words = ({ name, title, job, steps, alt, task }: Omit<typeof marketing, "screen">) => ({ name, title, job, steps, alt, prompt: { id: task, title: tasks.find((x) => x.id === task)!.title } });

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = await getLocale(params);
  const t = homeFor(locale);
  const articles = Object.fromEntries(getArticles(locale).map((a) => [a.key, { title: a.title, href: localePath(locale, `/learn/${a.slug}`) }]));

  const place = (id: string) => (t.library.first.includes(id) ? t.library.first.indexOf(id) : t.library.first.length);
  const library = getLibrary(locale).sort((a, b) => place(a.id) - place(b.id));

  return (
    // The homepage is written in Vietnamese only, see content/pages/home.ts
    <div lang="vi">
      <section className="glow overflow-hidden">
        <div className="wrap pb-[clamp(3rem,5vw,4.5rem)]">
          <div className="hero">
            <div>
              <p lang="en" className="mb-2 font-semibold text-muted">{t.hero.eyebrow}</p>
              <h1 className="wide text-display"><Accented text={t.hero.title} part={t.hero.accent} /></h1>
              <p className="mt-5 max-w-[33rem] text-lead">{t.hero.text}</p>
              <p className="mt-3 text-muted">{t.hero.note}</p>
            </div>
            <Scene name="home" className="scene" />
          </div>
          <Finder locale={locale} articles={articles} />
        </div>
      </section>

      <section id="ung-dung" className="bg-white">
        <div className="wrap section-y">
          <h2 className="wide text-section"><Accented text={workflowsUi.title} part={workflowsUi.accent} /></h2>
          <p className="mt-4 max-w-[42rem] text-lead text-muted">{workflowsUi.text}</p>
          <div className="mt-[clamp(2.5rem,5vw,4rem)] grid gap-[clamp(4rem,8vw,7rem)]">
            <Workflow id="marketing" tone="tone-blue" {...words(marketing)}><MarketingScreen /></Workflow>
            <Workflow id="quan-ly-lead" tone="tone-orange" flip {...words(leads)}><LeadScreen /></Workflow>
            <Workflow id="sales-pipeline" tone="" {...words(pipeline)}><PipelineScreen /></Workflow>
          </div>
        </div>
      </section>

      <section id="dich-vu">
        <div className="wrap section-y">
          <h2 className="wide text-section">{t.work.title}</h2>
          <p className="mt-4 max-w-[42rem] text-lead text-muted">{t.work.text}</p>
          <ol className="mt-9 grid gap-5 lg:grid-cols-3">
            {t.work.parts.map((p, i) => (
              <li key={p.title} className={`card p-6 sm:p-8 lg:row-span-4 lg:grid lg:grid-rows-subgrid lg:gap-y-0 ${["tone-orange", "tone-blue", ""][i]}`}>
                <h3 className="wide text-2xl">{i + 1}. {p.title}</h3>
                {(["pain", "work", "get"] as const).map((k) => (
                  <p key={k} className="mt-4 border-t border-line pt-4"><span className="block text-sm font-semibold text-muted">{t.work.labels[k]}</span>{p[k]}</p>
                ))}
              </li>
            ))}
          </ol>
          <ButtonLink href={localePath(locale, "/business")} className="mt-8">{t.work.button}</ButtonLink>
        </div>
      </section>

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
          <h2 className="wide text-section">{t.library.title}</h2>
          <p className="mt-4 mb-7 max-w-[42rem] text-lead text-muted">{t.library.text}</p>
          <Library items={library} locale={locale} short />
          <ButtonLink href={localePath(locale, "/learn")} variant="line" className="mt-7">{t.library.all}</ButtonLink>
        </div>
      </section>

      <Questions {...t.questions} className="bg-white" />

      <ClosingBand title={t.closing.title} text={t.closing.text}>
        <ButtonLink href={localePath(locale, "/contact")} data-event="consult_cta_click" variant="light">{t.closing.button}</ButtonLink>
        <a href="#chon-van-de" className={buttonClass("ghost")}>{t.closing.tryFirst}</a>
      </ClosingBand>
    </div>
  );
}
