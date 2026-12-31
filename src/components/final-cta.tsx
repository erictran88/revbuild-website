import { cta } from "@content/navigation";
import { finalCta } from "@content/pages/shared";
import { ButtonLink } from "@/components/button";
import { ProjectLink, WorkshopLink } from "@/components/cta-links";
import { Scene } from "@/components/scene";
import { localePath, type Locale } from "@/lib/i18n";

/** The card that closes a page. It stands half on the page, half on the dark footer. */
export function ClosingBand({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <section className="closing">
      <div className="wrap">
        <div className="closing-card">
          <div className="py-[clamp(2.5rem,5vw,4rem)]">
            <h2 className="wide max-w-[20ch] text-title">{title}</h2>
            <p className="mt-4 max-w-[34rem] text-lead text-muted">{text}</p>
            <div className="mt-7 flex flex-wrap gap-3">{children}</div>
          </div>
          <Scene name="home" className="scene" />
        </div>
      </div>
    </section>
  );
}

/** Closing section. `kind` matches the visitor of each page, so the site doesn't repeat one CTA everywhere. */
export function FinalCta({ locale, kind = "both" }: { locale: Locale; kind?: "both" | "workshop" | "project" | "business" }) {
  const t = finalCta[locale][kind];
  return (
    <ClosingBand {...t}>
      {kind === "workshop" && <WorkshopLink locale={locale} />}
      {kind === "project" && <ProjectLink locale={locale} />}
      {kind === "business" && <ButtonLink href={localePath(locale, "/business")}>{cta.business[locale]}</ButtonLink>}
      {kind === "both" && (
        <>
          <ProjectLink locale={locale} />
          <ButtonLink href={localePath(locale, "/learn")} variant="line">{cta.guides[locale]}</ButtonLink>
        </>
      )}
    </ClosingBand>
  );
}
