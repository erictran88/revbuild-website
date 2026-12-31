import type { ReactNode } from "react";
import { CrmSheet, ProcessSheet, PromptSheet } from "@/components/screens";

/** The dark section with the three parts of the work, in order: process, CRM, AI. Each stands beside a picture of what the team gets. */
export function Bento({ id, title, text, items, children }: { id?: string; title: string; text?: string; items: { title: string; body: ReactNode }[]; children?: ReactNode }) {
  const pictures = [<ProcessSheet key="process" />, <CrmSheet key="crm" />, <PromptSheet key="ai" />];
  return (
    <section id={id} className="on-dark deep-glow text-white">
      <div className="wrap section-y">
        <div className="text-center">
          <h2 className="wide mx-auto max-w-[24ch] text-section">{title}</h2>
          {text && <p className="mx-auto mt-4 max-w-[42rem] text-lead text-ink-muted">{text}</p>}
        </div>
        <ol className="bento">
          {items.map((p, i) => (
            <li key={p.title}>
              <div className="p-6 sm:p-9"><h3 className="wide text-2xl">{i + 1}. {p.title}</h3>{p.body}</div>
              <div className="bento-picture">{pictures[i]}</div>
            </li>
          ))}
        </ol>
        {children && <div className="mt-10 text-center">{children}</div>}
      </div>
    </section>
  );
}
