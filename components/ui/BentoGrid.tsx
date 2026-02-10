'use client';

import { HTMLAttributes, forwardRef } from 'react';

interface BentoGridProps extends HTMLAttributes<HTMLDivElement> {
  columns?: 2 | 3 | 4;
  gap?: 'sm' | 'md' | 'lg';
}

export const BentoGrid = forwardRef<HTMLDivElement, BentoGridProps>(
  ({ className = '', columns = 4, gap = 'md', children, ...props }, ref) => {
    const gapSizes = {
      sm: 'gap-2',
      md: 'gap-4',
      lg: 'gap-6',
    };

    const columnClasses = {
      2: 'grid-cols-1 md:grid-cols-2',
      3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
      4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
    };

    return (
      <div
        ref={ref}
        className={`grid ${columnClasses[columns]} ${gapSizes[gap]} auto-rows-[minmax(120px,auto)] ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  }
);

BentoGrid.displayName = 'BentoGrid';

type BentoSize = '1x1' | '2x1' | '1x2' | '2x2' | '3x1' | '4x1' | 'full';

interface BentoItemProps extends HTMLAttributes<HTMLDivElement> {
  size?: BentoSize;
}

export const BentoItem = forwardRef<HTMLDivElement, BentoItemProps>(
  ({ className = '', size = '1x1', children, ...props }, ref) => {
    const sizeClasses: Record<BentoSize, string> = {
      '1x1': 'col-span-1 row-span-1',
      '2x1': 'col-span-1 md:col-span-2 row-span-1',
      '1x2': 'col-span-1 row-span-1 md:row-span-2',
      '2x2': 'col-span-1 md:col-span-2 row-span-1 md:row-span-2',
      '3x1': 'col-span-1 md:col-span-2 lg:col-span-3 row-span-1',
      '4x1': 'col-span-1 md:col-span-2 lg:col-span-4 row-span-1',
      'full': 'col-span-full row-span-1',
    };

    return (
      <div
        ref={ref}
        className={`min-h-[120px] ${sizeClasses[size]} ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  }
);

BentoItem.displayName = 'BentoItem';

// Pre-styled Bento Card that combines BentoItem with GlassCard styling
interface BentoCardProps extends BentoItemProps {
  hover?: boolean;
  glow?: boolean;
}

export const BentoCard = forwardRef<HTMLDivElement, BentoCardProps>(
  ({ className = '', size = '1x1', hover = true, glow = false, children, ...props }, ref) => {
    const sizeClasses: Record<BentoSize, string> = {
      '1x1': 'col-span-1 row-span-1',
      '2x1': 'col-span-1 md:col-span-2 row-span-1',
      '1x2': 'col-span-1 row-span-1 md:row-span-2',
      '2x2': 'col-span-1 md:col-span-2 row-span-1 md:row-span-2',
      '3x1': 'col-span-1 md:col-span-2 lg:col-span-3 row-span-1',
      '4x1': 'col-span-1 md:col-span-2 lg:col-span-4 row-span-1',
      'full': 'col-span-full row-span-1',
    };

    const hoverClass = hover
      ? 'hover:border-white/15 hover:bg-white/[0.04] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20'
      : '';
    const glowClass = glow ? 'glow-emerald' : '';

    return (
      <div
        ref={ref}
        className={`
          min-h-[120px] p-6 rounded-xl
          bg-gradient-to-br from-white/[0.03] to-white/[0.01]
          backdrop-blur-sm border border-white/[0.06]
          transition-all duration-300 ease-out
          ${sizeClasses[size]} ${hoverClass} ${glowClass} ${className}
        `}
        {...props}
      >
        {children}
      </div>
    );
  }
);

BentoCard.displayName = 'BentoCard';
