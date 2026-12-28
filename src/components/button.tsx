import Link from "next/link";
import type { ComponentProps } from "react";

const base =
  "inline-flex min-h-12 items-center justify-center rounded-sm px-6 py-3 text-center font-medium leading-tight transition-colors duration-150 disabled:cursor-wait disabled:opacity-70";

const variants = {
  primary: "bg-ink text-white hover:bg-accent",
  outline: "border border-ink text-ink hover:bg-ink hover:text-white",
  /** For washed fields */
  line: "border border-ink text-ink hover:bg-white",
  /** For dark fields */
  light: "bg-white text-ink hover:bg-bright",
  ghost: "border border-white text-white hover:bg-white hover:text-ink",
};
export type ButtonVariant = keyof typeof variants;

export const buttonClass = (variant: ButtonVariant = "primary", className = "") => `${base} ${variants[variant]} ${className}`;

export function ButtonLink({ variant, className, ...props }: ComponentProps<typeof Link> & { variant?: ButtonVariant }) {
  return <Link className={buttonClass(variant, className)} {...props} />;
}
