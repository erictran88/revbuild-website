import type { Audience } from "@content/library";
import { AskForm } from "@/components/ask-form";
import type { Locale } from "@/lib/i18n";

/** The closing panel of a service page: what happens next on the left, the form on the right. */
export function AskPanel({ locale, audience, title, text, note }: { locale: Locale; audience: Audience; title: string; text: string; note: string }) {
  return (
    <section id="gui" className="bg-white">
      <div className="wrap section-y">
        <div className="wash grid items-center gap-x-14 gap-y-8 rounded-lg p-5 pt-9 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:p-14">
          <div>
            <h2 className="wide text-section">{title}</h2>
            <p className="mt-5 max-w-[32rem] text-lead">{text}</p>
            <p className="mt-6 max-w-[32rem] border-t border-ink/30 pt-5 font-medium">{note}</p>
          </div>
          <div className="rounded-lg bg-white p-5 sm:p-8"><AskForm locale={locale} audience={audience} /></div>
        </div>
      </div>
    </section>
  );
}
