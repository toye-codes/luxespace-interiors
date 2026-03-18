import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  href?: string;
  className?: string;
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  href,
  className,
  children,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center rounded-none px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300 hover:scale-[1.02] active:scale-95";

  const variants = {
    primary: "bg-brand-charcoal text-brand-cream hover:bg-black",
    outline:
      "border border-brand-charcoal bg-transparent text-brand-charcoal hover:bg-brand-charcoal hover:text-brand-cream",
    ghost: "bg-transparent text-brand-charcoal hover:opacity-75",
  };

  const classes = cn(baseStyles, variants[variant], className);

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
