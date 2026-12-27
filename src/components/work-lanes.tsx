import type { CSSProperties } from "react";
import { home } from "@content/pages/home";
import type { WorkStep } from "@content/use-cases";
import type { Locale } from "@/lib/i18n";

/** A workflow drawn as two lanes, so it is always clear what AI does and where a person decides. */
export function WorkLanes({ steps, locale }: { steps: WorkStep[]; locale: Locale }) {
  const t = home[locale].lanes;
  return (
    <div className="lanes" style={{ "--steps": steps.length } as CSSProperties}>
      <div className="lane-names" aria-hidden="true"><p>{t.human}</p><p>{t.ai}</p></div>
      <ol className="lane-list">
        {steps.map((s, i) => (
          <li
            key={s.title}
            className="lane-step"
            data-who={s.who}
            data-roomy={i < steps.length - 1 && steps[i + 1].who !== s.who ? "" : undefined}
            style={{ "--i": i } as CSSProperties}
          >
            <div className="lane-card">
              <p className="lane-who mb-1 text-sm font-medium">{t[s.who]}</p>
              <p className="leading-snug font-bold">{s.title}</p>
              <p className="mt-1 text-base leading-snug">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Up to three workflows with a picker. Works without JavaScript (see .lanes-set in globals.css). */
export function WorkLanesPicker({ items, locale }: { items: { label: string; steps: WorkStep[] }[]; locale: Locale }) {
  const t = home[locale].lanes;
  return (
    <div className="lanes-set">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
        <h2 className="wide text-item">{t.title}</h2>
        <fieldset className="flex min-w-0 flex-wrap gap-2">
          <legend className="sr-only">{t.choose}</legend>
          {items.map((item, i) => (
            <label
              key={item.label}
              className="flex min-h-11 cursor-pointer items-center rounded-sm border border-control px-4 py-2 text-base leading-tight font-medium transition-colors hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-accent"
            >
              <input type="radio" name="lanes" data-i={i} defaultChecked={i === 0} className="sr-only" />
              {item.label}
            </label>
          ))}
        </fieldset>
      </div>
      {items.map((item, i) => (
        <div key={item.label} data-panel={i} className="lanes-panel mt-10"><WorkLanes steps={item.steps} locale={locale} /></div>
      ))}
      <p className="mt-8 text-base text-muted">{t.note}</p>
    </div>
  );
}
