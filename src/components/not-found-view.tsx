"use client";

import { usePathname } from "next/navigation";
import { ui } from "@content/ui";
import { ButtonLink } from "@/components/button";
import { StageDrawing } from "@/components/iso";
import { defaultLocale, isLocale, localePath } from "@/lib/i18n";

/** not-found pages receive no params, so the language is read from the URL. */
export function NotFoundView() {
  const first = usePathname().split("/")[1] ?? "";
  const locale = isLocale(first) ? first : defaultLocale;
  const t = ui[locale];
  return (
    <div className="wrap grid items-center gap-12 section-y md:grid-cols-[1fr_auto]">
      <div>
        <h1 className="wide text-title">{t.notFoundTitle}</h1>
        <p className="mt-5 mb-8 text-lead text-muted">{t.notFoundText}</p>
        <ButtonLink href={localePath(locale)}>{t.goHome}</ButtonLink>
      </div>
      <StageDrawing stage={2} className="w-56 lg:w-72" />
    </div>
  );
}
