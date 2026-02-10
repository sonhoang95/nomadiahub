import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { parsePropertyInput } from "@/lib/url-parser";
import { getPropertyWithRent } from "@/lib/rentcast";
import {
  getDefaultCalculatorInputs,
  calculateYields,
  determineVerdict,
} from "@/lib/yield-calculator";
import { performSpacingAudit } from "@/lib/austin-data";
import { detectHOARestrictions } from "@/lib/hoa-detector";
import { findNearestHospitals } from "@/lib/hospital-data";
import { analyzePropertyForPersonas } from "@/lib/austin-market-data";
import {
  getCachedAnalysis,
  saveAnalysis,
  CachedAnalysis,
} from "@/lib/analysis-cache";
import { RiskAssessmentWithMarket } from "@/lib/types";

const requestSchema = z.object({
  input: z.string().min(1, "Address or URL is required"),
  forceRefresh: z.boolean().optional().default(false),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { input, forceRefresh } = requestSchema.parse(body);

    // Parse the input to get the address
    const parsed = parsePropertyInput(input);
    if (!parsed.success || !parsed.address) {
      return NextResponse.json(
        { success: false, error: parsed.error || "Invalid input" },
        { status: 400 }
      );
    }

    const address = parsed.address;

    // Check cache first (unless force refresh is requested)
    if (!forceRefresh) {
      const cached = await getCachedAnalysis(address);
      if (cached) {
        return NextResponse.json({
          success: true,
          data: cached,
          fromCache: true,
        });
      }
    }

    // Fetch fresh data from RentCast
    let propertyData;
    try {
      propertyData = await getPropertyWithRent(address);
    } catch (error) {
      console.error("RentCast API error:", error);
      return NextResponse.json(
        {
          success: false,
          error:
            error instanceof Error
              ? error.message
              : "Failed to fetch property data",
        },
        { status: 500 }
      );
    }

    // Calculate default inputs and yields
    const calculatorInputs = getDefaultCalculatorInputs(propertyData);
    const yieldCalculations = calculateYields(propertyData, calculatorInputs);

    // Perform risk assessments
    const spacingAudit = await performSpacingAudit(
      propertyData.latitude,
      propertyData.longitude,
      propertyData.zipCode
    );

    const hoaDetection = detectHOARestrictions({
      description: propertyData.listingDescription,
      hoaFee: propertyData.hoa,
      propertyType: propertyData.propertyType,
    });

    const nearestHospitals = findNearestHospitals(
      propertyData.latitude,
      propertyData.longitude,
      3
    );

    // Perform comprehensive market analysis for Austin tenant personas
    const marketAnalysis = analyzePropertyForPersonas(
      propertyData.latitude,
      propertyData.longitude,
      {
        bedrooms: propertyData.bedrooms,
        sqft: propertyData.squareFootage,
        propertyType: propertyData.propertyType,
      }
    );

    // Determine overall risk level
    let overallRisk: "low" | "medium" | "high" = "low";
    if (!spacingAudit.passed || hoaDetection.riskLevel === "high") {
      overallRisk = "high";
    } else if (
      hoaDetection.riskLevel === "medium" ||
      spacingAudit.nearbySTRCount > 10
    ) {
      overallRisk = "medium";
    }

    const riskAssessment: RiskAssessmentWithMarket = {
      spacing: spacingAudit,
      hoa: hoaDetection,
      nearestHospitals,
      overallRisk,
      marketAnalysis,
    };

    // Determine verdict
    const verdictResult = determineVerdict(
      yieldCalculations,
      spacingAudit.passed,
      hoaDetection.riskLevel
    );

    // Save to cache
    const savedAnalysis = await saveAnalysis({
      address: propertyData.address,
      propertyData,
      yieldCalculations,
      calculatorInputs,
      riskAssessment,
      verdict: verdictResult.verdict,
      verdictReason: verdictResult.reason,
    });

    // Build response (use saved data if available, otherwise construct it)
    const responseData: CachedAnalysis = savedAnalysis || {
      id: crypto.randomUUID(),
      propertyData,
      yieldCalculations,
      calculatorInputs,
      riskAssessment,
      verdict: verdictResult.verdict,
      verdictReason: verdictResult.reason,
      shareId: Math.random().toString(36).substring(2, 10),
      createdAt: new Date().toISOString(),
    };

    return NextResponse.json({
      success: true,
      data: responseData,
      fromCache: false,
    });
  } catch (error) {
    console.error("Analysis error:", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: error.issues[0]?.message || "Validation error" },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, error: "An unexpected error occurred" },
      { status: 500 }
    );
  }
}
