"use client";

import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", href, children, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center font-body font-semibold rounded-md transition-all duration-300 hover:-translate-y-px focus:outline-none focus:ring-2 focus:ring-gold/50";

    const variants = {
      primary: "bg-gold text-white hover:bg-gold-light shadow-lg hover:shadow-xl",
      outline: "border-2 border-white text-white hover:bg-white hover:text-navy",
      ghost: "text-gold hover:text-gold-light underline-offset-4 hover:underline",
    };

    const sizes = {
      sm: "px-4 py-2 text-body-sm",
      md: "px-5 py-2.5 text-body",
      lg: "px-7 py-3.5 text-body",
    };

    const classes = cn(baseStyles, variants[variant], sizes[size], className);

    if (href) {
      return (
        <a href={href} className={classes}>
          {children}
        </a>
      );
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
