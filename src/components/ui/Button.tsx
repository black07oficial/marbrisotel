import React from "react";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  withArrow?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant = "primary", size = "md", withArrow = true, children, ...props },
    ref
  ) => {
    return (
      <button
        ref={ref}
        className={cn(
          "group inline-flex items-center justify-center uppercase tracking-widest transition-colors duration-300 font-medium",
          // Variants
          variant === "primary" && "bg-[var(--color-accent)] text-white hover:bg-black/80",
          variant === "secondary" && "bg-white text-[var(--color-primary)] hover:bg-gray-100",
          variant === "outline" && "border border-white text-white hover:bg-white hover:text-[var(--color-primary)]",
          variant === "ghost" && "bg-transparent hover:bg-black/5 text-current",
          // Sizes
          size === "sm" && "px-4 py-2 text-xs",
          size === "md" && "px-6 py-3 text-sm",
          size === "lg" && "px-8 py-4 text-base",
          className
        )}
        {...props}
      >
        {children}
        {withArrow && (
          <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
