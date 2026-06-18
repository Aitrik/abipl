"use client";

import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

type ButtonProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    href?: undefined;
  };

type LinkProps = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    href: string;
  };

export type ButtonComponentProps = ButtonProps | LinkProps;

const cn = (...parts: Array<string | false | undefined>) =>
  parts.filter(Boolean).join(" ");

const base =
  "group relative inline-flex items-center justify-center overflow-hidden rounded-full cursor-pointer font-semibold tracking-wide " +
  "transition-[transform,background-color,box-shadow,color] duration-300 ease-out " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white/20 " +
  "active:scale-[0.97] active:transition-none " +
  "disabled:pointer-events-none disabled:opacity-50 " +
  "motion-reduce:transition-none motion-reduce:hover:translate-y-0";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-[#8BC34A] text-[#16280f] shadow-md hover:-translate-y-0.5 hover:bg-[#7bb33a] hover:shadow-xl focus-visible:ring-[#8BC34A]",
  secondary:
    "bg-[#2F6B2F] text-white shadow-md hover:-translate-y-0.5 hover:bg-[#255524] hover:shadow-xl focus-visible:ring-[#2F6B2F]",
  outline:
    "border-2 border-[#2F6B2F] text-[#2F6B2F] bg-transparent hover:-translate-y-0.5 hover:bg-[#2F6B2F] hover:text-white focus-visible:ring-[#2F6B2F]",
  ghost:
    "bg-transparent text-current hover:bg-current/10 focus-visible:ring-current/40",
};

const SIZES: Record<Size, string> = {
  sm: "h-9 gap-1.5 px-4 text-sm",
  md: "h-11 gap-2 px-6 text-sm sm:text-base",
  lg: "h-14 gap-2.5 px-8 text-base sm:text-lg",
};

export default function Button({
  variant = "primary",
  size = "md",
  fullWidth,
  className,
  children,
  ...rest
}: ButtonComponentProps) {
  const classes = cn(
    base,
    VARIANTS[variant],
    SIZES[size],
    fullWidth && "w-full",
    className,
  );

  const inner = (
    <>
      {/* Shine sweep on hover */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -translate-x-[120%] skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[120%] motion-reduce:hidden"
      />
      <span className="relative z-10 inline-flex items-center gap-[inherit]">
        {children}
      </span>
    </>
  );

  if (typeof rest.href === "string") {
    const { href, ...anchorRest } = rest as LinkProps;
    return (
      <Link href={href} className={classes} {...anchorRest}>
        {inner}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonProps)}>
      {inner}
    </button>
  );
}
