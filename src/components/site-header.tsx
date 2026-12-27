"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cta, homeNav, mainNav } from "@content/navigation";
import { ui } from "@content/ui";
import { ButtonLink } from "@/components/button";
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

  const links = [...homeNav, ...pages].map((item) => {
    const href = localePath(locale, item.href);
    return { href, label: item.label[locale], active: pathname === href || pathname.startsWith(`${href}/`) };
  });

  return (
    <header className="site-header sticky top-0 z-40">
      <div className="wrap flex h-[4.5rem] items-center gap-4 sm:gap-7">
        <Link href={localePath(locale)} aria-label={t.home} className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label={t.mainNav} className="ml-auto hidden lg:block">
          <ul className="flex gap-6 xl:gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={l.active ? "page" : undefined}
                  className="border-b-2 border-transparent py-2 text-[0.9375rem] whitespace-nowrap text-muted transition-colors hover:text-ink aria-[current=page]:border-accent aria-[current=page]:text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-3 lg:ml-0">
          <LanguageSwitcher locale={locale} />
          <a href={localePath(locale, "/#giu-cho")} data-event="workshop_cta_click" className="hidden min-h-9 items-center gap-2 rounded-full border border-line bg-white px-3.5 text-sm font-medium whitespace-nowrap shadow-card hover:border-accent sm:flex">
            <span className="size-2 rounded-full bg-accent" />{cta.register[locale]}
          </a>
          <ButtonLink href={localePath(locale, "/contact")} variant="dark" size="sm" className="whitespace-nowrap">{cta.talk[locale]}</ButtonLink>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpenAt(open ? null : pathname)}
            className="-mr-2 min-h-11 px-2 font-semibold lg:hidden"
          >
            {open ? t.close : t.menu}
          </button>
        </div>
      </div>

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
