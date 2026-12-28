import type { Metadata } from "next";
import Link from "next/link";
import { personalPage as t } from "@content/pages/consulting";
import { roles } from "@content/tasks";
import { AskPanel } from "@/components/ask-panel";
import { buttonClass } from "@/components/button";
import { IsoScene } from "@/components/iso";
import { PageHeader } from "@/components/page-header";
import { localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { getLocale } from "@/lib/page";

export async function generateMetadata({ params }: PageProps<"/[locale]/personal">): Promise<Metadata> {
  return pageMetadata({ locale: await getLocale(params), ...t.seo, path: "/personal", ogKey: "personal" });
}

export default async function PersonalPage({ params }: PageProps<"/[locale]/personal">) {
  const locale = await getLocale(params);
  return (
    <div lang="vi">
      <PageHeader title={t.headline} intro={t.intro} picture={<IsoScene name="pair" className="mr-6 h-60 w-auto" />}>
        <a href="#gui" className={buttonClass("primary", "mt-8")}>{t.button}</a>
      </PageHeader>

      <section className="bg-white">
        <div className="wrap section-y">
          <h2 className="wide text-section">{t.jobs.title}</h2>
          <p className="mt-4 text-lead text-muted">{t.jobs.text}</p>
          <div className="mt-9 grid gap-x-10 gap-y-9 md:grid-cols-3">
            {roles.filter((r) => r.audience === "individual").map((r) => (
              <div key={r.id}>
                <h3 className="wide text-item first-letter:uppercase">{r.label}</h3>
                <ul className="mt-3 border-b border-line">
                  {r.tasks.map((x) => (
                    <li key={x.id} className="border-t border-line">
                      <Link href={localePath(locale, `/#${x.id}`)} className="flex min-h-13 items-center py-3 decoration-accent decoration-2 underline-offset-4 first-letter:uppercase hover:underline"><span className="first-letter:uppercase inline-block">{x.label}</span></Link>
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
