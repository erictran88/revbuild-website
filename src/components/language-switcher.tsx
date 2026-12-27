"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ui } from "@content/ui";
import { localeMeta, locales, switchLocalePath, type Locale } from "@/lib/i18n";

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  return (
    <div className="flex items-center">
      {locales.map((l) =>
        l === locale ? (
          <span key={l} aria-current="true" className="px-2 py-2 font-semibold" lang={l}>
            <span className="sr-only">{localeMeta[l].label}</span>
            <span aria-hidden="true">{localeMeta[l].short}</span>
          </span>
        ) : (
          <Link
            key={l}
            href={switchLocalePath(pathname, l)}
            hrefLang={l}
            lang={l}
            prefetch={false}
            aria-label={`${localeMeta[l].short}: ${ui[locale].switchTo}`}
            className="px-2 py-2 text-muted transition-colors hover:text-ink"
          >
            {localeMeta[l].short}
          </Link>
        ),
      )}
    </div>
  );
}
