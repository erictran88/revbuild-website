import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { founder } from "@content/founder";
import { site } from "@content/site";
import { ui } from "@content/ui";
import { Analytics } from "@/components/analytics";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { googleSiteVerification, siteUrl } from "@/lib/env";
import { isLocale, locales } from "@/lib/i18n";
import "../globals.css";

/** Be Vietnam Pro, drawn for Vietnamese by Vietnamese designers. */
const body = localFont({
  src: [
    { path: "../../assets/fonts/be-vietnam-Regular.woff2", weight: "400" },
    { path: "../../assets/fonts/be-vietnam-SemiBold.woff2", weight: "600" },
    { path: "../../assets/fonts/be-vietnam-ExtraBold.woff2", weight: "800" },
  ],
  variable: "--font-body",
  display: "swap",
});

export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: site.name,
  verification: { google: googleSiteVerification },
};
export const viewport: Viewport = { themeColor: "#ffc933", colorScheme: "light" };

export default async function RootLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={locale} className={body.variable} data-scroll-behavior="smooth">
      <body className="font-sans">
        <a href="#main" className="sr-only z-50 bg-accent px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          {ui[locale].skip}
        </a>
        <SiteHeader locale={locale} />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <SiteFooter locale={locale} />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: site.name,
            url: siteUrl,
            slogan: site.tagline,
            founder: { "@type": "Person", name: founder.name },
            description: site.description[locale],
          }}
        />
        <Analytics locale={locale} />
      </body>
    </html>
  );
}
