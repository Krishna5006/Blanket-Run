// Form textarea component - Blanket Run style

import { TextareaHTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, helperText, id, ...props }, ref) => {
    const textareaId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`;

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={textareaId} className="block text-sm font-bold mb-1">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          className={clsx(
            'w-full px-3 py-2 border-3 border-black transition-colors resize-y',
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

Textarea.displayName = 'Textarea';
