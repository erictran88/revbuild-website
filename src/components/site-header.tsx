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
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <Link href={localePath(locale)} aria-label={t.home} className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label={t.mainNav} className="hidden lg:block">
          <ul className="flex gap-6 xl:gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={l.active ? "page" : undefined}
                  className="border-b-2 border-transparent py-2 font-medium whitespace-nowrap text-muted transition-colors hover:text-ink aria-[current=page]:border-accent aria-[current=page]:text-ink"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 lg:gap-5">
          <LanguageSwitcher locale={locale} />
          <ButtonLink href={localePath(locale, "/#register")} data-event="workshop_cta_click" className="whitespace-nowrap">{cta.register[locale]}</ButtonLink>
          {/* The homepage sections are one scroll away, so phones only need a menu when there are more pages. */}
          {pages.length > 0 && <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpenAt(open ? null : pathname)}
            className="-mr-2 min-h-11 px-2 font-semibold lg:hidden"
          >
            {open ? t.close : t.menu}
          </button>}
        </div>
      </div>

      <div id="mobile-menu" hidden={!open} className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto bg-paper lg:hidden">
        <nav aria-label={t.mainNav} className="wrap flex flex-col gap-10 py-8">
          <ul>
            {links.map((l) => (
              <li key={l.href} className="border-b border-line">
                <Link
                  href={l.href}
                  aria-current={l.active ? "page" : undefined}
                  onClick={() => setOpenAt(null)}
                  className="wide block py-5 text-2xl leading-snug aria-[current=page]:text-accent"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
