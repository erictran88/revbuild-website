"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cta, mainNav } from "@content/navigation";
import { ui } from "@content/ui";
import { LanguageSwitcher } from "@/components/language-switcher";
import { Logo } from "@/components/logo";
import { localePath, type Locale } from "@/lib/i18n";
import { isLivePage } from "@/lib/live";

const pages = mainNav.filter((item) => isLivePage(item.href));

export function SiteHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  // Remembering where the menu was opened closes it on navigation without an extra effect.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const toggleRef = useRef<HTMLButtonElement>(null);
  const t = ui[locale];
  /** Away from the top the bar lifts off and floats over the page. */
  const [away, setAway] = useState(false);

  useEffect(() => {
    const read = () => setAway(scrollY > 24);
    read();
    addEventListener("scroll", read, { passive: true });
    return () => removeEventListener("scroll", read);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenAt(null);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = pages.map((item) => {
    const href = localePath(locale, item.href);
    return { href, label: item.label[locale], active: pathname === href || pathname.startsWith(`${href}/`) };
  });

  return (
    <header data-float={away && !open ? "" : undefined} className="site-header sticky top-0 z-40">
      <div className="wrap"><div className="site-bar">
        <Link href={localePath(locale)} aria-label={t.home} className="shrink-0">
          <Logo className="h-5 w-auto min-[23.4rem]:h-6 sm:h-[1.75rem]" />
        </Link>

        <nav aria-label={t.mainNav} className="ml-auto hidden lg:block">
          <ul className="flex gap-6 xl:gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={l.active ? "page" : undefined}
                  className="border-b border-transparent py-2 font-medium whitespace-nowrap transition-colors hover:border-ink aria-[current=page]:border-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-3 lg:ml-0">
          <LanguageSwitcher locale={locale} />
          <a href={localePath(locale, "/contact")} data-event="consult_cta_click" className="inline-flex min-h-11 items-center rounded-full bg-accent px-3 font-medium whitespace-nowrap text-white transition-colors hover:bg-ink min-[23.4rem]:px-4 sm:px-5">{cta.consult[locale]}</a>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpenAt(open ? null : pathname)}
            className="-mr-1 min-h-11 px-1.5 font-medium sm:px-2 lg:hidden"
          >
            {open ? t.close : t.menu}
          </button>
        </div>
      </div></div>

      <div id="mobile-menu" hidden={!open} className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto bg-paper lg:hidden">
        <nav aria-label={t.mainNav} className="wrap flex flex-col gap-10 py-8">
          <ul>
            {links.map((l) => (
              <li key={l.href} className="border-b border-line">
                <a
                  href={l.href}
                  aria-current={l.active ? "page" : undefined}
                  onClick={() => setOpenAt(null)}
                  className="wide block py-5 text-2xl leading-snug aria-[current=page]:text-accent"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
