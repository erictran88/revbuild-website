"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";

/** 24 by 24, in the order of the tabs: a megaphone, a person to follow up, the stages of a pipeline. */
const icons = ["M4 10v4h3l8 5V5L7 10ZM18.5 9a4 4 0 0 1 0 6", "M10 11a3.5 3.5 0 1 0-.1 0M3.5 20c0-4 2.5-6 6.5-6s6.5 2 6.5 6M18 7v6M15 10h6", "M4 5h4v14H4ZM10 5h4v10h-4ZM16 5h4v6h-4Z"];

/** The areas of work as tabs. Every tab has its own link: /vi#sales-pipeline */
export function Areas({ label, items }: { label: string; items: { id: string; name: string; panel: ReactNode }[] }) {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const read = () => {
      const wanted = items.findIndex((x) => `#${x.id}` === location.hash);
      if (wanted < 0) return;
      setActive(wanted);
      root.current?.scrollIntoView();
    };
    read();
    addEventListener("hashchange", read);
    return () => removeEventListener("hashchange", read);
  }, [items]);

  function pick(n: number) {
    setActive(n);
    history.replaceState(null, "", `#${items[n].id}`);
    trackEvent("area_pick", { area: items[n].id });
  }

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const to = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: items.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const n = (to + items.length) % items.length;
    pick(n);
    (e.currentTarget.children[n] as HTMLElement).focus();
  }

  return (
    <div ref={root} id="ung-dung">
      <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className="tabs">
        {items.map((x, n) => (
          <button key={x.id} type="button" role="tab" id={`tab-${x.id}`} aria-controls={x.id} aria-selected={active === n} tabIndex={active === n ? 0 : -1} onClick={() => pick(n)} className="tab">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[n]} /></svg>
            {x.name}
          </button>
        ))}
      </div>
      <noscript><style>{"#ung-dung [hidden]{display:block!important}.screen [data-at]{opacity:1!important;transform:none!important}.screen [data-until]{display:none}"}</style></noscript>
      {items.map((x, n) => <div key={x.id} role="tabpanel" id={x.id} aria-labelledby={`tab-${x.id}`} hidden={active !== n}>{x.panel}</div>)}
    </div>
  );
}
