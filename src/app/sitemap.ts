import type { MetadataRoute } from "next";
import { liveLocales } from "@content/launch";
import { products } from "@content/products";
import { useCases } from "@content/use-cases";
import { getArticles, getTranslation } from "@/lib/articles";
import { siteUrl } from "@/lib/env";
import { defaultLocale, localePath, locales, type Locale } from "@/lib/i18n";
import { isLivePage } from "@/lib/live";

type Paths = Partial<Record<Locale, string>>;

function entries(paths: Paths, lastModified?: string): MetadataRoute.Sitemap {
  const url = (l: Locale) => `${siteUrl}${localePath(l, paths[l])}`;
  const available = liveLocales.filter((l) => paths[l]);
  const languages: Record<string, string> = Object.fromEntries(available.map((l) => [l, url(l)]));
  if (paths[defaultLocale]) languages["x-default"] = url(defaultLocale);
  return available.map((l) => ({ url: url(l), lastModified, alternates: { languages } }));
}

const same = (path: string): Paths => Object.fromEntries(locales.map((l) => [l, path]));

/** Placeholder products and articles are left out until they are replaced with real content. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/learn", "/personal", "/business", "/apply", "/build", "/services", "/about", "/contact", ...useCases.map((u) => `/apply/${u.slug}`)].filter(isLivePage).flatMap((p) => entries(same(p)));
  const built = products.filter((p) => !p.placeholder && isLivePage("/build")).flatMap((p) => entries(same(`/build/${p.slug}`)));

  const seen = new Set<string>();
  const articles = !isLivePage("/learn") ? [] : liveLocales.flatMap((locale) =>
    getArticles(locale).flatMap((a) => {
      if (a.placeholder || seen.has(a.key)) return [];
      seen.add(a.key);
      const versions = locales.map((l) => getTranslation(a, l)).filter((v) => v && !v.placeholder);
      return entries(Object.fromEntries(versions.map((v) => [v!.locale, `/learn/${v!.slug}`])), a.updated ?? a.date);
    }),
  );
  return [...pages, ...built, ...articles];
}
