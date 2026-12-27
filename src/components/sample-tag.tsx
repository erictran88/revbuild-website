import { ui } from "@content/ui";
import type { Locale } from "@/lib/i18n";

/** Marks placeholder content. Search for `placeholder: true` in /content to find everything to replace. */
export function SampleTag({ locale }: { locale: Locale }) {
  return (
    <span className="inline-block rounded-sm border border-dashed border-current px-2 py-0.5 text-sm leading-snug font-medium whitespace-nowrap">
      {ui[locale].placeholder}
    </span>
  );
}

export function SampleNotice({ children }: { children: React.ReactNode }) {
  return <p className="max-w-2xl rounded-sm border border-dashed border-current px-4 py-3 text-base">{children}</p>;
}
