import { site } from "@content/site";

const tones = {
  color: ["#1d7a54", "#55a980", "#f2a066"],
  onDark: ["#c5e6d2", "#ffffff", "#f2a066"],
} as const;

/** The letter R built from three blocks. The same drawing is in src/app/icon.svg and the files in brand/. */
export function Mark({ tone = "color", ...props }: { tone?: keyof typeof tones; className?: string; width?: number; height?: number }) {
  const [stem, bowl, leg] = tones[tone];
  return (
    <svg viewBox="9 7 47.5 50" aria-hidden="true" {...props}>
      <path d="M13.5 7h6a4.5 4.5 0 0 1 4.5 4.5v41a4.5 4.5 0 0 1-4.5 4.5h-6a4.5 4.5 0 0 1-4.5-4.5v-41a4.5 4.5 0 0 1 4.5-4.5Z" fill={stem} />
      <path d="M31.5 7H40a14 14 0 0 1 0 28h-8.5a4.5 4.5 0 0 1-4.5-4.5v-19a4.5 4.5 0 0 1 4.5-4.5Z" fill={bowl} />
      <path d="M31 38h10.5a5.5 5.5 0 0 1 4.5 2.3l9.8 13.8A1.85 1.85 0 0 1 54.3 57H42.2a5.5 5.5 0 0 1-4.5-2.3L27.3 41.5A2.2 2.2 0 0 1 29 38Z" fill={leg} />
    </svg>
  );
}

/** The name reads as two words: Rev, then Build in green. */
export function Logo({ onDark }: { onDark?: boolean }) {
  return (
    <span className="flex items-center gap-2 sm:gap-2.5">
      <Mark tone={onDark ? "onDark" : "color"} className="h-[1.375rem] w-auto sm:h-[1.6875rem]" />
      <span className="text-xl leading-none font-semibold tracking-[-0.01em] sm:text-2xl">{site.name.slice(0, 3)}<span className={onDark ? "text-green" : "text-accent"}>{site.name.slice(3)}</span></span>
    </span>
  );
}
