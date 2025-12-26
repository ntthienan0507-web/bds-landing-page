"use client";

import { cn } from "@/lib/utils";
import { InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  variant?: "default" | "dark" | "minimal";
}

const variantStyles = {
  default: {
    label: "text-foreground",
    input: "bg-white border-border text-gray-900 placeholder:text-muted focus:border-primary focus:ring-primary/20",
    error: "text-red-500",
  },
  dark: {
    label: "text-gray-300",
    input: "bg-gray-800 border-gray-600 text-white placeholder:text-gray-400 focus:border-amber-500 focus:ring-amber-500/20",
    error: "text-red-400",
  },
  minimal: {
    label: "text-gray-400 uppercase tracking-wider text-xs",
    input: "bg-transparent border-gray-600 text-white placeholder:text-gray-500 focus:border-white focus:ring-white/10",
    error: "text-red-400",
  },
};

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, variant = "default", ...props }, ref) => {
    const styles = variantStyles[variant];

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={id}
            className={cn("mb-1.5 block text-sm font-medium", styles.label)}
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={id}
          className={cn(
            "w-full rounded-lg border px-4 py-3 text-base transition-colors",
            "focus:outline-none focus:ring-2",
            "disabled:cursor-not-allowed disabled:opacity-50",
            styles.input,
            error && "border-red-500 focus:border-red-500 focus:ring-red-500/20",
            className
          )}
          {...props}
        />
        {error && <p className={cn("mt-1 text-sm", styles.error)}>{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";

export { Input };
