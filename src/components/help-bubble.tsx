"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cta } from "@content/navigation";
import { Icon } from "@/components/icons";
import { localePath, type Locale } from "@/lib/i18n";

/** Always-visible way to ask a person, except on the page it leads to. On phones only the round button is shown. */
export function HelpBubble({ locale }: { locale: Locale }) {
  const href = localePath(locale, "/contact");
  if (usePathname() === href) return null;
  return (
    <Link href={href} data-event="help_bubble_click" className="group fixed right-4 bottom-4 z-30 flex items-center gap-3 rounded-full sm:right-6 sm:bottom-6">
      <span className="hidden rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-medium shadow-card lg:block">{cta.talk[locale]}</span>
      <span className="grid size-13 place-items-center rounded-full bg-accent text-white shadow-button transition-colors group-hover:bg-accent-hover">
        <Icon name="chat" className="size-6" />
        <span className="sr-only lg:hidden">{cta.talk[locale]}</span>
      </span>
    </Link>
  );
}
