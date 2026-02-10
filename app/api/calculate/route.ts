import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { calculateYields } from '@/lib/yield-calculator';
import { CalculateResponse, PropertyInfo, CalculatorInputs } from '@/lib/types';

const calculatorInputsSchema = z.object({
  purchasePrice: z.number().positive(),
  downPaymentPercent: z.number().min(0).max(100),
  interestRate: z.number().min(0).max(20),
  loanTermYears: z.number().positive(),
  monthlyRentOverride: z.number().positive().optional(),
  managementFeePercent: z.number().min(0).max(50),
  furnishingBudget: z.number().min(0),
  monthlyInsurance: z.number().min(0),
  monthlyUtilities: z.number().min(0),
  maintenancePercent: z.number().min(0).max(20),
  vacancyReservePercent: z.number().min(0).max(20),
});

const requestSchema = z.object({
  propertyData: z.object({
    address: z.string(),
    city: z.string(),
    state: z.string(),
    zipCode: z.string(),
    latitude: z.number(),
    longitude: z.number(),
    bedrooms: z.number(),
    bathrooms: z.number(),
    squareFootage: z.number(),
    yearBuilt: z.number(),
    propertyType: z.string(),
    estimatedValue: z.number(),
    taxAssessment: z.number(),
    monthlyTaxes: z.number(),
    rentalEstimates: z.object({
      rentEstimate: z.number(),
      rentRangeLow: z.number(),
      rentRangeHigh: z.number(),
    }),
    listingDescription: z.string().optional(),
  }),
  inputs: calculatorInputsSchema,
});

export async function POST(request: NextRequest): Promise<NextResponse<CalculateResponse>> {
  try {
    const body = await request.json();
    const { propertyData, inputs } = requestSchema.parse(body);

    const yields = calculateYields(
      propertyData as PropertyInfo,
      inputs as CalculatorInputs
    );

    return NextResponse.json({
      success: true,
      data: yields,
    });
  } catch (error) {
    console.error('Calculate API error:', error);

    if (error instanceof z.ZodError) {
      const zodError = error as z.ZodError;
      return NextResponse.json(
        { success: false, error: zodError.issues[0]?.message || 'Validation error' },
        { status: 400 }
      );
    }

    if (error instanceof Error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: false, error: 'An unexpected error occurred' },
      { status: 500 }
    );
  }
}
