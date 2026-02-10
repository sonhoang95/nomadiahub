"use client";

import { useState, useCallback, useEffect } from "react";
import { CalculatorInputs, PropertyInfo, YieldCalculations } from "@/lib/types";
import { calculateYields, formatCurrency } from "@/lib/yield-calculator";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/Card";
import { Slider } from "./ui/Slider";
import { Button } from "./ui/Button";
import { Settings2, RotateCcw, ChevronDown, ChevronUp } from "lucide-react";

interface CalculatorProps {
  propertyInfo: PropertyInfo;
  initialInputs: CalculatorInputs;
  onUpdate: (yields: YieldCalculations, inputs: CalculatorInputs) => void;
}

export function Calculator({
  propertyInfo,
  initialInputs,
  onUpdate,
}: CalculatorProps) {
  const [inputs, setInputs] = useState<CalculatorInputs>(initialInputs);
  const [showFinancing, setShowFinancing] = useState(false);
  const [showOperating, setShowOperating] = useState(false);
  const [showReserves, setShowReserves] = useState(false);

  const updateInput = useCallback(
    <K extends keyof CalculatorInputs>(key: K, value: CalculatorInputs[K]) => {
      setInputs((prev) => ({ ...prev, [key]: value }));
    },
    [],
  );

  // Recalculate yields when inputs change
  useEffect(() => {
    const yields = calculateYields(propertyInfo, inputs);
    onUpdate(yields, inputs);
  }, [inputs, propertyInfo, onUpdate]);

  const resetToDefaults = () => {
    setInputs(initialInputs);
  };

  // Calculate totals for summary
  const downPayment = inputs.purchasePrice * (inputs.downPaymentPercent / 100);
  const closingCosts = inputs.purchasePrice * (inputs.closingCostPercent / 100);
  const totalCashToClose = downPayment + closingCosts + inputs.furnishingBudget + inputs.renovationBudget;
  const loanAmount = inputs.purchasePrice * (1 - inputs.downPaymentPercent / 100);

  return (
    <Card variant="elevated">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Settings2 className="w-5 h-5 text-gray-400" />
            What-If Calculator
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={resetToDefaults}
            className="text-gray-400"
          >
            <RotateCcw className="w-4 h-4 mr-1" />
            Reset
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Primary Controls - Always Visible */}
          <div>
            <h4 className="text-sm font-medium text-gray-400 mb-4">Key Assumptions</h4>
            <div className="grid gap-6 md:grid-cols-2">
              {/* Interest Rate */}
              <Slider
                label="Interest Rate"
                min={4}
                max={10}
                step={0.125}
                value={inputs.interestRate}
                onChange={(val) => updateInput("interestRate", val)}
                suffix="%"
                precision={3}
              />

              {/* Monthly Rent Override */}
              <Slider
                label="MTR Monthly Rate Override"
                displayValue={
                  inputs.monthlyRentOverride
                    ? formatCurrency(inputs.monthlyRentOverride)
                    : "Auto"
                }
                min={0}
                max={10000}
                step={50}
                value={inputs.monthlyRentOverride || 0}
                onChange={(val) =>
                  updateInput("monthlyRentOverride", val === 0 ? undefined : val)
                }
                prefix="$"
              />

              {/* Management Fee */}
              <Slider
                label="Management Fee"
                displayValue={
                  inputs.managementFeePercent === 0
                    ? "Self-managed"
                    : `${inputs.managementFeePercent}%`
                }
                min={0}
                max={25}
                step={1}
                value={inputs.managementFeePercent}
                onChange={(val) => updateInput("managementFeePercent", val)}
                suffix="%"
              />

              {/* Furnishing Budget */}
              <Slider
                label="Furnishing Budget"
                min={5000}
                max={75000}
                step={500}
                value={inputs.furnishingBudget}
                onChange={(val) => updateInput("furnishingBudget", val)}
                prefix="$"
                formatValue={(v) => formatCurrency(v)}
                parseValue={(s) => parseInt(s.replace(/[^0-9]/g, "")) || 0}
              />

              {/* Renovation/Rehab Budget */}
              <Slider
                label="Renovation/Rehab Cost"
                min={0}
                max={150000}
                step={1000}
                value={inputs.renovationBudget}
                onChange={(val) => updateInput("renovationBudget", val)}
                prefix="$"
                formatValue={(v) => formatCurrency(v)}
                parseValue={(s) => parseInt(s.replace(/[^0-9]/g, "")) || 0}
              />
            </div>
          </div>

          {/* Financing Section - Collapsible */}
          <div className="border border-gray-700 rounded-lg overflow-hidden">
            <button
              onClick={() => setShowFinancing(!showFinancing)}
              className="w-full flex items-center justify-between p-4 bg-gray-800/30 hover:bg-gray-800/50 transition-colors"
            >
              <span className="font-medium text-white">Financing & Closing</span>
              {showFinancing ? (
                <ChevronUp className="w-4 h-4 text-gray-400" />
              ) : (
                <ChevronDown className="w-4 h-4 text-gray-400" />
              )}
            </button>
            {showFinancing && (
              <div className="p-4 space-y-4 border-t border-gray-700">
                <div className="grid gap-6 md:grid-cols-2">
                  {/* Purchase Price */}
                  <Slider
                    label="Purchase Price"
                    min={100000}
                    max={1500000}
                    step={10000}
                    value={inputs.purchasePrice}
                    onChange={(val) => updateInput("purchasePrice", val)}
                    prefix="$"
                    formatValue={(v) => formatCurrency(v)}
                    parseValue={(s) => parseInt(s.replace(/[^0-9]/g, "")) || 0}
                  />

                  {/* Down Payment */}
                  <Slider
                    label="Down Payment"
                    displayValue={`${inputs.downPaymentPercent}% (${formatCurrency(downPayment)})`}
                    min={5}
                    max={50}
                    step={1}
                    value={inputs.downPaymentPercent}
                    onChange={(val) => updateInput("downPaymentPercent", val)}
                    suffix="%"
                  />

                  {/* Closing Costs */}
                  <Slider
                    label="Closing Costs"
                    displayValue={`${inputs.closingCostPercent}% (${formatCurrency(closingCosts)})`}
                    min={1}
                    max={6}
                    step={0.25}
                    value={inputs.closingCostPercent}
                    onChange={(val) => updateInput("closingCostPercent", val)}
                    suffix="%"
                    precision={2}
                  />

                  {/* Loan Term */}
                  <Slider
                    label="Loan Term"
                    displayValue={`${inputs.loanTermYears} years`}
                    min={15}
                    max={30}
                    step={5}
                    value={inputs.loanTermYears}
                    onChange={(val) => updateInput("loanTermYears", val)}
                    suffix=" years"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Operating Expenses Section - Collapsible */}
          <div className="border border-gray-700 rounded-lg overflow-hidden">
            <button
              onClick={() => setShowOperating(!showOperating)}
              className="w-full flex items-center justify-between p-4 bg-gray-800/30 hover:bg-gray-800/50 transition-colors"
            >
              <span className="font-medium text-white">Operating Expenses</span>
              {showOperating ? (
                <ChevronUp className="w-4 h-4 text-gray-400" />
              ) : (
                <ChevronDown className="w-4 h-4 text-gray-400" />
              )}
            </button>
            {showOperating && (
              <div className="p-4 space-y-4 border-t border-gray-700">
                <div className="grid gap-6 md:grid-cols-2">
                  {/* Monthly Insurance */}
                  <Slider
                    label="Monthly Insurance"
                    min={50}
                    max={500}
                    step={25}
                    value={inputs.monthlyInsurance}
                    onChange={(val) => updateInput("monthlyInsurance", val)}
                    prefix="$"
                    formatValue={(v) => formatCurrency(v)}
                    parseValue={(s) => parseInt(s.replace(/[^0-9]/g, "")) || 0}
                  />

                  {/* Monthly Utilities */}
                  <Slider
                    label="Monthly Utilities"
                    min={100}
                    max={600}
                    step={25}
                    value={inputs.monthlyUtilities}
                    onChange={(val) => updateInput("monthlyUtilities", val)}
                    prefix="$"
                    formatValue={(v) => formatCurrency(v)}
                    parseValue={(s) => parseInt(s.replace(/[^0-9]/g, "")) || 0}
                  />

                  {/* Monthly Supplies */}
                  <Slider
                    label="Monthly Supplies"
                    min={50}
                    max={400}
                    step={25}
                    value={inputs.monthlySupplies}
                    onChange={(val) => updateInput("monthlySupplies", val)}
                    prefix="$"
                    formatValue={(v) => formatCurrency(v)}
                    parseValue={(s) => parseInt(s.replace(/[^0-9]/g, "")) || 0}
                  />

                  {/* Maintenance */}
                  <Slider
                    label="Maintenance Reserve"
                    displayValue={`${inputs.maintenancePercent}% of revenue`}
                    min={0}
                    max={15}
                    step={1}
                    value={inputs.maintenancePercent}
                    onChange={(val) => updateInput("maintenancePercent", val)}
                    suffix="%"
                  />
                </div>
                <p className="text-xs text-gray-500">
                  Supplies include: soap, shampoo, dish soap, laundry detergent, paper towels, toilet paper,
                  kitchen staples (oil, salt, pepper, spices), coffee, cleaning products, etc.
                </p>
              </div>
            )}
          </div>

          {/* Reserves Section - Collapsible */}
          <div className="border border-gray-700 rounded-lg overflow-hidden">
            <button
              onClick={() => setShowReserves(!showReserves)}
              className="w-full flex items-center justify-between p-4 bg-gray-800/30 hover:bg-gray-800/50 transition-colors"
            >
              <span className="font-medium text-white">Reserves (CapEx & Vacancy)</span>
              {showReserves ? (
                <ChevronUp className="w-4 h-4 text-gray-400" />
              ) : (
                <ChevronDown className="w-4 h-4 text-gray-400" />
              )}
            </button>
            {showReserves && (
              <div className="p-4 space-y-4 border-t border-gray-700">
                <div className="grid gap-6 md:grid-cols-2">
                  {/* CapEx */}
                  <Slider
                    label="CapEx Reserve"
                    displayValue={`${inputs.capExPercent}% of revenue`}
                    min={0}
                    max={15}
                    step={1}
                    value={inputs.capExPercent}
                    onChange={(val) => updateInput("capExPercent", val)}
                    suffix="%"
                  />

                  {/* Vacancy Reserve */}
                  <Slider
                    label="Vacancy Reserve"
                    displayValue={`${inputs.vacancyReservePercent}% of revenue`}
                    min={0}
                    max={15}
                    step={1}
                    value={inputs.vacancyReservePercent}
                    onChange={(val) => updateInput("vacancyReservePercent", val)}
                    suffix="%"
                  />
                </div>
                <p className="text-xs text-gray-500">
                  <strong>CapEx</strong> (Capital Expenditures) covers major repairs: roof replacement,
                  HVAC system, water heater, appliances, plumbing, electrical.
                  <strong className="ml-2">Vacancy Reserve</strong> provides a buffer beyond occupancy assumptions.
                </p>
              </div>
            )}
          </div>

          {/* Cash Summary */}
          <div className="pt-4 border-t border-gray-700">
            <h4 className="text-sm font-medium text-gray-400 mb-3">Cash Required to Close</h4>
            <div className="bg-gray-900/50 rounded-lg p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Down Payment ({inputs.downPaymentPercent}%)</span>
                <span className="text-white">{formatCurrency(downPayment)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Closing Costs ({inputs.closingCostPercent}%)</span>
                <span className="text-white">{formatCurrency(closingCosts)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Furnishing Budget</span>
                <span className="text-white">{formatCurrency(inputs.furnishingBudget)}</span>
              </div>
              {inputs.renovationBudget > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Renovation/Rehab</span>
                  <span className="text-white">{formatCurrency(inputs.renovationBudget)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm pt-2 border-t border-gray-700">
                <span className="text-white font-medium">Total Cash Needed</span>
                <span className="text-emerald-400 font-bold">{formatCurrency(totalCashToClose)}</span>
              </div>
            </div>
            <div className="mt-3 text-sm text-gray-500">
              Loan Amount: {formatCurrency(loanAmount)} at {inputs.interestRate}% for {inputs.loanTermYears} years
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
