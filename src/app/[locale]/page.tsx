import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { founder } from "@content/founder";
import { audiences } from "@content/library";
import { ButtonLink } from "@/components/button";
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

  return (
    // The homepage is written in Vietnamese only, see content/pages/home.ts
    <div lang="vi">
      <section className="overflow-hidden">
        <div className="wrap pb-[clamp(3rem,5vw,4.5rem)]">
          <div className="hero">
            <div>
              <h1 className="wide text-display">{t.hero.title}</h1>
              <p className="mt-5 max-w-[31rem] text-lead">{t.hero.text}</p>
            </div>
            <Scene name="home" className="scene" />
          </div>
          <Finder locale={locale} articles={articles} />
        </div>
      </section>

      <section id="thu-vien" className="bg-white">
        <div className="wrap section-y">
          <h2 className="wide mb-7 text-section">{t.library.title}</h2>
          <Library items={getLibrary(locale)} locale={locale} short />
          <ButtonLink href={localePath(locale, "/learn")} variant="line" className="mt-7">{t.library.all}</ButtonLink>
        </div>
      </section>

      <section id="lam-cung">
        <div className="wrap section-y">
          <h2 className="wide text-section">{t.help.title}</h2>
          <div className="mt-9 grid gap-5 lg:grid-cols-2">
            {audiences.map((a) => (
              <div key={a} className={`grid content-start rounded-lg p-6 sm:p-9 lg:row-span-4 lg:grid-rows-subgrid lg:gap-y-0 ${a === "business" ? "bg-green-soft" : "bg-apricot"}`}>
                <h3 className="wide text-2xl leading-snug">{t.help[a].title}</h3>
                <p className="mt-2">{t.help[a].text}</p>
                <ul className="mt-5">{t.help[a].points.map((p) => <li key={p} className="border-t border-ink/20 py-3 font-medium">{p}</li>)}</ul>
                <ButtonLink href={localePath(locale, a === "business" ? "/business" : "/personal")} className="mt-3 justify-self-start">{t.help[a].button}</ButtonLink>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="eric" className="bg-white">
        <div className="wrap section-y grid items-center gap-x-16 gap-y-7 lg:grid-cols-2">
          <h2 className="wide text-section">{t.founder.title}</h2>
          <div className="flex flex-wrap items-start gap-6">
            {founder.photo && <Image src={founder.photo} alt={founder.name} width={240} height={240} className="size-28 shrink-0 rounded-sm object-cover" />}
            <div className="min-w-[16rem] flex-1">
              <p className="text-lead">{t.founder.text}</p>
              <Link href={localePath(locale, "/contact")} data-event="consult_cta_click" className="mt-6 inline-flex min-h-12 items-center rounded-sm bg-accent px-6 font-medium text-white transition-colors hover:bg-ink">{t.founder.button}</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
