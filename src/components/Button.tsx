// Game-style button component

import { ButtonHTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', fullWidth, children, disabled, ...props }, ref) => {
    const baseClasses = 'font-bold uppercase tracking-wide transition-all duration-150 shadow-game active:shadow-game-active active:translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:translate-y-0';
    
    const variantClasses = {
      primary: 'bg-primary text-white hover:bg-primary-dark border-b-4 border-primary-dark',
      secondary: 'bg-secondary text-white hover:bg-secondary-dark border-b-4 border-secondary-dark',
      success: 'bg-success text-white hover:bg-success-dark border-b-4 border-success-dark',
      danger: 'bg-danger text-white hover:bg-danger-dark border-b-4 border-danger-dark',
      warning: 'bg-warning text-dark hover:bg-warning-dark border-b-4 border-warning-dark',
      outline: 'bg-white text-secondary border-2 border-secondary hover:bg-light-dark',
    };

    const sizeClasses = {
      sm: 'px-3 py-1.5 text-xs rounded',
      md: 'px-4 py-2 text-sm rounded-lg',
      lg: 'px-6 py-3 text-base rounded-xl',
    };

    return (
      <button
        ref={ref}
        className={clsx(
          baseClasses,
          variantClasses[variant],
          sizeClasses[size],
          fullWidth && 'w-full',
          className
        )}
        disabled={disabled}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
