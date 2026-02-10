import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { performSpacingAudit } from '@/lib/austin-data';
import { SpacingResponse } from '@/lib/types';

const requestSchema = z.object({
  latitude: z.number(),
  longitude: z.number(),
  zipCode: z.string().optional(),
});

export async function POST(request: NextRequest): Promise<NextResponse<SpacingResponse>> {
  try {
    const body = await request.json();
    const { latitude, longitude, zipCode } = requestSchema.parse(body);

    const audit = await performSpacingAudit(latitude, longitude, zipCode);

    return NextResponse.json({
      success: true,
      data: audit,
    });
  } catch (error) {
    console.error('Spacing audit error:', error);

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
