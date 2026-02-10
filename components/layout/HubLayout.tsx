'use client';

import { ReactNode } from 'react';
import { Sidebar } from '../ui/Sidebar';

interface HubLayoutProps {
  children: ReactNode;
  showSidebar?: boolean;
}

export function HubLayout({ children, showSidebar = true }: HubLayoutProps) {
  return (
    <div className="min-h-screen gradient-mesh noise-overlay">
      <div className="relative z-10 flex min-h-screen">
        {/* Sidebar */}
        {showSidebar && <Sidebar />}

        {/* Main Content */}
        <main
          className={`
            flex-1 min-w-0
            ${showSidebar ? 'lg:pl-0' : ''}
          `}
        >
          {children}
        </main>
      </div>

      {/* Floating Orbs - decorative background elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="orb orb-emerald w-[500px] h-[500px] -top-48 -left-48 opacity-30 animate-float" />
        <div
          className="orb orb-emerald-light w-[400px] h-[400px] top-1/2 -right-32 opacity-20"
          style={{ animationDelay: '1s' }}
        />
        <div
          className="orb orb-emerald w-[300px] h-[300px] -bottom-24 left-1/3 opacity-25"
          style={{ animationDelay: '2s' }}
        />
      </div>
    </div>
  );
}

// Simple wrapper for pages that don't need sidebar
interface PageContainerProps {
  children: ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  padding?: boolean;
}

export function PageContainer({
  children,
  maxWidth = 'xl',
  padding = true,
}: PageContainerProps) {
  const maxWidths = {
    sm: 'max-w-screen-sm',
    md: 'max-w-screen-md',
    lg: 'max-w-screen-lg',
    xl: 'max-w-screen-xl',
    '2xl': 'max-w-screen-2xl',
    full: 'max-w-full',
  };

  return (
    <div
      className={`
        w-full mx-auto
        ${maxWidths[maxWidth]}
        ${padding ? 'px-4 sm:px-6 lg:px-8 py-8' : ''}
      `}
    >
      {children}
    </div>
  );
}

// Header for pages within the hub
interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  backHref?: string;
}

export function PageHeader({ title, description, actions, backHref }: PageHeaderProps) {
  return (
    <div className="mb-8">
      {backHref && (
        <a
          href={backHref}
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-4 text-sm transition-colors"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back
        </a>
      )}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">{title}</h1>
          {description && (
            <p className="mt-2 text-gray-400">{description}</p>
          )}
        </div>
        {actions && <div className="flex-shrink-0">{actions}</div>}
      </div>
    </div>
  );
}

export default HubLayout;
