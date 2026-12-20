// Blanket Run style card component

import { HTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  noBorder?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, noBorder, children, ...props }, ref) => {
    const baseClasses = 'bg-white p-5';
    const borderClasses = noBorder ? '' : 'border-4 border-black';

    return (
      <div
        ref={ref}
        className={clsx(
          baseClasses,
          borderClasses,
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
