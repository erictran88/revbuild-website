import type { Metadata } from "next";
import { contactInfo } from "@content/contact";
import { contactPage } from "@content/pages/others";
import { AskForm } from "@/components/ask-form";
import { ContactForm } from "@/components/contact-form";
import { PageHeader } from "@/components/page-header";
import { ContactDetails } from "@/components/site-footer";
import { pageMetadata } from "@/lib/metadata";
import { getLocale } from "@/lib/page";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const locale = await getLocale(params);
  return pageMetadata({ locale, ...contactPage[locale].seo, path: "/contact", ogKey: "contact" });
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const locale = await getLocale(params);
  const t = contactPage[locale];
  return (
    <>
      <PageHeader title={t.headline} intro={t.intro} />
      <div className="wrap grid gap-x-12 gap-y-12 pb-[clamp(3.75rem,6.5vw,5.75rem)] lg:grid-cols-[7fr_4fr]">
        <div className="self-start rounded-lg border border-line bg-white p-5 sm:p-8">{locale === "vi" ? <AskForm locale={locale} /> : <ContactForm locale={locale} />}</div>
        <aside className="lg:pt-8">
          <h2 className="wide text-item">{t.nextTitle}</h2>
          <ol className="mt-5 list-decimal space-y-4 pl-5 text-muted marker:font-semibold marker:text-accent">
            {t.next.map((n) => <li key={n} className="pl-2">{n}</li>)}
          </ol>
          {(contactInfo.email || contactInfo.phone) && (
            <div className="mt-12">
              <h2 className="wide mb-3 text-item">{t.directTitle}</h2>
              <ContactDetails locale={locale} />
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
