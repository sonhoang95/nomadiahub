'use client';

import { YieldScenario } from '@/lib/types';
import { formatCurrency, formatPercent } from '@/lib/yield-calculator';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface YieldCardProps {
  scenario: YieldScenario;
  isHighlighted?: boolean;
}

export function YieldCard({ scenario, isHighlighted = false }: YieldCardProps) {
  const isPositive = scenario.monthlyCashFlow > 0;
  const isNegative = scenario.monthlyCashFlow < 0;

  const borderColor = isHighlighted
    ? 'border-emerald-500/50'
    : 'border-gray-700/50';

  const bgColor = isHighlighted
    ? 'bg-emerald-500/5'
    : 'bg-gray-800/50';

  return (
    <Card className={`${bgColor} border ${borderColor} h-full`}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">{scenario.label}</CardTitle>
          <span className="text-xs text-gray-500 bg-gray-700/50 px-2 py-1 rounded">
            {Math.round(scenario.occupancyRate * 100)}% occupancy
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Monthly Cash Flow */}
          <div className="text-center py-3 rounded-lg bg-gray-900/50">
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
              Monthly Cash Flow
            </p>
            <div className="flex items-center justify-center gap-2">
              {isPositive && <TrendingUp className="w-5 h-5 text-emerald-500" />}
              {isNegative && <TrendingDown className="w-5 h-5 text-red-500" />}
              {!isPositive && !isNegative && <Minus className="w-5 h-5 text-gray-500" />}
              <span className={`text-2xl font-bold ${
                isPositive ? 'text-emerald-400' :
                isNegative ? 'text-red-400' : 'text-gray-400'
              }`}>
                {formatCurrency(scenario.monthlyCashFlow)}
              </span>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 gap-3">
            <div className="text-center p-3 rounded-lg bg-gray-900/30">
              <p className="text-xs text-gray-500 mb-1">Cash-on-Cash</p>
              <p className={`text-lg font-semibold ${
                scenario.cashOnCashReturn >= 8 ? 'text-emerald-400' :
                scenario.cashOnCashReturn >= 5 ? 'text-yellow-400' :
                scenario.cashOnCashReturn >= 0 ? 'text-gray-400' : 'text-red-400'
              }`}>
                {formatPercent(scenario.cashOnCashReturn)}
              </p>
            </div>
            <div className="text-center p-3 rounded-lg bg-gray-900/30">
              <p className="text-xs text-gray-500 mb-1">Cap Rate</p>
              <p className="text-lg font-semibold text-gray-300">
                {scenario.capRate.toFixed(1)}%
              </p>
            </div>
          </div>

          {/* Revenue & Expenses Breakdown */}
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-gray-400">
              <span>Monthly Rate</span>
              <span className="text-white">{formatCurrency(scenario.monthlyRate)}</span>
            </div>
            <div className="flex justify-between text-gray-400">
              <span>Effective Revenue</span>
              <span className="text-emerald-400">{formatCurrency(scenario.monthlyRevenue)}</span>
            </div>
            <div className="flex justify-between text-gray-400">
              <span>Total Expenses</span>
              <span className="text-red-400">-{formatCurrency(scenario.monthlyExpenses)}</span>
            </div>
          </div>

          {/* Annual Figures */}
          <div className="pt-3 border-t border-gray-700/50">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Annual Cash Flow</span>
              <span className={`font-semibold ${
                scenario.annualCashFlow >= 0 ? 'text-emerald-400' : 'text-red-400'
              }`}>
                {formatCurrency(scenario.annualCashFlow)}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
