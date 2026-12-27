import Link from "next/link";
import { ui } from "@content/ui";
import { JsonLd } from "@/components/json-ld";
import { siteUrl } from "@/lib/env";
import { localePath, type Locale } from "@/lib/i18n";

/** Trail above a detail page. The current page is the h1 right below, so it isn't repeated visually. */
export function Breadcrumbs({ locale, parent, current }: { locale: Locale; parent: { href: string; label: string }; current: string }) {
  const trail = [{ href: "/", label: ui[locale].homeShort }, parent];
  return (
    <>
      <nav aria-label={ui[locale].breadcrumb}>
        <ol className="flex flex-wrap gap-x-2 text-muted">
          {trail.map((item, i) => (
            <li key={item.href} className="flex gap-2">
              <Link href={localePath(locale, item.href)} className="py-2 link-line hover:text-ink">{item.label}</Link>
              {i < trail.length - 1 && <span aria-hidden="true" className="py-2">/</span>}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            ...trail.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.label, item: `${siteUrl}${localePath(locale, item.href)}` })),
            { "@type": "ListItem", position: trail.length + 1, name: current },
          ],
        }}
      />
    </>
  );
}
