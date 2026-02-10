'use client';

import { InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  variant?: 'default' | 'glass';
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', error, variant = 'default', ...props }, ref) => {
    const variants = {
      default: `
        bg-gray-800 border-gray-700
        focus:ring-emerald-500 focus:border-emerald-500/50
      `,
      glass: `
        bg-white/5 border-white/10
        backdrop-blur-sm
        focus:ring-emerald-500/50 focus:border-emerald-500/30
        focus:bg-white/[0.07]
      `,
    };

    return (
      <div className="w-full">
        <input
          ref={ref}
          className={`
            w-full px-4 py-3 rounded-xl border
            text-white placeholder-gray-500
            focus:outline-none focus:ring-2
            transition-all duration-200
            ${variants[variant]}
            ${error ? 'border-red-500/50 focus:ring-red-500/50 focus:border-red-500/50' : ''}
            ${className}
          `}
          {...props}
        />
        {error && (
          <p className="mt-2 text-sm text-red-400">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
