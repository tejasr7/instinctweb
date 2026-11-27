import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const button = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red",
  {
    variants: {
      variant: {
        ink: "bg-ink text-bg hover:bg-red hover:text-white",
        soft: "bg-panel text-ink hover:bg-panel2",
        red: "bg-red text-white hover:bg-white hover:text-ink",
        light: "bg-bg text-ink hover:bg-white",
        ghost: "bg-white/10 text-bg hover:bg-white/20",
      },
      size: { sm: "h-10 px-5 text-sm", md: "h-11 px-6 text-[15px]", lg: "h-14 px-8 text-base" },
    },
    defaultVariants: { variant: "ink", size: "md" },
  }
);
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof button> { asChild?: boolean }
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, asChild, ...p }, ref) => {
  const C = asChild ? Slot : "button";
  return <C ref={ref} className={cn(button({ variant, size }), className)} {...p} />;
});
Button.displayName = "Button";
