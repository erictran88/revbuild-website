import type { IconName } from "@content/roadmap";

type Props = { className?: string };
const line = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Small line icons. They take the color of the text around them. */
const paths = {
  arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
  open: <path d="M8 16 16 8m-6.5 0H16v6.5" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  chat: <path d="M20 11.500a7.5 7.5 0 0 1-11 6.600L4 20l1.7-4.500A7.5 7.5 0 1 1 20 11.500Z" />,
  sales: <path d="M4 20h16M7 16v-4m5 4V8m5 8v-6M5 8l5-4 4 2.500L19 3" />,
  marketing: <path d="M4 10v4h3l8 4V6l-8 4H4Zm14-1.500a5 5 0 0 1 0 7" />,
  operations: <path d="M5 7h9m-9 10h5m4 0h5M18 7h1M16 5v4M12 15v4" />,
  user: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0" />,
  team: <path d="M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-6 9a6 6 0 0 1 12 0m1-9a3 3 0 0 0 0-6m5 15a6 6 0 0 0-4-5.7" />,
  flow: <path d="M4 5h6v5H4zM14 14h6v5h-6zM7 10v6.500h7" />,
  gear: <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm0-12v3m0 12v3M3 12h3m12 0h3M5.6 5.600l2.2 2.200m8.4 8.4 2.2 2.200m0-12.8-2.2 2.200m-8.4 8.4-2.2 2.2" />,
  mail: <path d="M4 6h16v12H4zm0 1 8 6 8-6" />,
  phone: <path d="M6 4h3l1.5 4L8.5 9.500a11 11 0 0 0 6 6L16 13.500l4 1.500v3a2 2 0 0 1-2 2A14 14 0 0 1 4 6a2 2 0 0 1 2-2Z" />,
};
export type LineIcon = keyof typeof paths;

export function Icon({ name, className = "size-5" }: Props & { name: LineIcon }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...line}>{paths[name]}</svg>;
}

/** Colored icon of each week. */
const art: Record<IconName, React.ReactNode> = {
  chat: (
    <>
      <path d="M8 6h22a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6H18l-8 7v-7H8a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6Z" fill="#3b5bff" />
      <path d="M22 18h18a6 6 0 0 1 6 6v9a6 6 0 0 1-6 6v6l-7-6H22a6 6 0 0 1-6-6v-9a6 6 0 0 1 6-6Z" fill="#8fb0ff" />
      <path d="M23 26h16M23 32h10" stroke="#17309f" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  search: (
    <>
      <path d="M6 14h18v26H6z" fill="#ffb648" /><path d="M24 22h12v18H24z" fill="#f08a1d" />
      <path d="M10 19h4m3 0h3m-10 6h4m3 0h3m-10 6h4m3 0h3" stroke="#7a3d00" strokeWidth="2.5" />
      <circle cx="31" cy="19" r="10" fill="#fff" stroke="#2b2f3a" strokeWidth="4" /><path d="m38.5 26.5 7 7" stroke="#2b2f3a" strokeWidth="5" strokeLinecap="round" />
      <circle cx="31" cy="17" r="3" fill="#f08a1d" /><path d="M25.5 24.500a5.5 5.5 0 0 1 11 0" fill="#f08a1d" />
    </>
  ),
  calendar: (
    <>
      <rect x="5" y="9" width="38" height="34" rx="6" fill="#d8f3e4" /><path d="M5 15a6 6 0 0 1 6-6h26a6 6 0 0 1 6 6v4H5Z" fill="#12a669" />
      <path d="M15 5v8m18-8v8" stroke="#0b6b43" strokeWidth="4" strokeLinecap="round" /><path d="m16 30 6 6 11-11" stroke="#12a669" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="12" width="38" height="28" rx="5" fill="#ff7a6b" /><path d="M3 17a5 5 0 0 1 5-5h28a5 5 0 0 1 5 5L22 30Z" fill="#ffb3a8" />
      <circle cx="38" cy="12" r="9" fill="#d92f1f" /><path d="m34 12 3 3 5-6" stroke="#fff" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  pen: (
    <>
      <rect x="6" y="5" width="28" height="38" rx="5" fill="#ecdcff" /><path d="M12 14h16M12 21h16M12 28h9" stroke="#8b45e6" strokeWidth="3" strokeLinecap="round" />
      <path d="m22 36 2-8 15-15 6 6-15 15Z" fill="#8b45e6" /><path d="m35 17 6 6 4-4-6-6Z" fill="#5a1fb0" /><path d="m22 36 2-8 6 6Z" fill="#ffd28a" />
    </>
  ),
  chip: (
    <>
      <path d="M16 3v42M24 3v42M32 3v42M3 16h42M3 24h42M3 32h42" stroke="#14181f" strokeWidth="2.8" strokeLinecap="round" />
      <rect x="9" y="9" width="30" height="30" rx="7" fill="#14181f" />
      <path d="m16 30 4.5-12h1.500l4.5 12M17.7 26h7.100M31 18v12" stroke="#2fe3c0" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
};

export function WeekIcon({ name, className = "size-11" }: Props & { name: IconName }) {
  return <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>{art[name]}</svg>;
}
