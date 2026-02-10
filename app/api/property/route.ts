import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { parsePropertyInput } from '@/lib/url-parser';
import { getPropertyWithRent } from '@/lib/rentcast';
import { PropertyResponse } from '@/lib/types';

const requestSchema = z.object({
  input: z.string().min(1, 'Property URL or address is required'),
});

export async function POST(request: NextRequest): Promise<NextResponse<PropertyResponse>> {
  try {
    const body = await request.json();
    const { input } = requestSchema.parse(body);

    // Parse the input (URL or address)
    const parsed = parsePropertyInput(input);

    if (!parsed.success || !parsed.address) {
      return NextResponse.json(
        { success: false, error: parsed.error || 'Could not parse input' },
        { status: 400 }
      );
    }

    // Fetch property data from RentCast
    const propertyData = await getPropertyWithRent(parsed.address);

    return NextResponse.json({
      success: true,
      data: propertyData,
    });
  } catch (error) {
    console.error('Property API error:', error);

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
