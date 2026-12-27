import Link from "next/link";
import type { ComponentProps } from "react";

const base =
  "inline-flex min-h-12 items-center justify-center rounded-sm px-6 py-3 text-center font-semibold leading-tight transition-colors duration-150 disabled:cursor-wait disabled:opacity-70";

const variants = {
  primary: "bg-accent text-white hover:bg-accent-hover",
  outline: "border-2 border-ink text-ink hover:bg-ink hover:text-white",
  /** For accent and dark backgrounds */
  light: "bg-white text-ink hover:bg-accent-tint",
  ghost: "border-2 border-white text-white hover:bg-white hover:text-ink",
};
export type ButtonVariant = keyof typeof variants;

export const buttonClass = (variant: ButtonVariant = "primary", className = "") => `${base} ${variants[variant]} ${className}`;

export function ButtonLink({ variant, className, ...props }: ComponentProps<typeof Link> & { variant?: ButtonVariant }) {
  return <Link className={buttonClass(variant, className)} {...props} />;
}
