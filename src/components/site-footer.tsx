import { contactInfo } from "@content/contact";
import { contactNav, cta, homeNav, mainNav } from "@content/navigation";
import { weeks } from "@content/roadmap";
import { site } from "@content/site";
import { ui } from "@content/ui";
import { Logo } from "@/components/logo";
import { localePath, type Locale } from "@/lib/i18n";
import { isLivePage } from "@/lib/live";

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = ui[locale].footer;
  const groups = [
    { title: t.roadmap, links: weeks.map((w, i) => ({ href: `/#tuan-${i + 1}`, label: `${i + 1}. ${w.tab}` })) },
    { title: t.explore, links: homeNav.slice(1).map((n) => ({ href: n.href, label: n.label[locale] })) },
    { title: t.business, links: [{ href: "/contact?type=corporate-workshop", label: t.teamWorkshop }, { href: "/contact?type=ai-workflow", label: cta.project[locale] }] },
    { title: site.name, links: [...mainNav.filter((n) => isLivePage(n.href)), contactNav].map((n) => ({ href: n.href, label: n.label[locale] })) },
  ];
  return (
    <footer className="border-t border-line bg-white">
      <div className="wrap grid gap-x-10 gap-y-12 pt-14 pb-12 lg:grid-cols-[1.5fr_3fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-[19rem] text-[0.9375rem] text-muted">{t.about}</p>
          <div className="mt-4"><ContactDetails locale={locale} /></div>
        </div>
        <nav aria-label={ui[locale].footerNav} className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
          {groups.map((g) => (
            <div key={g.title}>
              <h2 className="flex items-center gap-2 text-sm font-semibold"><span className="size-1.5 rounded-[2px] bg-accent" />{g.title}</h2>
              <ul className="mt-2.5">
                {g.links.map((l) => <li key={l.href}><a href={localePath(locale, l.href)} className="inline-block py-1.5 text-[0.9375rem] text-muted transition-colors hover:text-accent">{l.label}</a></li>)}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="wrap pb-24 lg:pb-9">
        <div aria-hidden="true" className="dots relative text-line"><span className="dots absolute inset-y-0 left-0 w-1/5 bg-white text-accent" /></div>
        <div className="flex flex-wrap gap-x-8 gap-y-1 pt-6 text-sm text-soft">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <p lang="en">{site.support} {site.model}</p>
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
    <ul className="text-[0.9375rem] text-muted">
      {email && <li><a className={link} href={`mailto:${email}`}>{email}</a></li>}
      {phone && <li><a className={link} href={`tel:${phone.replace(/[^\d+]/g, "")}`}>{phone}</a></li>}
      {socials.map((s) => <li key={s.href}><a className={link} href={s.href} rel="noopener">{s.label}</a></li>)}
      {location && <li className="py-1.5">{location[locale]}</li>}
    </ul>
  );
}
