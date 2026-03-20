import { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "accent" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  className?: string;
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  className,
  ...props
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variants = {
    primary: "bg-[#0A1B49] text-white hover:bg-[#08153A] focus:ring-[#0A1B49]",
    accent: "bg-[#06B4C2] text-white hover:bg-[#0598a4] focus:ring-[#06B4C2]",
    outline: "border-2 border-[#0A1B49] text-[#0A1B49] hover:bg-[#0A1B49] hover:text-white focus:ring-[#0A1B49]",
    ghost: "text-[#0A1B49] hover:bg-slate-100 focus:ring-[#0A1B49]",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base duration-300 hover:-translate-y-1 shadow-md hover:shadow-lg",
    lg: "px-8 py-4 text-lg duration-300 hover:-translate-y-1 shadow-lg hover:shadow-xl",
  };

  const styles = cn(baseStyles, variants[variant], sizes[size], className);

  if (href) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }

  return (
    <button className={styles} {...props}>
      {children}
    </button>
  );
}
