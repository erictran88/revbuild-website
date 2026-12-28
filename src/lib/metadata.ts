import type { Metadata } from "next";
import { liveLocales } from "@content/launch";
import { site } from "@content/site";
import { siteUrl } from "@/lib/env";
import { defaultLocale, localeMeta, localePath, type Locale } from "@/lib/i18n";

type Options = {
  locale: Locale;
  title: string;
  description: string;
  /** Wording for shared links, when it differs from the search result. */
  social?: { title: string; description: string };
  /** Path without the language prefix, or one path per language when slugs differ. */
  path: string | Partial<Record<Locale, string>>;
  /** Name of the generated social image, see src/lib/og.ts */
  ogKey: string;
  ogImage?: string;
  noindex?: boolean;
  article?: { publishedTime: string; modifiedTime?: string };
};

export function pageMetadata({ locale, title, description, social, path, ogKey, ogImage, noindex, article }: Options): Metadata {
  const paths = typeof path === "string" ? Object.fromEntries(liveLocales.concat(locale).map((l) => [l, path])) : path;
  const languages: Record<string, string> = {};
  for (const l of liveLocales) if (paths[l]) languages[l] = localePath(l, paths[l]);
  if (paths[defaultLocale]) languages["x-default"] = localePath(defaultLocale, paths[defaultLocale]);

  const url = localePath(locale, paths[locale]);
  const fullTitle = title.includes(site.name) ? title : `${title} | ${site.name}`;
  const shared = social ?? { title: fullTitle, description };
  const image = { url: ogImage ?? `/og/${locale}/${ogKey}.png`, width: 1200, height: 630, alt: social?.title ?? title };

  return {
    metadataBase: new URL(siteUrl),
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url, languages },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      ...shared,
      url,
      siteName: site.name,
      locale: localeMeta[locale].og,
      alternateLocale: liveLocales.filter((l) => l !== locale && paths[l]).map((l) => localeMeta[l].og),
      images: [image],
      ...(article ? { type: "article" as const, ...article } : { type: "website" as const }),
    },
    twitter: { card: "summary_large_image", ...shared, images: [image.url] },
  };
}
