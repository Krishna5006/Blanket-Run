// Form input component - Blanket Run style

import { InputHTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helperText, id, ...props }, ref) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="block text-sm font-bold mb-1">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={clsx(
            'w-full px-3 py-2 border-3 border-black transition-colors',
            'focus:outline-none focus:ring-2 focus:ring-br-royal/50',
            error
              ? 'border-br-red bg-br-red/5'
              : 'bg-white',
            props.disabled && 'opacity-50 cursor-not-allowed bg-gray-100',
            className
          )}
          {...props}
        />
        {error && (
          <p className="mt-1 text-sm text-br-red font-medium">{error}</p>
        )}
        {helperText && !error && (
          <p className="mt-1 text-xs text-gray-600">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
