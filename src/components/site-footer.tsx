import Link from "next/link";
import { contactInfo } from "@content/contact";
import { contactNav, homeNav, mainNav } from "@content/navigation";
import { site } from "@content/site";
import { ui } from "@content/ui";
import { Logo } from "@/components/logo";
import { localePath, type Locale } from "@/lib/i18n";
import { isLivePage } from "@/lib/live";

export function SiteFooter({ locale }: { locale: Locale }) {
  return (
    <footer className="on-dark bg-ink text-white">
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1fr_auto] md:gap-20">
        <div>
          <Logo />
          <p lang="en" className="mt-5 text-lead text-ink-muted">{site.support}<br />{site.model}</p>
        </div>
        <div className="flex flex-wrap gap-x-16 gap-y-10">
          <nav aria-label={ui[locale].footerNav}>
            <ul>
              {[...homeNav, ...mainNav.filter((item) => isLivePage(item.href)), contactNav].map((item) => (
                <li key={item.href}>
                  <Link href={localePath(locale, item.href)} className="inline-block py-1.5 text-ink-muted transition-colors hover:text-white">
                    {item.label[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ContactDetails locale={locale} />
        </div>
      </div>
      <div className="wrap">
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-ink-line py-6 text-base text-ink-muted">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <p lang="en">{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}

/** Shows only the details that are filled in. */
export function ContactDetails({ locale }: { locale: Locale }) {
  const { email, phone, location, socials } = contactInfo;
  const link = "inline-block py-1.5 link-line";
  return (
    <ul>
      {email && <li><a className={link} href={`mailto:${email}`}>{email}</a></li>}
      {phone && <li><a className={link} href={`tel:${phone.replace(/[^\d+]/g, "")}`}>{phone}</a></li>}
      {socials.map((s) => <li key={s.href}><a className={link} href={s.href} rel="noopener">{s.label}</a></li>)}
      {location && <li className="py-1.5">{location[locale]}</li>}
    </ul>
  );
}
