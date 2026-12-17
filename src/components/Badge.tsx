// Badge component for status indicators

import { HTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info';
  size?: 'sm' | 'md' | 'lg';
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', size = 'md', children, ...props }, ref) => {
    const baseClasses = 'inline-flex items-center font-bold uppercase tracking-wide border-2 rounded-full';
    
    const variantClasses = {
      default: 'bg-gray-100 text-gray-700 border-gray-300',
      primary: 'bg-primary/10 text-primary border-primary',
      success: 'bg-success/10 text-success border-success',
      warning: 'bg-warning/10 text-warning border-warning',
      danger: 'bg-danger/10 text-danger border-danger',
      info: 'bg-secondary/10 text-secondary border-secondary',
    };

    const sizeClasses = {
      sm: 'px-2 py-0.5 text-xs',
      md: 'px-3 py-1 text-sm',
      lg: 'px-4 py-1.5 text-base',
    };

    return (
      <span
        ref={ref}
        className={clsx(
          baseClasses,
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';
