import { Accented } from "@/components/accented";

export function PageHeader({ title, accent, intro, picture, children }: { title: string; accent?: string; intro?: string; picture?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <header className="glow"><div className="wrap flex items-center justify-between gap-16 pt-[clamp(2.5rem,5vw,4.5rem)] pb-[clamp(2rem,4vw,3rem)]">
      <div>
        <h1 className="wide max-w-[18ch] text-title sm:max-w-[22ch]"><Accented text={title} part={accent} /></h1>
        {intro && <p className="mt-6 max-w-[42rem] text-lead text-muted">{intro}</p>}
        {children}
      </div>
      {picture && <div className="hidden shrink-0 lg:block">{picture}</div>}
    </div></header>
  );
}
