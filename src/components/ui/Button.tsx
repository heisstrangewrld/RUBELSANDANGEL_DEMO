import React from "react";
import { cn } from "@/lib/utils/cn";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "forest" | "danger";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[#E50914] text-white hover:bg-[#F41B26] active:scale-[0.98] shadow-sm",
  secondary:
    "border border-[#2A2A2A] bg-[#1E1E1E] text-white hover:bg-[#262626] active:scale-[0.98] shadow-sm",
  forest:
    "bg-[#314A37] text-white hover:bg-[#3b5942] active:scale-[0.98] shadow-sm",
  outline:
    "border border-[#2A2A2A] bg-[#151515] text-white hover:border-[#E50914]/60 hover:bg-[#1E1E1E] active:scale-[0.98]",
  ghost:
    "bg-transparent text-white hover:bg-[#1E1E1E] active:scale-[0.98]",
  danger:
    "bg-red-700 text-white hover:bg-red-800 active:scale-[0.98] shadow-sm",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-xs rounded-xl",
  md: "h-11 px-5 text-sm rounded-2xl",
  lg: "h-13 px-6 text-base rounded-2xl",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50914] disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {isLoading && (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        )}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
