// Property data from RentCast API
export interface PropertyData {
  address: string;
  city: string;
  state: string;
  zipCode: string;
  latitude: number;
  longitude: number;
  bedrooms: number;
  bathrooms: number;
  squareFootage: number;
  yearBuilt: number;
  propertyType: string;
  estimatedValue: number;
  taxAssessment: number;
  hoa: number;
  monthlyTaxes: number;
}

// Rental estimates from RentCast
export interface RentalEstimates {
  rentEstimate: number;
  rentRangeLow: number;
  rentRangeHigh: number;
}

// Combined property info
export interface PropertyInfo extends PropertyData {
  rentalEstimates: RentalEstimates;
  listingDescription?: string;
}

// Yield scenario types
export type ScenarioType = "conservative" | "realistic" | "aggressive";

// Individual yield scenario
export interface YieldScenario {
  type: ScenarioType;
  label: string;
  occupancyRate: number;
  monthlyRate: number;
  monthlyRevenue: number;
  annualRevenue: number;
  monthlyExpenses: number;
  annualExpenses: number;
  monthlyCashFlow: number;
  annualCashFlow: number;
  cashOnCashReturn: number;
  capRate: number;
}

// All three yield calculations
export interface YieldCalculations {
  conservative: YieldScenario;
  realistic: YieldScenario;
  aggressive: YieldScenario;
}

// Calculator inputs (user adjustable)
export interface CalculatorInputs {
  purchasePrice: number;
  downPaymentPercent: number;
  interestRate: number;
  loanTermYears: number;
  monthlyRentOverride?: number;
  managementFeePercent: number;
  furnishingBudget: number;
  renovationBudget: number; // Rehab/renovation costs (added to upfront investment)
  monthlyInsurance: number;
  monthlyUtilities: number;
  maintenancePercent: number;
  vacancyReservePercent: number;
  // New expense fields
  closingCostPercent: number; // Percentage of purchase price (typically 2-5%)
  monthlySupplies: number; // Consumables: soap, detergent, kitchen staples, etc.
  capExPercent: number; // Capital expenditure reserve (roof, HVAC, plumbing, etc.)
}

// STR permit from Austin Open Data
export interface STRPermit {
  permitNumber: string;
  address: string;
  latitude: number;
  longitude: number;
  licenseType: string;
  distanceFromProperty?: number;
}

// Spacing audit result
export interface SpacingAudit {
  passed: boolean;
  nearestSTRDistance: number | null;
  nearbySTRCount: number;
  nearbySTRs: STRPermit[];
  message: string;
}

// HOA detection result
export interface HOADetection {
  hasRestrictions: boolean;
  riskLevel: "none" | "low" | "medium" | "high";
  matchedPhrases: string[];
  message: string;
}

// Hospital info
export interface Hospital {
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  type: "major" | "regional" | "specialty";
}

// Hospital proximity result
export interface HospitalProximity {
  hospital: Hospital;
  distanceMiles: number;
}

// Complete risk assessment
export interface RiskAssessment {
  spacing: SpacingAudit;
  hoa: HOADetection;
  nearestHospitals: HospitalProximity[];
  overallRisk: "low" | "medium" | "high";
}

// Verdict types
export type VerdictType = "go" | "no-go" | "caution";

// Complete analysis result
export interface Analysis {
  id: string;
  address: string;
  propertyData: PropertyInfo;
  yieldCalculations: YieldCalculations;
  riskAssessment: RiskAssessment;
  calculatorInputs: CalculatorInputs;
  verdict: VerdictType;
  verdictReason: string;
  shareId: string;
  createdAt: string;
}

// API request/response types
export interface PropertyRequest {
  input: string; // URL or address
}

export interface PropertyResponse {
  success: boolean;
  data?: PropertyInfo;
  error?: string;
}

export interface CalculateRequest {
  propertyData: PropertyInfo;
  inputs: CalculatorInputs;
}

export interface CalculateResponse {
  success: boolean;
  data?: YieldCalculations;
  error?: string;
}

export interface SpacingRequest {
  latitude: number;
  longitude: number;
}

export interface SpacingResponse {
  success: boolean;
  data?: SpacingAudit;
  error?: string;
}

export interface HOARequest {
  description: string;
}

export interface HOAResponse {
  success: boolean;
  data?: HOADetection;
  error?: string;
}

// ============================================
// Market Analysis & Tenant Persona Types
// ============================================

export type TenantPersona =
  | "travel_healthcare"
  | "tech_worker"
  | "corporate_relocator"
  | "traveling_family"
  | "digital_nomad"
  | "contract_worker"
  | "government_military"
  | "university_affiliated";

export type POICategory =
  | "hospital"
  | "tech_company"
  | "corporate_hq"
  | "university"
  | "government"
  | "military"
  | "coworking"
  | "manufacturing"
  | "construction"
  | "school_district";

export interface NearbyPOI {
  name: string;
  category: POICategory;
  distance: number;
}

export interface PersonaMatch {
  persona: TenantPersona;
  score: number;
  label: string;
  description: string;
  icon: string;
  nearbyPOIs: NearbyPOI[];
  demandLevel: "high" | "medium" | "low";
  avgStayLength: string;
  priceRange: string;
  keyFeatures: string[];
}

export interface MarketAnalysis {
  topPersonas: PersonaMatch[];
  overallDemand: "high" | "medium" | "low";
  marketInsights: string[];
  competitiveAdvantages: string[];
  recommendations: string[];
}

// Updated risk assessment to include market analysis
export interface RiskAssessmentWithMarket extends RiskAssessment {
  marketAnalysis?: MarketAnalysis;
}

// Database types for Supabase
export interface AnalysisRecord {
  id: string;
  address: string;
  property_data: PropertyInfo;
  yield_calculations: YieldCalculations;
  risk_assessment: RiskAssessment | RiskAssessmentWithMarket;
  calculator_inputs: CalculatorInputs;
  verdict: VerdictType;
  verdict_reason: string;
  share_id: string;
  created_at: string;
}

export interface STRPermitRecord {
  id: string;
  permit_number: string;
  address: string;
  latitude: number;
  longitude: number;
  license_type: string;
  updated_at: string;
}
