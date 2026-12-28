/** A headline with its key phrase in green. One per page. */
export function Accented({ text, part }: { text: string; part?: string }) {
  const [before, after] = part ? text.split(part) : [text];
  if (after === undefined) return text;
  return <>{before}<span className="text-accent">{part}</span>{after}</>;
}
