import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { z } from "zod";

// Validation schema for creating a project
const CreateProjectSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  propertyAddress: z.string().optional(),
  linkedAnalysisId: z.string().uuid().optional(),
  targetPersona: z.enum(["travel_nurse", "digital_nomad", "corporate_executive", "traveling_family"]),
  budget: z.enum(["budget", "mid", "luxury"]),
  metalFinish: z.enum([
    "brushed_gold",
    "matte_black",
    "chrome",
    "brushed_nickel",
    "oil_rubbed_bronze",
  ]).optional(),
});

// GET /api/design/projects - List all projects
export async function GET(request: NextRequest) {
  try {
    // Get optional filters from query params
    const { searchParams } = request.nextUrl;
    const status = searchParams.get("status");
    const limit = parseInt(searchParams.get("limit") || "20", 10);
    const offset = parseInt(searchParams.get("offset") || "0", 10);

    const where: Record<string, unknown> = {};
    if (status) {
      where.status = status;
    }

    const [projects, total] = await Promise.all([
      prisma.designProject.findMany({
        where,
        orderBy: { createdAt: "desc" },
        take: limit,
        skip: offset,
        include: {
          rooms: {
            select: {
              id: true,
              roomType: true,
              name: true,
              generationStatus: true,
            },
          },
          _count: {
            select: {
              rooms: true,
              cartItems: true,
            },
          },
        },
      }),
      prisma.designProject.count({ where }),
    ]);

    return NextResponse.json({
      success: true,
      data: {
        projects,
        total,
        limit,
        offset,
      },
    });
  } catch (error) {
    console.error("Error fetching projects:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch projects" },
      { status: 500 }
    );
  }
}

// POST /api/design/projects - Create a new project
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validation = CreateProjectSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid input",
          details: validation.error.issues,
        },
        { status: 400 }
      );
    }

    const { name, propertyAddress, linkedAnalysisId, targetPersona, budget, metalFinish } =
      validation.data;

    // Verify linked analysis exists if provided
    if (linkedAnalysisId) {
      const analysis = await prisma.analysis.findUnique({
        where: { id: linkedAnalysisId },
      });
      if (!analysis) {
        return NextResponse.json(
          { success: false, error: "Linked analysis not found" },
          { status: 404 }
        );
      }
    }

    // Create project
    const project = await prisma.designProject.create({
      data: {
        name,
        propertyAddress,
        linkedAnalysisId,
        targetPersona,
        budget,
        metalFinish: metalFinish || "brushed_nickel",
        status: "draft",
      },
      include: {
        rooms: true,
      },
    });

    return NextResponse.json({
      success: true,
      data: project,
    });
  } catch (error) {
    console.error("Error creating project:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create project" },
      { status: 500 }
    );
  }
}
