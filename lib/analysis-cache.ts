import { prisma } from "./prisma";
import {
  PropertyInfo,
  YieldCalculations,
  CalculatorInputs,
  RiskAssessment,
  VerdictType,
} from "./types";

// Generate a short unique share ID
function generateShareId(): string {
  return Math.random().toString(36).substring(2, 10);
}

// Normalize address for consistent cache keys
function normalizeAddress(address: string): string {
  return address.toLowerCase().trim().replace(/\s+/g, " ");
}

export interface CachedAnalysis {
  id: string;
  propertyData: PropertyInfo;
  yieldCalculations: YieldCalculations;
  calculatorInputs: CalculatorInputs;
  riskAssessment: RiskAssessment;
  verdict: VerdictType;
  verdictReason: string;
  shareId: string;
  createdAt: string;
}

export async function getCachedAnalysis(
  address: string
): Promise<CachedAnalysis | null> {
  try {
    const normalizedAddress = normalizeAddress(address);

    const analysis = await prisma.analysis.findFirst({
      where: { address: normalizedAddress },
      orderBy: { createdAt: "desc" },
    });

    if (!analysis) {
      return null;
    }

    return {
      id: analysis.id,
      propertyData: analysis.propertyData as unknown as PropertyInfo,
      yieldCalculations: analysis.yieldCalculations as unknown as YieldCalculations,
      calculatorInputs: analysis.calculatorInputs as unknown as CalculatorInputs,
      riskAssessment: analysis.riskAssessment as unknown as RiskAssessment,
      verdict: analysis.verdict as VerdictType,
      verdictReason: analysis.verdictReason,
      shareId: analysis.shareId,
      createdAt: analysis.createdAt.toISOString(),
    };
  } catch (error) {
    console.error("Error fetching cached analysis:", error);
    return null;
  }
}

export async function getCachedAnalysisByShareId(
  shareId: string
): Promise<CachedAnalysis | null> {
  try {
    const analysis = await prisma.analysis.findUnique({
      where: { shareId },
    });

    if (!analysis) {
      return null;
    }

    return {
      id: analysis.id,
      propertyData: analysis.propertyData as unknown as PropertyInfo,
      yieldCalculations: analysis.yieldCalculations as unknown as YieldCalculations,
      calculatorInputs: analysis.calculatorInputs as unknown as CalculatorInputs,
      riskAssessment: analysis.riskAssessment as unknown as RiskAssessment,
      verdict: analysis.verdict as VerdictType,
      verdictReason: analysis.verdictReason,
      shareId: analysis.shareId,
      createdAt: analysis.createdAt.toISOString(),
    };
  } catch (error) {
    console.error("Error fetching cached analysis by share ID:", error);
    return null;
  }
}

export async function saveAnalysis(params: {
  address: string;
  propertyData: PropertyInfo;
  yieldCalculations: YieldCalculations;
  calculatorInputs: CalculatorInputs;
  riskAssessment: RiskAssessment;
  verdict: VerdictType;
  verdictReason: string;
}): Promise<CachedAnalysis | null> {
  try {
    const normalizedAddress = normalizeAddress(params.address);
    const shareId = generateShareId();

    const analysis = await prisma.analysis.create({
      data: {
        address: normalizedAddress,
        propertyData: params.propertyData as unknown as object,
        yieldCalculations: params.yieldCalculations as unknown as object,
        calculatorInputs: params.calculatorInputs as unknown as object,
        riskAssessment: params.riskAssessment as unknown as object,
        verdict: params.verdict,
        verdictReason: params.verdictReason,
        shareId,
      },
    });

    return {
      id: analysis.id,
      propertyData: analysis.propertyData as unknown as PropertyInfo,
      yieldCalculations: analysis.yieldCalculations as unknown as YieldCalculations,
      calculatorInputs: analysis.calculatorInputs as unknown as CalculatorInputs,
      riskAssessment: analysis.riskAssessment as unknown as RiskAssessment,
      verdict: analysis.verdict as VerdictType,
      verdictReason: analysis.verdictReason,
      shareId: analysis.shareId,
      createdAt: analysis.createdAt.toISOString(),
    };
  } catch (error) {
    console.error("Error saving analysis:", error);
    return null;
  }
}
