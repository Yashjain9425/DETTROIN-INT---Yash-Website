import React, { type ButtonHTMLAttributes, type ForwardRefRenderFunction } from "react";
import { motion } from "framer-motion";
import { cn } from "../utils/cn";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "text";
  size?: "sm" | "md" | "lg";
  animate?: boolean;
}

const ButtonRef: ForwardRefRenderFunction<HTMLButtonElement, ButtonProps> = (
  { className, variant = "primary", size = "md", animate = true, children, ...props },
  ref
) => {
  const baseStyles = "inline-flex items-center justify-center font-sans font-semibold rounded-lg transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-accent-green focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-accent-green hover:bg-accent-green-light text-white shadow-md hover:shadow-lg",
    secondary: "bg-primary hover:bg-primary-dark text-white shadow-md hover:shadow-lg",
    outline: "border border-primary text-primary hover:bg-primary/5 bg-transparent",
    text: "text-primary hover:text-accent-green bg-transparent p-0 underline-offset-4 hover:underline",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-5 py-2.5 text-base",
    lg: "px-7 py-3.5 text-lg",
  };

  const Component = animate ? motion.button : "button";
  const motionProps = animate
    ? {
        whileHover: { scale: 1.02 },
        whileTap: { scale: 0.98 },
      }
    : {};

  return (
    // @ts-ignore
    <Component
      ref={ref}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...motionProps}
      {...props}
    >
      {children}
    </Component>
  );
};

export const Button = React.forwardRef(ButtonRef);
