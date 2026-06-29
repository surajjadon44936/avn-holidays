import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";

interface ButtonProps {
  href?: string;
  variant?: ButtonVariant;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}

const variants: Record<ButtonVariant, string> = {
  primary: "bg-ocean text-white hover:bg-ocean-dark shadow-warm",
  secondary: "bg-sunset text-charcoal hover:bg-coral hover:text-white shadow-warm",
  outline: "border-2 border-ocean text-ocean hover:bg-ocean hover:text-white",
  ghost: "text-ocean hover:bg-sand",
};

export function Button({
  href,
  variant = "primary",
  children,
  className,
  onClick,
  type = "button",
  disabled,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all",
    variants[variant],
    disabled && "pointer-events-none opacity-50",
    className
  );

  if (href) {
    const isExternal = href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http");
    if (isExternal) {
      return (
        <a href={href} className={classes}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
