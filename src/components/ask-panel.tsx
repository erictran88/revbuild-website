import { AskForm } from "@/components/ask-form";
import type { Locale } from "@/lib/i18n";

/** The closing panel of the service page: what happens next on the left, the form on the right. */
export function AskPanel({ locale, title, text, note }: { locale: Locale; title: string; text: string; note: string }) {
  return (
    <section id="gui" className="bg-white">
      <div className="wrap section-y">
        <div className="wash grid items-center gap-x-14 gap-y-8 rounded-lg p-5 pt-9 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:p-14">
          <div>
            <h2 className="wide text-section">{title}</h2>
            <p className="mt-5 max-w-[32rem] text-lead">{text}</p>
            <p className="mt-6 max-w-[32rem] border-t border-line pt-5 font-medium">{note}</p>
          </div>
          <div className="card p-5 sm:p-8"><AskForm locale={locale} /></div>
        </div>
      </div>
    </section>
  );
}
