import {
  PropertyInfo,
  CalculatorInputs,
  YieldScenario,
  YieldCalculations,
  VerdictType,
} from "./types";

// MTR rate multipliers compared to long-term rent
const MTR_MULTIPLIERS = {
  conservative: 1.3, // 30% premium over long-term rent
  realistic: 1.5, // 50% premium (typical MTR)
  aggressive: 1.8, // 80% premium (peak/furnished finder rates)
};

// Occupancy assumptions by scenario
const OCCUPANCY_RATES = {
  conservative: 0.7,
  realistic: 0.85,
  aggressive: 0.95,
};

export function getDefaultCalculatorInputs(
  propertyInfo: PropertyInfo,
): CalculatorInputs {
  // Estimate monthly supplies based on bedrooms (more guests = more consumables)
  const bedrooms = propertyInfo.bedrooms || 2;
  const baseSupplies = 75; // Base monthly supplies cost
  const perBedroomSupplies = 25; // Additional per bedroom
  const estimatedSupplies = baseSupplies + bedrooms * perBedroomSupplies;

  return {
    purchasePrice: propertyInfo.estimatedValue || 400000,
    downPaymentPercent: 20,
    interestRate: 7.0,
    loanTermYears: 30,
    monthlyRentOverride: undefined,
    managementFeePercent: 10,
    furnishingBudget: 20000,
    renovationBudget: 0, // Rehab/renovation costs (default 0 for turn-key properties)
    monthlyInsurance: 150,
    monthlyUtilities: 200,
    maintenancePercent: 5, // 5% of rent for minor repairs
    vacancyReservePercent: 5, // Additional vacancy buffer
    // New expense defaults
    closingCostPercent: 3, // 3% of purchase price (typical range 2-5%)
    monthlySupplies: estimatedSupplies, // Soap, detergent, kitchen staples, toiletries, etc.
    capExPercent: 7, // 7% of rent for capital expenditures (roof, HVAC, plumbing, etc.)
  };
}

function calculateMonthlyMortgage(
  principal: number,
  annualRate: number,
  termYears: number,
): number {
  if (principal <= 0) return 0;

  const monthlyRate = annualRate / 100 / 12;
  const numPayments = termYears * 12;

  if (monthlyRate === 0) {
    return principal / numPayments;
  }

  const payment =
    (principal * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) /
    (Math.pow(1 + monthlyRate, numPayments) - 1);

  return payment;
}

function calculateScenario(
  type: "conservative" | "realistic" | "aggressive",
  propertyInfo: PropertyInfo,
  inputs: CalculatorInputs,
): YieldScenario {
  const baseRent =
    inputs.monthlyRentOverride || propertyInfo.rentalEstimates.rentEstimate;
  const occupancy = OCCUPANCY_RATES[type];
  const rateMultiplier = MTR_MULTIPLIERS[type];

  // Calculate MTR monthly rate (before occupancy)
  const monthlyRate = Math.round(baseRent * rateMultiplier);

  // Revenue calculations
  const monthlyRevenue = Math.round(monthlyRate * occupancy);
  const annualRevenue = monthlyRevenue * 12;

  // Loan calculations
  const loanAmount =
    inputs.purchasePrice * (1 - inputs.downPaymentPercent / 100);
  const monthlyMortgage = calculateMonthlyMortgage(
    loanAmount,
    inputs.interestRate,
    inputs.loanTermYears,
  );

  // Operating expenses (monthly)
  const monthlyTaxes =
    propertyInfo.monthlyTaxes ||
    Math.round((inputs.purchasePrice * 0.025) / 12);
  const monthlyInsurance = inputs.monthlyInsurance;
  const monthlyUtilities = inputs.monthlyUtilities;
  const monthlyManagement = Math.round(
    monthlyRevenue * (inputs.managementFeePercent / 100),
  );
  const monthlyMaintenance = Math.round(
    monthlyRevenue * (inputs.maintenancePercent / 100),
  );
  const monthlyVacancyReserve = Math.round(
    monthlyRevenue * (inputs.vacancyReservePercent / 100),
  );

  // New expenses
  const monthlySupplies = inputs.monthlySupplies; // Guest supplies: soap, detergent, kitchen staples
  const monthlyCapEx = Math.round(monthlyRevenue * (inputs.capExPercent / 100)); // Capital expenditure reserve

  // Total monthly expenses
  const monthlyExpenses = Math.round(
    monthlyMortgage +
      monthlyTaxes +
      monthlyInsurance +
      monthlyUtilities +
      monthlyManagement +
      monthlyMaintenance +
      monthlyVacancyReserve +
      monthlySupplies +
      monthlyCapEx,
  );
  const annualExpenses = monthlyExpenses * 12;

  // Cash flow
  const monthlyCashFlow = monthlyRevenue - monthlyExpenses;
  const annualCashFlow = monthlyCashFlow * 12;

  // Total cash invested (down payment + furnishing + closing costs + renovation)
  const downPayment = inputs.purchasePrice * (inputs.downPaymentPercent / 100);
  const closingCosts = inputs.purchasePrice * (inputs.closingCostPercent / 100);
  const totalCashInvested =
    downPayment + inputs.furnishingBudget + closingCosts + inputs.renovationBudget;

  // Cash-on-Cash Return
  const cashOnCashReturn =
    totalCashInvested > 0 ? (annualCashFlow / totalCashInvested) * 100 : 0;

  // Cap Rate (NOI / Property Value)
  // NOI = Revenue - Operating Expenses (excluding mortgage)
  const operatingExpenses =
    (monthlyTaxes +
      monthlyInsurance +
      monthlyUtilities +
      monthlyManagement +
      monthlyMaintenance +
      monthlySupplies +
      monthlyCapEx) *
    12;
  const noi = annualRevenue - operatingExpenses;
  const capRate =
    inputs.purchasePrice > 0 ? (noi / inputs.purchasePrice) * 100 : 0;

  const labels = {
    conservative: "Conservative (Floor)",
    realistic: "Realistic (Goal)",
    aggressive: "Aggressive (Ceiling)",
  };

  return {
    type,
    label: labels[type],
    occupancyRate: occupancy,
    monthlyRate,
    monthlyRevenue,
    annualRevenue,
    monthlyExpenses,
    annualExpenses,
    monthlyCashFlow,
    annualCashFlow,
    cashOnCashReturn: Math.round(cashOnCashReturn * 10) / 10,
    capRate: Math.round(capRate * 10) / 10,
  };
}

export function calculateYields(
  propertyInfo: PropertyInfo,
  inputs: CalculatorInputs,
): YieldCalculations {
  return {
    conservative: calculateScenario("conservative", propertyInfo, inputs),
    realistic: calculateScenario("realistic", propertyInfo, inputs),
    aggressive: calculateScenario("aggressive", propertyInfo, inputs),
  };
}

export function determineVerdict(
  yields: YieldCalculations,
  spacingPassed: boolean,
  hoaRiskLevel: string,
): { verdict: VerdictType; reason: string } {
  const realisticCoC = yields.realistic.cashOnCashReturn;
  const conservativeCoC = yields.conservative.cashOnCashReturn;

  // Hard stops
  if (!spacingPassed) {
    return {
      verdict: "no-go",
      reason: "Property fails Austin STR spacing requirement (1,000 ft rule).",
    };
  }

  if (hoaRiskLevel === "high") {
    return {
      verdict: "no-go",
      reason: "High risk of HOA rental restrictions. Verify before proceeding.",
    };
  }

  // Cash-on-cash return thresholds
  if (realisticCoC >= 12) {
    return {
      verdict: "go",
      reason: `Strong projected returns with ${realisticCoC}% cash-on-cash in the realistic scenario.`,
    };
  }

  if (realisticCoC >= 8 && conservativeCoC >= 4) {
    return {
      verdict: "go",
      reason: `Solid projected returns with ${realisticCoC}% cash-on-cash. Conservative floor at ${conservativeCoC}%.`,
    };
  }

  if (realisticCoC >= 5) {
    return {
      verdict: "caution",
      reason: `Moderate returns at ${realisticCoC}% cash-on-cash. Consider negotiating price or reducing expenses.`,
    };
  }

  if (realisticCoC >= 0) {
    return {
      verdict: "caution",
      reason: `Marginal returns at ${realisticCoC}% cash-on-cash. May break even but limited upside.`,
    };
  }

  return {
    verdict: "no-go",
    reason: `Negative cash flow projected. This property would likely lose money as an MTR.`,
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatPercent(value: number): string {
  return `${value >= 0 ? "+" : ""}${value.toFixed(1)}%`;
}
