import type { Metadata } from "next";
import Link from "next/link";
import { applyPage } from "@content/pages/others";
import { businessFunctions, useCases, type BusinessFunction } from "@content/use-cases";
import { FinalCta } from "@/components/final-cta";
import { IsoScene } from "@/components/iso";
import { PageHeader } from "@/components/page-header";
import { localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { getLocale } from "@/lib/page";

export async function generateMetadata({ params }: PageProps<"/[locale]/apply">): Promise<Metadata> {
  const locale = await getLocale(params);
  return pageMetadata({ locale, ...applyPage[locale].seo, path: "/apply", ogKey: "apply" });
}

export default async function ApplyPage({ params }: PageProps<"/[locale]/apply">) {
  const locale = await getLocale(params);
  const t = applyPage[locale];
  const functions = Object.keys(businessFunctions) as BusinessFunction[];
  return (
    <>
      <PageHeader title={t.headline} intro={t.intro} />
      {functions.map((id) => {
        const fn = businessFunctions[id];
        const cases = useCases.filter((u) => u.fn === id);
        return (
          <section key={id} id={id} className="border-t border-line even:bg-white">
            <div className="wrap grid gap-x-16 gap-y-10 py-[clamp(3.5rem,7vw,6rem)] lg:grid-cols-[4fr_8fr]">
              <h2 className="wide text-section">{fn.name[locale]}</h2>
              <div>
                {cases.length > 0 && (
                  <ul className="mb-12 grid gap-6 sm:grid-cols-2">
                    {cases.map((u) => (
                      <li key={u.slug} className="group relative flex flex-col rounded-sm bg-accent-tint p-7">
                        <IsoScene name={u.scene} className="mb-8 h-24 w-auto self-start" />
                        <h3 className="wide mt-auto text-item">
                          <Link href={localePath(locale, `/apply/${u.slug}`)} className="decoration-accent decoration-2 underline-offset-[0.25em] group-hover:underline after:absolute after:inset-0">
                            {u.title[locale]}
                          </Link>
                        </h3>
                        <p className="mt-2">{u.summary[locale]}</p>
                      </li>
                    ))}
                  </ul>
                )}
                <h3 className="font-semibold">{t.alsoFor}</h3>
                <ul className="mt-3 grid gap-x-10 sm:grid-cols-2">
                  {fn.topics[locale].map((x) => <li key={x} className="border-t border-line py-3 text-lead">{x}</li>)}
                </ul>
              </div>
            </div>
          </section>
        );
      })}
      <p className="wrap border-t border-line py-8 text-base text-muted">{t.note}</p>
      <FinalCta locale={locale} kind="project" />
    </>
  );
}
