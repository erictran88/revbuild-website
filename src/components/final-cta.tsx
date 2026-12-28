import { cta } from "@content/navigation";
import { finalCta } from "@content/pages/shared";
import { ButtonLink } from "@/components/button";
import { ProjectLink, WorkshopLink } from "@/components/cta-links";
import { localePath, type Locale } from "@/lib/i18n";

/** The dark band that closes a page. */
export function ClosingBand({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <section className="on-dark glow-deep text-white">
      <div className="wrap grid items-end gap-10 py-[clamp(4rem,8vw,7rem)] lg:grid-cols-[1fr_auto]">
        <div>
          <h2 className="wide max-w-[20ch] text-title">{title}</h2>
          <p className="mt-5 max-w-[36rem] text-lead">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">{children}</div>
      </div>
    </section>
  );
}

/** Closing section. `kind` matches the visitor of each page, so the site doesn't repeat one CTA everywhere. */
export function FinalCta({ locale, kind = "both" }: { locale: Locale; kind?: "both" | "workshop" | "project" | "business" }) {
  const t = finalCta[locale][kind];
  return (
    <ClosingBand {...t}>
      {kind === "workshop" && <WorkshopLink locale={locale} variant="light" />}
      {kind === "project" && <ProjectLink locale={locale} variant="light" />}
      {kind === "business" && <ButtonLink href={localePath(locale, "/business")} variant="light">{cta.business[locale]}</ButtonLink>}
      {kind === "both" && (
        <>
          <ProjectLink locale={locale} variant="light" />
          <ButtonLink href={localePath(locale, "/learn")} variant="ghost">{cta.guides[locale]}</ButtonLink>
        </>
      )}
    </ClosingBand>
  );
}
