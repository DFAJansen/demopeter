import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost" | "warn";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: "md" | "lg";
}

const variantClasses: Record<Variant, string> = {
  primary: "bg-primary text-white hover:brightness-95",
  secondary:
    "bg-surface-muted text-ink hover:bg-[#e4e4de] border border-transparent",
  ghost: "bg-transparent text-accent hover:bg-surface-soft",
  warn: "bg-warn text-ink hover:brightness-95",
};

const sizeClasses = {
  md: "py-3.5 px-5 text-base",
  lg: "py-5 px-8 text-lg",
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`rounded-full font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    />
  );
}
