"use client";

import { useState } from "react";
import { YieldScenario, CalculatorInputs, PropertyInfo } from "@/lib/types";
import { formatCurrency } from "@/lib/yield-calculator";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/Card";
import { InfoTooltip, TOOLTIPS } from "./ui/InfoTooltip";
import {
  ChevronDown,
  ChevronUp,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Calculator,
  Home,
  Percent,
  PiggyBank,
} from "lucide-react";

interface YieldBreakdownProps {
  scenario: YieldScenario;
  propertyInfo: PropertyInfo;
  inputs: CalculatorInputs;
  isHighlighted?: boolean;
}

// Multipliers and rates used in calculations
const SCENARIO_CONFIG = {
  conservative: { multiplier: 1.3, occupancy: 0.7, label: "Conservative" },
  realistic: { multiplier: 1.5, occupancy: 0.85, label: "Realistic" },
  aggressive: { multiplier: 1.8, occupancy: 0.95, label: "Aggressive" },
};

export function YieldBreakdown({
  scenario,
  propertyInfo,
  inputs,
  isHighlighted = false,
}: YieldBreakdownProps) {
  const [showRevenueDetails, setShowRevenueDetails] = useState(false);
  const [showExpenseDetails, setShowExpenseDetails] = useState(false);

  const config = SCENARIO_CONFIG[scenario.type];
  const baseRent =
    inputs.monthlyRentOverride || propertyInfo.rentalEstimates.rentEstimate;

  // Calculate individual expense components
  const loanAmount =
    inputs.purchasePrice * (1 - inputs.downPaymentPercent / 100);
  const monthlyRate = inputs.interestRate / 100 / 12;
  const numPayments = inputs.loanTermYears * 12;
  const monthlyMortgage =
    loanAmount > 0
      ? (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) /
        (Math.pow(1 + monthlyRate, numPayments) - 1)
      : 0;

  const monthlyTaxes =
    propertyInfo.monthlyTaxes ||
    Math.round((inputs.purchasePrice * 0.025) / 12);
  const monthlyInsurance = inputs.monthlyInsurance;
  const monthlyHOA = propertyInfo.hoa;
  const monthlyUtilities = inputs.monthlyUtilities;
  const monthlySupplies = inputs.monthlySupplies;
  const monthlyManagement = Math.round(
    scenario.monthlyRevenue * (inputs.managementFeePercent / 100),
  );
  const monthlyMaintenance = Math.round(
    scenario.monthlyRevenue * (inputs.maintenancePercent / 100),
  );
  const monthlyVacancyReserve = Math.round(
    scenario.monthlyRevenue * (inputs.vacancyReservePercent / 100),
  );
  const monthlyCapEx = Math.round(
    scenario.monthlyRevenue * (inputs.capExPercent / 100),
  );

  // Total cash invested
  const downPayment = inputs.purchasePrice * (inputs.downPaymentPercent / 100);
  const closingCosts = inputs.purchasePrice * (inputs.closingCostPercent / 100);
  const totalCashInvested =
    downPayment + inputs.furnishingBudget + closingCosts;

  const isPositive = scenario.monthlyCashFlow > 0;

  return (
    <Card
      className={`${isHighlighted ? "border-emerald-500/50 bg-emerald-500/5" : "border-gray-700/50"}`}
    >
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            {scenario.label}
            {isHighlighted && (
              <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full">
                Most Likely
              </span>
            )}
          </CardTitle>
          <span className="text-xs text-gray-500 bg-gray-700/50 px-2 py-1 rounded">
            {Math.round(config.occupancy * 100)}% occupancy
          </span>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Key Metrics Summary */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gray-900/50 rounded-lg p-3 text-center">
            <div className="flex items-center justify-center gap-1 text-xs text-gray-500 mb-1">
              Monthly Cash Flow
              <InfoTooltip term={TOOLTIPS.cashFlow.term}>
                {TOOLTIPS.cashFlow.content}
              </InfoTooltip>
            </div>
            <p
              className={`text-xl font-bold ${isPositive ? "text-emerald-400" : "text-red-400"}`}
            >
              {formatCurrency(scenario.monthlyCashFlow)}
            </p>
          </div>
          <div className="bg-gray-900/50 rounded-lg p-3 text-center">
            <div className="flex items-center justify-center gap-1 text-xs text-gray-500 mb-1">
              Cash-on-Cash
              <InfoTooltip term={TOOLTIPS.cashOnCash.term}>
                {TOOLTIPS.cashOnCash.content}
              </InfoTooltip>
            </div>
            <p
              className={`text-xl font-bold ${
                scenario.cashOnCashReturn >= 8
                  ? "text-emerald-400"
                  : scenario.cashOnCashReturn >= 5
                    ? "text-yellow-400"
                    : scenario.cashOnCashReturn >= 0
                      ? "text-gray-400"
                      : "text-red-400"
              }`}
            >
              {scenario.cashOnCashReturn.toFixed(1)}%
            </p>
          </div>
        </div>

        {/* Revenue Section */}
        <div className="border border-gray-700/50 rounded-lg overflow-hidden">
          <button
            onClick={() => setShowRevenueDetails(!showRevenueDetails)}
            className="w-full flex items-center justify-between p-3 bg-gray-800/30 hover:bg-gray-800/50 transition-colors"
          >
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-500" />
              <span className="font-medium text-white">Monthly Revenue</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-emerald-400 font-semibold">
                {formatCurrency(scenario.monthlyRevenue)}
              </span>
              {showRevenueDetails ? (
                <ChevronUp className="w-4 h-4 text-gray-500" />
              ) : (
                <ChevronDown className="w-4 h-4 text-gray-500" />
              )}
            </div>
          </button>

          {showRevenueDetails && (
            <div className="p-3 space-y-3 bg-gray-900/20">
              {/* Step 1: Base Rent */}
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center text-xs text-gray-400 flex-shrink-0 mt-0.5">
                  1
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">
                      Base Long-Term Rent
                    </span>
                    <span className="text-white">
                      {formatCurrency(baseRent)}/mo
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {inputs.monthlyRentOverride
                      ? "Your custom override"
                      : "Estimated from RentCast market data"}
                  </p>
                </div>
              </div>

              {/* Step 2: MTR Multiplier */}
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center text-xs text-gray-400 flex-shrink-0 mt-0.5">
                  2
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-1">
                      <span className="text-sm text-gray-400">MTR Premium</span>
                      <InfoTooltip term={TOOLTIPS.mtrMultiplier.term}>
                        {TOOLTIPS.mtrMultiplier.content}
                      </InfoTooltip>
                    </div>
                    <span className="text-white">× {config.multiplier}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Furnished MTR typically commands{" "}
                    {Math.round((config.multiplier - 1) * 100)}% premium
                  </p>
                </div>
              </div>

              {/* Step 3: Monthly Rate */}
              <div className="flex items-start gap-3 pt-2 border-t border-gray-700/50">
                <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center text-xs text-emerald-400 flex-shrink-0 mt-0.5">
                  =
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-white font-medium">
                      Gross Monthly Rate
                    </span>
                    <span className="text-emerald-400 font-semibold">
                      {formatCurrency(scenario.monthlyRate)}/mo
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {formatCurrency(baseRent)} × {config.multiplier} ={" "}
                    {formatCurrency(scenario.monthlyRate)}
                  </p>
                </div>
              </div>

              {/* Step 4: Occupancy */}
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center text-xs text-gray-400 flex-shrink-0 mt-0.5">
                  3
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-1">
                      <span className="text-sm text-gray-400">
                        Occupancy Rate
                      </span>
                      <InfoTooltip term={TOOLTIPS.occupancy.term}>
                        {TOOLTIPS.occupancy.content}
                      </InfoTooltip>
                    </div>
                    <span className="text-white">
                      × {Math.round(config.occupancy * 100)}%
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {scenario.type === "conservative" &&
                      "Accounts for longer vacancy periods & turnover"}
                    {scenario.type === "realistic" &&
                      "Typical MTR occupancy with good marketing"}
                    {scenario.type === "aggressive" &&
                      "Near-full occupancy with strong demand"}
                  </p>
                </div>
              </div>

              {/* Final: Effective Revenue */}
              <div className="flex items-start gap-3 pt-2 border-t border-gray-700/50">
                <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center text-xs text-emerald-400 flex-shrink-0 mt-0.5">
                  =
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-white font-medium">
                      Effective Revenue
                    </span>
                    <span className="text-emerald-400 font-bold">
                      {formatCurrency(scenario.monthlyRevenue)}/mo
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {formatCurrency(scenario.monthlyRate)} ×{" "}
                    {Math.round(config.occupancy * 100)}% ={" "}
                    {formatCurrency(scenario.monthlyRevenue)}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Expenses Section */}
        <div className="border border-gray-700/50 rounded-lg overflow-hidden">
          <button
            onClick={() => setShowExpenseDetails(!showExpenseDetails)}
            className="w-full flex items-center justify-between p-3 bg-gray-800/30 hover:bg-gray-800/50 transition-colors"
          >
            <div className="flex items-center gap-2">
              <TrendingDown className="w-4 h-4 text-red-500" />
              <span className="font-medium text-white">Monthly Expenses</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-red-400 font-semibold">
                -{formatCurrency(scenario.monthlyExpenses)}
              </span>
              {showExpenseDetails ? (
                <ChevronUp className="w-4 h-4 text-gray-500" />
              ) : (
                <ChevronDown className="w-4 h-4 text-gray-500" />
              )}
            </div>
          </button>

          {showExpenseDetails && (
            <div className="p-3 space-y-2 bg-gray-900/20">
              {/* Fixed Expenses */}
              <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">
                Fixed Costs
              </p>

              <ExpenseRow
                icon={<Home className="w-3 h-3" />}
                label="Mortgage (P&I)"
                amount={monthlyMortgage}
                note={`${inputs.interestRate}% rate, ${inputs.loanTermYears}yr term`}
              />
              <ExpenseRow
                icon={<DollarSign className="w-3 h-3" />}
                label="Property Taxes"
                amount={monthlyTaxes}
                note="From county tax records"
              />
              <ExpenseRow
                icon={<DollarSign className="w-3 h-3" />}
                label="Insurance"
                amount={monthlyInsurance}
              />
              <ExpenseRow
                icon={<DollarSign className="w-3 h-3" />}
                label="HOA"
                amount={monthlyHOA}
                note="Monthly"
              />
              <ExpenseRow
                icon={<DollarSign className="w-3 h-3" />}
                label="Utilities"
                amount={monthlyUtilities}
                note="Owner-paid for MTR"
              />
              <ExpenseRow
                icon={<DollarSign className="w-3 h-3" />}
                label="Guest Supplies"
                amount={monthlySupplies}
                note="Soap, toiletries, kitchen staples"
              />

              {/* Variable Expenses */}
              <p className="text-xs text-gray-500 uppercase tracking-wide mt-4 mb-2">
                Variable Costs (% of Revenue)
              </p>

              {inputs.managementFeePercent > 0 && (
                <ExpenseRow
                  icon={<Percent className="w-3 h-3" />}
                  label="Property Management"
                  amount={monthlyManagement}
                  note={`${inputs.managementFeePercent}% of revenue`}
                />
              )}
              <ExpenseRow
                icon={<Percent className="w-3 h-3" />}
                label="Maintenance Reserve"
                amount={monthlyMaintenance}
                note={`${inputs.maintenancePercent}% of revenue`}
              />
              <ExpenseRow
                icon={<Percent className="w-3 h-3" />}
                label="Vacancy Reserve"
                amount={monthlyVacancyReserve}
                note={`${inputs.vacancyReservePercent}% additional buffer`}
              />
              <ExpenseRow
                icon={<Percent className="w-3 h-3" />}
                label="CapEx Reserve"
                amount={monthlyCapEx}
                note={`${inputs.capExPercent}% for major repairs`}
              />

              {/* Total */}
              <div className="flex justify-between items-center pt-3 mt-2 border-t border-gray-700/50">
                <span className="text-sm text-white font-medium">
                  Total Monthly Expenses
                </span>
                <span className="text-red-400 font-bold">
                  -{formatCurrency(scenario.monthlyExpenses)}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Net Cash Flow */}
        <div
          className={`p-4 rounded-lg ${isPositive ? "bg-emerald-500/10 border border-emerald-500/30" : "bg-red-500/10 border border-red-500/30"}`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-white font-medium">
              Net Monthly Cash Flow
            </span>
            <span
              className={`text-xl font-bold ${isPositive ? "text-emerald-400" : "text-red-400"}`}
            >
              {formatCurrency(scenario.monthlyRevenue)} -{" "}
              {formatCurrency(scenario.monthlyExpenses)} ={" "}
              {formatCurrency(scenario.monthlyCashFlow)}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-400">Annual Cash Flow</span>
            <span className={isPositive ? "text-emerald-400" : "text-red-400"}>
              {formatCurrency(scenario.annualCashFlow)}/year
            </span>
          </div>
        </div>

        {/* Return Metrics */}
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="bg-gray-900/30 rounded-lg p-3">
            <div className="flex items-center gap-1 text-gray-500 mb-1">
              <Calculator className="w-3 h-3" />
              <span>Cash-on-Cash Return</span>
            </div>
            <p className="text-white">
              {formatCurrency(scenario.annualCashFlow)} ÷{" "}
              {formatCurrency(totalCashInvested)} ={" "}
              <span
                className={`font-semibold ${scenario.cashOnCashReturn >= 8 ? "text-emerald-400" : scenario.cashOnCashReturn >= 0 ? "text-yellow-400" : "text-red-400"}`}
              >
                {scenario.cashOnCashReturn.toFixed(1)}%
              </span>
            </p>
          </div>
          <div className="bg-gray-900/30 rounded-lg p-3">
            <div className="flex items-center gap-1 text-gray-500 mb-1">
              <PiggyBank className="w-3 h-3" />
              <span>Your Cash Invested</span>
            </div>
            <p className="text-white font-semibold">
              {formatCurrency(totalCashInvested)}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Down payment + closing + furnishing
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Helper component for expense rows
function ExpenseRow({
  icon,
  label,
  amount,
  note,
}: {
  icon: React.ReactNode;
  label: string;
  amount: number;
  note?: string;
}) {
  return (
    <div className="flex items-center justify-between py-1">
      <div className="flex items-center gap-2">
        <span className="text-gray-500">{icon}</span>
        <div>
          <span className="text-sm text-gray-300">{label}</span>
          {note && <p className="text-xs text-gray-500">{note}</p>}
        </div>
      </div>
      <span className="text-sm text-gray-300">{formatCurrency(amount)}</span>
    </div>
  );
}
