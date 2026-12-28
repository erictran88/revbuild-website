import type { Metadata } from "next";
import { businessPage as t } from "@content/pages/consulting";
import { AskPanel } from "@/components/ask-panel";
import { buttonClass } from "@/components/button";
import { IsoScene } from "@/components/iso";
import { PageHeader } from "@/components/page-header";
import { pageMetadata } from "@/lib/metadata";
import { getLocale } from "@/lib/page";

export async function generateMetadata({ params }: PageProps<"/[locale]/business">): Promise<Metadata> {
  return pageMetadata({ locale: await getLocale(params), ...t.seo, path: "/business", ogKey: "business" });
}

const tones = ["bg-sky", "bg-green", "bg-accent text-white"];

export default async function BusinessPage({ params }: PageProps<"/[locale]/business">) {
  const locale = await getLocale(params);
  return (
    <div lang="vi">
      <PageHeader title={t.headline} intro={t.intro} picture={<IsoScene name="system" className="mr-6 h-60 w-auto" />}>
        <a href="#gui" className={buttonClass("primary", "mt-8")}>{t.button}</a>
      </PageHeader>

      <section className="bg-white">
        <div className="wrap section-y">
          <h2 className="wide text-section">{t.pains.title}</h2>
          <div className="mt-9 grid gap-x-16 gap-y-9 md:grid-cols-2">
            {t.pains.groups.map((g) => (
              <div key={g.title}>
                <h3 className="wide text-item">{g.title}</h3>
                <ul className="mt-3 border-b border-line">{g.items.map((i) => <li key={i} className="border-t border-line py-3.5">{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap section-y">
          <h2 className="wide text-section">{t.parts.title}</h2>
          <ol className="rise mt-9">
            {t.parts.items.map((p, i) => (
              <li key={p.title} className={`rounded-lg p-6 sm:p-8 ${tones[i]}`}>
                <h3 className="wide text-2xl">{i + 1}. {p.title}</h3>
                <p className="mt-2 font-medium">{p.text}</p>
                <ul className="mt-5 list-[square] space-y-2 pl-5">{p.get.map((g) => <li key={g}>{g}</li>)}</ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white">
        <div className="wrap section-y">
          <h2 className="wide text-section">{t.steps.title}</h2>
          <ol className="steps mt-9 sm:grid-cols-2 lg:grid-cols-4">
            {t.steps.items.map((s) => <li key={s.title}><h3 className="wide text-item">{s.title}</h3><p className="mt-2">{s.text}</p></li>)}
          </ol>
        </div>
      </section>

      <section>
        <div className="wrap section-y grid gap-x-16 gap-y-7 lg:grid-cols-[1fr_2fr]">
          <h2 className="wide text-section">{t.questions.title}</h2>
          <div className="border-b border-line">
            {t.questions.items.map((q) => <div key={q.title} className="border-t border-line py-5"><h3 className="font-semibold">{q.title}</h3><p className="mt-1.5 text-muted">{q.text}</p></div>)}
          </div>
        </div>
      </section>

      <AskPanel locale={locale} audience="business" {...t.form} />
    </div>
  );
}
