import type { Metadata } from "next";
import Image from "next/image";
import { founder } from "@content/founder";
import { about } from "@content/pages/about";
import { site } from "@content/site";
import { FinalCta } from "@/components/final-cta";
import { StageDrawing } from "@/components/iso";
import { PageHeader } from "@/components/page-header";
import { pageMetadata } from "@/lib/metadata";
import { getLocale } from "@/lib/page";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const locale = await getLocale(params);
  return pageMetadata({ locale, ...about[locale].seo, path: "/about", ogKey: "about" });
}

const split = "grid gap-x-16 gap-y-8 lg:grid-cols-[5fr_7fr]";

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const locale = await getLocale(params);
  const t = about[locale];
  return (
    <>
      <PageHeader title={t.headline} intro={t.intro} />

      <section className="border-t border-line bg-white">
        <div className={`wrap section-y ${split}`}>
          <h2 className="wide text-section">{t.story.title}</h2>
          <div className="max-w-[42rem] space-y-6 text-lead">{t.story.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="wrap section-y">
          <h2 className="wide text-section">{t.philosophy.title}</h2>
          <p lang="en" className="mt-2 text-lead text-muted">{site.philosophy}</p>
          <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {t.philosophy.items.map((item, i) => (
              <li key={item.title}>
                <StageDrawing stage={(i + 1) as 1 | 2 | 3 | 4} className="w-28" />
                <h3 className="wide mt-4 text-item">{item.title}</h3>
                <p className="mt-2 text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="on-dark bg-ink text-white">
        <div className="wrap section-y">
          <h2 className="wide text-section">{t.model.title}</h2>
          <p lang="en" className="mt-2 text-lead text-ink-muted">{site.model} {site.support}</p>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {([[t.model.human, "bg-white text-ink", "border-line"], [t.model.ai, "bg-accent", "border-white/30"]] as const).map(([side, tone, line]) => (
              <div key={side.title} className={`rounded-sm p-7 sm:p-10 ${tone}`}>
                <h3 className="wide text-item">{side.title}</h3>
                <ul className="mt-5 text-lead">{side.items.map((x) => <li key={x} className={`border-t py-3 ${line}`}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-[46rem] text-ink-muted">{t.model.claude}</p>
        </div>
      </section>

      <section className="border-b border-line bg-white">
        <div className={`wrap section-y ${split}`}>
          <h2 className="wide text-section">{t.focus.title}</h2>
          <dl>
            {t.focus.items.map((item) => (
              <div key={item.title} className="grid gap-x-8 gap-y-1 border-b border-line py-5 first:pt-0 last:border-0 sm:grid-cols-[13rem_1fr]">
                <dt className="text-lead font-semibold">{item.title}</dt>
                <dd className="text-lead text-muted">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section>
        <div className={`wrap section-y ${split}`}>
          <div>
            <h2 className="wide text-section">{t.founder.title}</h2>
            {founder.photo && (
              <div className="relative mt-8 aspect-[4/5] w-full max-w-72 overflow-hidden rounded-sm bg-accent-tint">
                <Image src={founder.photo} alt={founder.name} fill sizes="18rem" className="object-cover" />
              </div>
            )}
          </div>
          <div>
            <h3 className="wide text-title">{founder.name}</h3>
            <p className="mt-1 text-lead text-muted">{founder.role[locale]}</p>
            <div className="mt-6 max-w-[42rem] space-y-4 text-lead">{founder.bio[locale].map((p) => <p key={p}>{p}</p>)}</div>
            {founder.links.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-6">
                {founder.links.map((l) => <li key={l.href}><a href={l.href} rel="noopener" className="font-semibold text-accent link-line">{l.label}</a></li>)}
              </ul>
            )}
          </div>
        </div>
      </section>

      <FinalCta locale={locale} />
    </>
  );
}
