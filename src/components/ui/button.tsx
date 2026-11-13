import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/** shadcn Button, tuned to the brand: square edges, mono uppercase labels, red glow. */
const buttonVariants = cva(
  "glow-cta inline-flex items-center justify-center gap-2 whitespace-nowrap border font-mono uppercase tracking-[0.22em] cursor-pointer transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-3 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "border-primary bg-primary text-primary-foreground hover:bg-primary/90",
        invert: "border-foreground bg-foreground text-background hover:border-primary hover:bg-primary hover:text-primary-foreground",
        destructive: "border-primary bg-primary text-primary-foreground hover:bg-primary/90",
        outline: "border-border bg-transparent text-foreground hover:border-foreground",
        "outline-primary": "border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground",
        secondary: "border-border bg-transparent text-muted-foreground hover:border-foreground hover:text-foreground",
        ghost: "border-transparent shadow-none hover:bg-foreground/5",
        link: "border-transparent text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 text-[11px]",
        sm: "h-8 px-3 text-[10px] tracking-[0.18em]",
        lg: "h-11 px-6 text-xs",
        icon: "h-9 w-9",
        "icon-sm": "h-8 w-8 p-0",
        "icon-xs": "h-6 w-6 p-0",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
