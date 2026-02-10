'use client';

import { HTMLAttributes, forwardRef } from 'react';

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'subtle' | 'strong' | 'bordered';
  hover?: boolean;
  glow?: boolean;
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className = '', variant = 'default', hover = true, glow = false, children, ...props }, ref) => {
    const variants = {
      default: 'glass-card',
      subtle: 'glass-subtle rounded-xl',
      strong: 'glass-strong rounded-xl',
      bordered: 'glass-card border-gradient',
    };

    const hoverClass = hover ? '' : '[&]:hover:transform-none [&]:hover:shadow-none';
    const glowClass = glow ? 'glow-emerald' : '';

    return (
      <div
        ref={ref}
        className={`p-6 ${variants[variant]} ${hoverClass} ${glowClass} ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  }
);

GlassCard.displayName = 'GlassCard';

interface GlassCardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
}

export const GlassCardHeader = forwardRef<HTMLDivElement, GlassCardHeaderProps>(
  ({ className = '', icon, children, ...props }, ref) => (
    <div ref={ref} className={`flex items-center gap-3 mb-4 ${className}`} {...props}>
      {icon && (
        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
          {icon}
        </div>
      )}
      <div className="flex-1">{children}</div>
    </div>
  )
);

GlassCardHeader.displayName = 'GlassCardHeader';

export const GlassCardTitle = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className = '', children, ...props }, ref) => (
    <h3 ref={ref} className={`text-lg font-semibold text-white ${className}`} {...props}>
      {children}
    </h3>
  )
);

GlassCardTitle.displayName = 'GlassCardTitle';

export const GlassCardDescription = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  ({ className = '', children, ...props }, ref) => (
    <p ref={ref} className={`text-sm text-gray-400 ${className}`} {...props}>
      {children}
    </p>
  )
);

GlassCardDescription.displayName = 'GlassCardDescription';

export const GlassCardContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className = '', children, ...props }, ref) => (
    <div ref={ref} className={className} {...props}>
      {children}
    </div>
  )
);

GlassCardContent.displayName = 'GlassCardContent';

export const GlassCardFooter = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className = '', children, ...props }, ref) => (
    <div ref={ref} className={`mt-4 pt-4 border-t border-white/5 ${className}`} {...props}>
      {children}
    </div>
  )
);

GlassCardFooter.displayName = 'GlassCardFooter';
