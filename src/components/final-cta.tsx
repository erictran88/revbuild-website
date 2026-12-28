import { cta } from "@content/navigation";
import { finalCta } from "@content/pages/shared";
import { ButtonLink } from "@/components/button";
import { ProjectLink, WorkshopLink } from "@/components/cta-links";
import { localePath, type Locale } from "@/lib/i18n";

/** Closing section. `kind` matches the visitor of each page, so the site doesn't repeat one CTA everywhere. */
export function FinalCta({ locale, kind = "both" }: { locale: Locale; kind?: "both" | "workshop" | "project" | "personal" | "business" }) {
  const t = finalCta[locale][kind];
  return (
    <section className="on-dark bg-accent text-white">
      <div className="wrap grid items-end gap-10 py-[clamp(4rem,8vw,7rem)] lg:grid-cols-[1fr_auto]">
        <div>
          <h2 className="wide max-w-[20ch] text-title">{t.title}</h2>
          <p className="mt-5 max-w-[36rem] text-lead">{t.text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {kind === "workshop" && <WorkshopLink locale={locale} variant="light" />}
          {kind === "project" && <ProjectLink locale={locale} variant="light" />}
          {(kind === "personal" || kind === "business") && <ButtonLink href={localePath(locale, `/${kind}`)} variant="light">{cta[kind][locale]}</ButtonLink>}
          {kind === "both" && (
            <>
              <ProjectLink locale={locale} variant="light" />
              <ButtonLink href={localePath(locale, "/learn")} variant="ghost">{cta.guides[locale]}</ButtonLink>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
