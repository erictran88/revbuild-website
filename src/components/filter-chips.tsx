"use client";

export function FilterChips<T extends string>({ label, options, value, onChange }: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className="min-h-11 rounded-full border border-control px-4 py-2 text-base leading-tight font-medium transition-colors hover:border-ink aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-white"
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
