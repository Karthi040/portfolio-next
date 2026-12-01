
"use client";

import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

type ButtonVariant = "primary" | "secondary" | "text";

type SharedProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
};

type LinkButtonProps = SharedProps & {
  href: string;
  type?: never;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">;

type NativeButtonProps = SharedProps & {
  href?: never;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

const styles: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--accent)] text-[#14213d] hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(255,113,57,0.22)]",
  secondary:
    "border border-[var(--foreground)] bg-transparent text-[var(--foreground)] hover:-translate-y-1 hover:bg-[var(--foreground)] hover:text-[var(--background)]",
  text: "text-[var(--foreground)] underline decoration-[var(--primary)] underline-offset-4 hover:text-[var(--primary)]",
};

function getButtonClasses(variant: ButtonVariant, className: string) {
  return `inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 text-sm font-bold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)] ${styles[variant]} ${className}`;
}

export function Button(props: LinkButtonProps | NativeButtonProps) {
  if ("href" in props && typeof props.href === "string") {
    const {
      children,
      variant = "primary",
      className = "",
      href,
      ...linkProps
    } = props;

    return (
      <Link
        href={href}
        className={getButtonClasses(variant, className)}
        {...linkProps}
      >
        {children}
      </Link>
    );
  }

  const {
    children,
    variant = "primary",
    className = "",
    ...buttonProps
  } = props;

  return (
    <button
      className={getButtonClasses(variant, className)}
      {...buttonProps}
    >
      {children}
    </button>
  );
}