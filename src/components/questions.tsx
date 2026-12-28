/** Questions and answers, all open, with the heading beside them. */
export function Questions({ title, items, className }: { className?: string; title: string; items: { title: string; text: string }[] }) {
  return (
    <section className={className}>
      <div className="wrap section-y grid gap-x-16 gap-y-7 lg:grid-cols-[1fr_2fr]">
        <h2 className="wide text-section">{title}</h2>
        <div className="border-b border-line">
          {items.map((q) => <div key={q.title} className="border-t border-line py-5"><h3 className="font-semibold">{q.title}</h3><p className="mt-1.5 text-muted">{q.text}</p></div>)}
        </div>
      </div>
    </section>
  );
}
