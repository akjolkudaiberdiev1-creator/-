import { cn } from "@/lib/utils";
import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type BaseProps = {
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  children: ReactNode;
  className?: string;
};

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type LinkButtonProps = BaseProps & {
  href: string;
};

const variantStyles = {
  primary:
    "bg-evergreen-600 text-white shadow-glow hover:bg-evergreen-500 active:bg-evergreen-700",
  secondary:
    "border border-line bg-surface/80 text-ink hover:border-evergreen-500 hover:text-evergreen-600 dark:hover:text-evergreen-300",
  ghost: "text-ink-soft hover:text-ink"
};

const sizeStyles = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base"
};

function classes(variant: BaseProps["variant"], size: BaseProps["size"], className?: string) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-evergreen-500 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas",
    variantStyles[variant ?? "primary"],
    sizeStyles[size ?? "md"],
    className
  );
}

export function Button({ variant, size, className, children, href, ...props }: ButtonProps | LinkButtonProps) {
  if (href) {
    return (
      <Link href={href} className={classes(variant, size, className)}>
        {children}
      </Link>
    );
  }
  return (
    <button className={classes(variant, size, className)} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
