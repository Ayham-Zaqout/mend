import Link from "next/link";
import { Loader2 } from "lucide-react";

const base =
  "inline-flex items-center justify-center gap-2 rounded-[0.625rem] border font-semibold transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-55";

const variants = {
  primary: "border-primary bg-primary text-white hover:bg-primary-hover",
  accent: "border-accent-ink bg-accent-ink text-white hover:bg-accent",
  secondary:
    "border-border-strong bg-surface text-foreground hover:border-primary hover:bg-primary-soft",
  ghost:
    "border-transparent bg-transparent text-foreground-muted hover:bg-surface-muted hover:text-foreground",
  danger: "border-danger/30 bg-danger-soft text-danger-ink hover:border-danger",
  light: "border-white bg-white text-primary hover:bg-primary-soft",
  outlineLight: "border-white/30 bg-transparent text-white hover:bg-white/10",
};

const sizes = {
  sm: "min-h-9 px-3 text-[0.8125rem]",
  md: "min-h-11 px-4 text-sm",
  lg: "min-h-12 px-5 text-sm",
};

export function buttonClasses({ variant = "primary", size = "md", className = "" } = {}) {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`;
}

export default function Button({
  variant,
  size,
  loading = false,
  className,
  children,
  disabled,
  href,
  ...props
}) {
  const classes = buttonClasses({ variant, size, className });
  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <button
      type="button"
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <Loader2 size={16} className="animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
}
