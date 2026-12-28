import "server-only";
import { about } from "@content/pages/about";
import { businessPage, personalPage } from "@content/pages/consulting";
import { applyPage, buildPage, contactPage, learnPage, servicesPage } from "@content/pages/others";
import { products } from "@content/products";
import { useCases } from "@content/use-cases";
import { getArticles } from "@/lib/articles";
import { homeFor } from "@/lib/home";
import type { Locale } from "@/lib/i18n";

/** Every generated social image: key → headline. */
export function ogTitles(locale: Locale): Record<string, string> {
  return {
    home: homeFor(locale).hero.title,
    learn: learnPage[locale].headline,
    personal: personalPage.headline,
    business: businessPage.headline,
    apply: applyPage[locale].headline,
    build: buildPage[locale].headline,
    services: servicesPage[locale].headline,
    about: about[locale].headline,
    contact: contactPage[locale].headline,
    ...Object.fromEntries(useCases.map((u) => [`apply-${u.slug}`, u.title[locale]])),
    ...Object.fromEntries(products.map((p) => [`build-${p.slug}`, p.name[locale]])),
    ...Object.fromEntries(getArticles(locale).map((a) => [`article-${a.key}`, a.title])),
  };
}
