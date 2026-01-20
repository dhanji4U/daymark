import { Slot } from "@radix-ui/react-slot";
import { ButtonHTMLAttributes } from "react";
import { cn } from "../lib/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    asChild?: boolean;
    variant?: "primary" | "secondary" | "outline" | "ghost" | "destructive";
    size?: "sm" | "md" | "lg" | "icon";
    loading?: boolean;
    ref?: React.Ref<HTMLButtonElement>;
}

export const Button = ({
    className = "",
    asChild = false,
    size = "md",
    variant = "primary",
    loading = false,
    disabled,
    ref,
    children,
    ...props
}: ButtonProps) => {


    const baseStyles = [
        "inline-flex items-center justify-center gap-2 cursor-pointer",
        "font-medium rounded-md",
        "transition-colors duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "disabled:pointer-events-none disabled:opacity-50",
    ].join(" ");

    const variants = {
        primary: "bg-brand-500 text-white hover:bg-brand-600 active:bg-brand-700",
        secondary: "bg-neutral-800 text-foreground hover:bg-neutral-700 active:bg-neutral-600",
        outline: "border border-border bg-transparent text-foreground hover:bg-surface-raised active:bg-surface-overlay",
        ghost: "bg-transparent text-foreground hover:bg-surface-raised active:bg-surface-overlay",
        destructive: "bg-error-500 text-white hover:bg-error-600 active:bg-error-700",
    };

    const sizes = {
        sm: "h-8 px-3 text-sm",
        md: "h-10 px-4 text-sm",
        lg: "h-12 px-6 text-base",
        icon: "h-10 w-10 p-0",
    };

    if (asChild) {
        return (
            <Slot
                className={cn(baseStyles, variants[variant], sizes[size], className)}
                ref={ref}
                {...props}
            >
                {children}
            </Slot>
        );
    }

    return (
        <button
            className={cn(baseStyles, variants[variant], sizes[size], className)}
            ref={ref}
            disabled={disabled || loading}
            {...props}
        >
            {loading && (
                <svg
                    className="animate-spin h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                >
                    <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                    />
                    <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                </svg>
            )}
            {children}
        </button>
    );
};
