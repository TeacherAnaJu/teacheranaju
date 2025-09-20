import React from 'react';
import { cn } from '../../lib/utils';

const Button = React.forwardRef(({ 
  className, 
  variant = "default", 
  size = "default", 
  children, 
  ...props 
}, ref) => {
  const baseClasses = "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";
  
  const variants = {
    default: "bg-brand-primary text-white hover:bg-brand-secondary shadow-lg hover:shadow-xl hover:-translate-y-0.5",
    secondary: "bg-brand-secondary text-white hover:bg-brand-primary shadow-lg hover:shadow-xl hover:-translate-y-0.5",
    accent: "bg-brand-accent text-brand-dark hover:bg-yellow-400 shadow-lg hover:shadow-xl hover:-translate-y-0.5",
    outline: "border-2 border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white",
    ghost: "text-brand-primary hover:bg-brand-primary/10",
  };
  
  const sizes = {
    default: "h-12 px-6 py-3 text-base",
    sm: "h-9 px-4 py-2 text-sm",
    lg: "h-14 px-8 py-4 text-lg",
    icon: "h-10 w-10",
  };

  return (
    <button
      className={cn(
        baseClasses,
        variants[variant],
        sizes[size],
        className
      )}
      ref={ref}
      {...props}
    >
      {children}
    </button>
  );
});

Button.displayName = "Button";

export { Button };

