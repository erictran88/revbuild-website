import type { CSSProperties } from "react";
import { lanes } from "@content/pages/shared";
import type { WorkStep } from "@content/use-cases";
import type { Locale } from "@/lib/i18n";

/** A workflow drawn as two lanes, so it is always clear what AI does and where a person decides. */
export function WorkLanes({ steps, locale }: { steps: WorkStep[]; locale: Locale }) {
  const t = lanes[locale];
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
