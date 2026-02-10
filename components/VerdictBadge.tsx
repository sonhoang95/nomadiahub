'use client';

import { VerdictType } from '@/lib/types';
import { CheckCircle, XCircle, AlertTriangle } from 'lucide-react';

interface VerdictBadgeProps {
  verdict: VerdictType;
  reason: string;
  size?: 'sm' | 'lg';
}

const verdictConfig = {
  go: {
    label: 'GO',
    description: 'This property looks viable for MTR',
    icon: CheckCircle,
    bgColor: 'bg-emerald-500/20',
    borderColor: 'border-emerald-500',
    textColor: 'text-emerald-400',
    iconColor: 'text-emerald-500',
  },
  'no-go': {
    label: 'NO-GO',
    description: 'This property has significant barriers',
    icon: XCircle,
    bgColor: 'bg-red-500/20',
    borderColor: 'border-red-500',
    textColor: 'text-red-400',
    iconColor: 'text-red-500',
  },
  caution: {
    label: 'CAUTION',
    description: 'Proceed with careful analysis',
    icon: AlertTriangle,
    bgColor: 'bg-yellow-500/20',
    borderColor: 'border-yellow-500',
    textColor: 'text-yellow-400',
    iconColor: 'text-yellow-500',
  },
};

export function VerdictBadge({ verdict, reason, size = 'lg' }: VerdictBadgeProps) {
  const config = verdictConfig[verdict];
  const Icon = config.icon;

  if (size === 'sm') {
    return (
      <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${config.bgColor} border ${config.borderColor}`}>
        <Icon className={`w-4 h-4 ${config.iconColor}`} />
        <span className={`text-sm font-bold ${config.textColor}`}>
          {config.label}
        </span>
      </div>
    );
  }

  return (
    <div className={`p-6 rounded-2xl ${config.bgColor} border-2 ${config.borderColor}`}>
      <div className="flex items-center gap-4 mb-4">
        <div className={`p-3 rounded-full ${config.bgColor}`}>
          <Icon className={`w-12 h-12 ${config.iconColor}`} />
        </div>
        <div>
          <h2 className={`text-4xl font-black ${config.textColor}`}>
            {config.label}
          </h2>
          <p className="text-gray-400 text-sm mt-1">
            {config.description}
          </p>
        </div>
      </div>
      <p className="text-gray-300 text-base leading-relaxed">
        {reason}
      </p>
    </div>
  );
}
