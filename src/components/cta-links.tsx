import type { InquiryType } from "@content/inquiry-types";
import { cta } from "@content/navigation";
import { ButtonLink, type ButtonVariant } from "@/components/button";
import { localePath, type Locale } from "@/lib/i18n";

type Props = { locale: Locale; variant?: ButtonVariant; className?: string; children?: React.ReactNode };

/** The path for individuals. `data-event` is picked up by src/components/analytics.tsx */
export function WorkshopLink({ locale, children, ...props }: Props) {
  return (
    <ButtonLink href={`${localePath(locale, "/contact")}?type=public-workshop`} data-event="workshop_cta_click" {...props}>
      {children ?? cta.workshop[locale]}
    </ButtonLink>
  );
}

/** The path for businesses. */
export function ProjectLink({ locale, type, children, ...props }: Props & { type?: InquiryType }) {
  return (
    <ButtonLink href={`${localePath(locale, "/contact")}${type ? `?type=${type}` : ""}`} data-event="business_cta_click" {...props}>
      {children ?? cta.project[locale]}
    </ButtonLink>
  );
}
