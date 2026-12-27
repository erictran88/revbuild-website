export function PageHeader({ title, intro, children }: { title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <header className="wrap pt-[clamp(3rem,7vw,6.5rem)] pb-[clamp(2.5rem,5vw,4.5rem)]">
      <h1 className="wide max-w-[18ch] text-title sm:max-w-[22ch]">{title}</h1>
      {intro && <p className="mt-6 max-w-[42rem] text-lead text-muted">{intro}</p>}
      {children}
    </header>
  );
}
