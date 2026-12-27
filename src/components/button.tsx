import Link from "next/link";
import type { ComponentProps } from "react";

const base =
  "inline-flex items-center justify-center rounded-full text-center font-semibold leading-tight transition-colors duration-150 disabled:cursor-wait disabled:opacity-70";

/** `size` is separate so a smaller button never fights with the default one. */
const sizes = { md: "min-h-12 px-6 py-3", sm: "min-h-11 px-5 py-2 text-[0.9375rem]" };

const variants = {
  primary: "bg-accent text-white shadow-button hover:bg-accent-hover",
  outline: "border border-line bg-white text-ink shadow-card hover:border-ink",
  dark: "bg-ink text-white hover:bg-accent",
  /** For accent and dark backgrounds */
  light: "bg-white text-ink hover:bg-accent-tint",
  ghost: "border-2 border-white text-white hover:bg-white hover:text-ink",
};
export type ButtonVariant = keyof typeof variants;

export const buttonClass = (variant: ButtonVariant = "primary", className = "", size: keyof typeof sizes = "md") => `${base} ${sizes[size]} ${variants[variant]} ${className}`;

export function ButtonLink({ variant, size, className, ...props }: ComponentProps<typeof Link> & { variant?: ButtonVariant; size?: keyof typeof sizes }) {
  return <Link className={buttonClass(variant, className, size)} {...props} />;
}
