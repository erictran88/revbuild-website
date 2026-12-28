import { contactInfo } from "@content/contact";
import { contactNav, mainNav } from "@content/navigation";
import { site } from "@content/site";
import { ui } from "@content/ui";
import { Logo } from "@/components/logo";
import { localePath, type Locale } from "@/lib/i18n";
import { isLivePage } from "@/lib/live";

export function SiteFooter({ locale }: { locale: Locale }) {
  const links = [...mainNav.filter((n) => isLivePage(n.href)), contactNav];
  return (
    <footer className="on-dark bg-ink text-white">
      <div className="wrap flex flex-wrap items-start justify-between gap-x-16 gap-y-10 py-14">
        <div>
          <Logo tone="onDark" className="h-6 w-auto sm:h-[1.75rem]" />
          <p lang="en" className="mt-4 max-w-[22rem] text-ink-muted">{site.support} {site.model}</p>
        </div>
        <nav aria-label={ui[locale].footerNav}>
          <ul className="grid grid-cols-2 gap-x-12 sm:grid-cols-3">
            {links.map((l) => <li key={l.href}><a href={localePath(locale, l.href)} className="inline-block py-1.5 hover:underline">{l.label[locale]}</a></li>)}
          </ul>
        </nav>
      </div>
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-x-10 border-t border-ink-line py-5 text-sm text-ink-muted">
          <p className="max-w-[46rem] py-1.5">© {new Date().getFullYear()} {site.name}. {ui[locale].claudeNote}</p>
          <ContactDetails locale={locale} />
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
    <ul className="flex flex-wrap gap-x-8">
      {email && <li><a className={link} href={`mailto:${email}`}>{email}</a></li>}
      {phone && <li><a className={link} href={`tel:${phone.replace(/[^\d+]/g, "")}`}>{phone}</a></li>}
      {socials.map((s) => <li key={s.href}><a className={link} href={s.href} rel="noopener">{s.label}</a></li>)}
      {location && <li className="py-1.5">{location[locale]}</li>}
    </ul>
  );
}
