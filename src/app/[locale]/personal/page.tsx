import type { Metadata } from "next";
import Link from "next/link";
import { personalPage as t } from "@content/pages/consulting";
import { roles } from "@content/tasks";
import { AskPanel } from "@/components/ask-panel";
import { buttonClass } from "@/components/button";
import { PageHeader } from "@/components/page-header";
import { isScene, Scene } from "@/components/scene";
import { localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { getLocale } from "@/lib/page";

export async function generateMetadata({ params }: PageProps<"/[locale]/personal">): Promise<Metadata> {
  return pageMetadata({ locale: await getLocale(params), ...t.seo, path: "/personal", ogKey: "personal" });
}

const tones = ["", "tone-blue", "tone-orange"];

export default async function PersonalPage({ params }: PageProps<"/[locale]/personal">) {
  const locale = await getLocale(params);
  return (
    <div lang="vi">
      <PageHeader title={t.headline} accent={t.accent} intro={t.intro} picture={<Scene name="personal" className="h-72 w-auto" />}>
        <a href="#gui" className={buttonClass("primary", "mt-8")}>{t.button}</a>
      </PageHeader>

      <section className="bg-white">
        <div className="wrap section-y">
          <h2 className="wide text-section">{t.jobs.title}</h2>
          <p className="mt-4 text-lead text-muted">{t.jobs.text}</p>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {roles.filter((r) => r.audience === "individual").map((r, i) => (
              <div key={r.id} className={`card p-6 sm:p-8 ${tones[i]}`}>
                {isScene(r.id) && <Scene name={r.id} className="h-32 w-auto" />}
                <h3 className="wide mt-5 text-2xl first-letter:uppercase">{r.label}</h3>
                <ul className="mt-3">
                  {r.tasks.map((x) => (
                    <li key={x.id} className="border-t border-line">
                      <Link href={localePath(locale, `/#${x.id}`)} className="group flex min-h-14 items-center justify-between gap-4 py-3 font-medium">
                        <span className="decoration-accent decoration-2 underline-offset-4 inline-block first-letter:uppercase group-hover:underline">{x.label}</span>
                        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 shrink-0 fill-none stroke-accent" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap section-y">
          <h2 className="wide text-section">{t.session.title}</h2>
          <ol className="steps mt-9 md:grid-cols-3">
            {t.session.steps.map((s) => <li key={s.title}><h3 className="wide text-item">{s.title}</h3><p className="mt-2">{s.text}</p></li>)}
          </ol>
          <div className="mt-14 grid gap-x-16 gap-y-9 md:grid-cols-2">
            {[t.fit.yes, t.fit.no].map((f) => (
              <div key={f.title}>
                <h3 className="wide text-item">{f.title}</h3>
                <ul className="mt-3 list-[square] space-y-2 pl-5">{f.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
          <p className="mt-9 text-lead font-medium">{t.fit.note}</p>
        </div>
      </section>

      <AskPanel locale={locale} audience="individual" {...t.form} />
    </div>
  );
}
