import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { founder } from "@content/founder";
import { Accented } from "@/components/accented";
import { buttonClass, ButtonLink } from "@/components/button";
import { Finder } from "@/components/finder";
import { Library } from "@/components/library";
import { Scene } from "@/components/scene";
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
              <h1 className="wide text-display"><Accented text={t.hero.title} part={t.hero.accent} /></h1>
              <p className="mt-5 max-w-[31rem] text-lead">{t.hero.text}</p>
            </div>
            <Scene name="home" className="scene" />
          </div>
          <Finder locale={locale} articles={articles} />
        </div>
      </section>

      <section id="dich-vu" className="bg-white">
        <div className="wrap section-y">
          <h2 className="wide text-section">{t.work.title}</h2>
          <ol className="mt-9 grid gap-5 md:grid-cols-3">
            {t.work.parts.map((p, i) => (
              <li key={p.title} className={`card p-6 sm:p-8 md:row-span-3 md:grid md:grid-rows-subgrid md:gap-y-0 ${["tone-orange", "tone-blue", ""][i]}`}>
                <h3 className="wide text-2xl">{i + 1}. {p.title}</h3>
                <p className="mt-2">{p.text}</p>
                <p className="mt-6 border-t border-line pt-4 font-medium"><span className="block text-sm font-semibold text-muted">{t.work.when}</span>{p.pain}</p>
              </li>
            ))}
          </ol>
          <ButtonLink href={localePath(locale, "/business")} className="mt-8">{t.work.button}</ButtonLink>
        </div>
      </section>

      <section id="thu-vien">
        <div className="wrap section-y">
          <h2 className="wide mb-7 text-section">{t.library.title}</h2>
          <Library items={library} locale={locale} short />
          <ButtonLink href={localePath(locale, "/learn")} variant="line" className="mt-7">{t.library.all}</ButtonLink>
        </div>
      </section>

      <section id="eric" className="bg-white">
        <div className="wrap section-y grid items-center gap-x-16 gap-y-7 lg:grid-cols-2">
          <h2 className="wide text-section">{t.founder.title}</h2>
          <div className="flex flex-wrap items-start gap-6">
            {founder.photo && <Image src={founder.photo} alt={founder.name} width={240} height={240} className="size-28 shrink-0 rounded-sm object-cover" />}
            <div className="min-w-[16rem] flex-1">
              <p className="text-lead">{t.founder.text}</p>
              <Link href={localePath(locale, "/contact")} data-event="consult_cta_click" className={buttonClass("primary", "mt-6")}>{t.founder.button}</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
