import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { detectHOARestrictions } from '@/lib/hoa-detector';
import { HOAResponse } from '@/lib/types';

const requestSchema = z.object({
  description: z.string(),
});

export async function POST(request: NextRequest): Promise<NextResponse<HOAResponse>> {
  try {
    const body = await request.json();
    const { description } = requestSchema.parse(body);

    const detection = detectHOARestrictions(description);

    return NextResponse.json({
      success: true,
      data: detection,
    });
  } catch (error) {
    console.error('HOA detection error:', error);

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
