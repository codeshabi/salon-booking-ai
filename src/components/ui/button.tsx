import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type ButtonHTMLAttributes, type ReactElement, cloneElement, Children } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 disabled:pointer-events-none disabled:opacity-50 overflow-hidden",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-primary text-white shadow-lg hover:shadow-glow hover:scale-[1.02] active:scale-[0.98]",
        accent:
          "bg-accent text-accent-foreground shadow-lg hover:shadow-glow-accent hover:scale-[1.02] active:scale-[0.98]",
        outline:
          "border border-border bg-transparent text-foreground hover:bg-surface hover:border-primary/50",
        ghost: "bg-transparent text-foreground hover:bg-surface",
        glass: "glass text-foreground hover:bg-surface-2",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-sm",
        lg: "h-14 px-8 text-base",
        xl: "h-16 px-10 text-lg",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild, children, ...props }, ref) => {
    if (asChild) {
      const child = Children.only(children) as ReactElement<Record<string, unknown>>;
      return cloneElement(child, {
        ...props,
        className: cn(buttonVariants({ variant, size }), className, child.props.className as string),
      });
    }
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
