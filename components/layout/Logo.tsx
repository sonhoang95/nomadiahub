'use client';

import Link from 'next/link';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  href?: string;
}

export function Logo({ size = 'md', showText = true, href = '/' }: LogoProps) {
  const sizes = {
    sm: {
      icon: 'w-8 h-8 text-sm',
      text: 'text-lg',
    },
    md: {
      icon: 'w-10 h-10 text-base',
      text: 'text-xl',
    },
    lg: {
      icon: 'w-12 h-12 text-lg',
      text: 'text-2xl',
    },
  };

  const content = (
    <div className="flex items-center gap-3 group">
      {/* Icon */}
      <div
        className={`
          ${sizes[size].icon} rounded-xl
          bg-gradient-to-br from-emerald-400 to-emerald-600
          flex items-center justify-center font-bold text-white
          shadow-lg shadow-emerald-500/20
          transition-all duration-300
          group-hover:shadow-emerald-500/40 group-hover:scale-105
        `}
      >
        V
      </div>

      {/* Text */}
      {showText && (
        <span
          className={`
            ${sizes[size].text} font-bold text-white
            transition-colors duration-300
            group-hover:text-emerald-400
          `}
        >
          Verdict
        </span>
      )}
    </div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
}

export default Logo;
