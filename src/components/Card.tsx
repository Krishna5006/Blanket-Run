// Game-style card component

import { HTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
  interactive?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', interactive, children, ...props }, ref) => {
    const baseClasses = 'bg-white rounded-lg shadow-game border-b-4 p-4';
    
    const variantClasses = {
      default: 'border-gray-300',
      primary: 'border-primary',
      success: 'border-success',
      warning: 'border-warning',
      danger: 'border-danger',
    };

    const interactiveClasses = interactive
      ? 'cursor-pointer hover:shadow-game-hover hover:-translate-y-0.5 transition-all duration-150'
      : '';

    return (
      <div
        ref={ref}
        className={clsx(
          baseClasses,
          variantClasses[variant],
          interactiveClasses,
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';
