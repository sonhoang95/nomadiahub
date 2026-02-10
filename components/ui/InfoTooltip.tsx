'use client';

import { useState, ReactNode } from 'react';
import { HelpCircle, X } from 'lucide-react';

interface InfoTooltipProps {
  term: string;
  children: ReactNode;
  learnMoreLink?: string;
}

export function InfoTooltip({ term, children, learnMoreLink }: InfoTooltipProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <span className="relative inline-flex items-center">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="ml-1 text-gray-500 hover:text-gray-300 transition-colors focus:outline-none"
        aria-label={`Learn more about ${term}`}
      >
        <HelpCircle className="w-4 h-4" />
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Tooltip */}
          <div className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 w-72 p-4 bg-gray-800 border border-gray-700 rounded-lg shadow-xl">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-300"
            >
              <X className="w-4 h-4" />
            </button>

            <h4 className="font-semibold text-emerald-400 text-sm mb-2">{term}</h4>
            <div className="text-sm text-gray-300 leading-relaxed">
              {children}
            </div>

            {learnMoreLink && (
              <a
                href={learnMoreLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 text-xs text-emerald-400 hover:text-emerald-300"
              >
                Learn more →
              </a>
            )}

            {/* Arrow */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px">
              <div className="border-8 border-transparent border-t-gray-700" />
            </div>
          </div>
        </>
      )}
    </span>
  );
}

// Pre-defined tooltips for common real estate terms
export const TOOLTIPS = {
  cashOnCash: {
    term: 'Cash-on-Cash Return',
    content: 'The annual return on your actual cash invested. Calculated as: (Annual Cash Flow ÷ Total Cash Invested) × 100. A good MTR typically targets 8-15%.',
  },
  capRate: {
    term: 'Cap Rate',
    content: 'Capitalization Rate measures the property\'s return independent of financing. Calculated as: (Net Operating Income ÷ Property Value) × 100. Useful for comparing properties.',
  },
  occupancy: {
    term: 'Occupancy Rate',
    content: 'The percentage of time your property is rented. MTRs typically see 70-95% occupancy depending on location and marketing.',
  },
  mtrMultiplier: {
    term: 'MTR Rate Multiplier',
    content: 'Medium-term rentals command a premium over long-term rent. Typically 1.3x-1.8x depending on furnishings, location, and amenities.',
  },
  noi: {
    term: 'Net Operating Income (NOI)',
    content: 'Total revenue minus operating expenses (excluding mortgage). This shows the property\'s earning potential before debt service.',
  },
  cashFlow: {
    term: 'Cash Flow',
    content: 'Money left over after all expenses including mortgage. Positive cash flow means the property pays for itself and generates profit.',
  },
  spacing: {
    term: '1,000 ft Spacing Rule',
    content: 'Austin requires STR Type 2 licenses to be at least 1,000 feet apart. If another licensed STR is too close, you may not qualify for a permit.',
  },
};
