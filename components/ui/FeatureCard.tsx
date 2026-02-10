'use client';

import { HTMLAttributes, forwardRef, useState } from 'react';
import { ArrowRight, Clock } from 'lucide-react';
import { WaitlistModal } from './WaitlistModal';

type FeatureStatus = 'active' | 'coming-soon' | 'beta';

interface FeatureCardProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  description: string;
  icon: React.ReactNode;
  status?: FeatureStatus;
  href?: string;
  accentColor?: 'emerald' | 'purple' | 'blue' | 'amber';
  size?: 'default' | 'large';
}

export const FeatureCard = forwardRef<HTMLDivElement, FeatureCardProps>(
  (
    {
      className = '',
      title,
      description,
      icon,
      status = 'active',
      href,
      accentColor = 'emerald',
      size = 'default',
      ...props
    },
    ref
  ) => {
    const [showWaitlist, setShowWaitlist] = useState(false);

    const accentColors = {
      emerald: {
        iconBg: 'from-emerald-500/20 to-emerald-600/10',
        iconText: 'text-emerald-400',
        glow: 'group-hover:shadow-emerald-500/10',
        badge: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
        border: 'group-hover:border-emerald-500/30',
      },
      purple: {
        iconBg: 'from-purple-500/20 to-purple-600/10',
        iconText: 'text-purple-400',
        glow: 'group-hover:shadow-purple-500/10',
        badge: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
        border: 'group-hover:border-purple-500/30',
      },
      blue: {
        iconBg: 'from-blue-500/20 to-blue-600/10',
        iconText: 'text-blue-400',
        glow: 'group-hover:shadow-blue-500/10',
        badge: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
        border: 'group-hover:border-blue-500/30',
      },
      amber: {
        iconBg: 'from-amber-500/20 to-amber-600/10',
        iconText: 'text-amber-400',
        glow: 'group-hover:shadow-amber-500/10',
        badge: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
        border: 'group-hover:border-amber-500/30',
      },
    };

    const colors = accentColors[accentColor];
    const isComingSoon = status === 'coming-soon';
    const isLarge = size === 'large';

    const handleClick = () => {
      if (isComingSoon) {
        setShowWaitlist(true);
      } else if (href) {
        window.location.href = href;
      }
    };

    return (
      <>
        <div
          ref={ref}
          onClick={handleClick}
          className={`
            group relative overflow-hidden rounded-2xl
            bg-gradient-to-br from-white/[0.04] to-white/[0.01]
            backdrop-blur-sm border border-white/[0.06]
            transition-all duration-500 ease-out
            hover:border-white/[0.12] hover:-translate-y-1
            hover:shadow-2xl hover:shadow-black/20
            ${colors.glow} ${colors.border}
            ${isComingSoon ? 'cursor-pointer' : href ? 'cursor-pointer' : ''}
            ${isLarge ? 'p-8' : 'p-6'}
            ${className}
          `}
          {...props}
        >
          {/* Background gradient effect */}
          <div
            className={`
              absolute inset-0 opacity-0 group-hover:opacity-100
              transition-opacity duration-500
              bg-gradient-to-br ${colors.iconBg}
            `}
          />

          {/* Content */}
          <div className="relative z-10">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div
                className={`
                  flex items-center justify-center rounded-xl
                  bg-gradient-to-br ${colors.iconBg}
                  ${colors.iconText}
                  ${isLarge ? 'w-14 h-14' : 'w-12 h-12'}
                  transition-transform duration-300 group-hover:scale-110
                `}
              >
                {icon}
              </div>

              {/* Status Badge */}
              {status !== 'active' && (
                <span
                  className={`
                    inline-flex items-center gap-1.5 px-2.5 py-1
                    text-xs font-medium rounded-full border
                    ${colors.badge}
                  `}
                >
                  <Clock size={12} />
                  {status === 'coming-soon' ? 'Coming Soon' : 'Beta'}
                </span>
              )}
            </div>

            {/* Title */}
            <h3
              className={`
                font-semibold text-white mb-2
                ${isLarge ? 'text-2xl' : 'text-lg'}
              `}
            >
              {title}
            </h3>

            {/* Description */}
            <p
              className={`
                text-gray-400 leading-relaxed
                ${isLarge ? 'text-base' : 'text-sm'}
              `}
            >
              {description}
            </p>

            {/* CTA */}
            <div
              className={`
                flex items-center gap-2 mt-4
                ${isComingSoon ? 'text-gray-500' : colors.iconText}
                text-sm font-medium
                transition-all duration-300
                ${!isComingSoon ? 'group-hover:gap-3' : ''}
              `}
            >
              {isComingSoon ? (
                <span>Join Waitlist</span>
              ) : (
                <span>Get Started</span>
              )}
              <ArrowRight
                size={16}
                className={`
                  transition-transform duration-300
                  ${!isComingSoon ? 'group-hover:translate-x-1' : ''}
                `}
              />
            </div>
          </div>
        </div>

        {/* Waitlist Modal */}
        <WaitlistModal
          open={showWaitlist}
          onClose={() => setShowWaitlist(false)}
          featureName={title}
        />
      </>
    );
  }
);

FeatureCard.displayName = 'FeatureCard';

export default FeatureCard;
