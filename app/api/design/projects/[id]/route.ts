import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { z } from "zod";
import { deleteProjectFiles, STORAGE_BUCKETS } from "@/lib/storage";

// Validation schema for updating a project
const UpdateProjectSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  propertyAddress: z.string().optional(),
  targetPersona: z
    .enum(["travel_nurse", "digital_nomad", "corporate_executive", "traveling_family"])
    .optional(),
  budget: z.enum(["budget", "mid", "luxury"]).optional(),
  metalFinish: z
    .enum([
      "brushed_gold",
      "matte_black",
      "chrome",
      "brushed_nickel",
      "oil_rubbed_bronze",
    ])
    .optional(),
  status: z
    .enum(["draft", "capturing", "generating", "reviewing", "complete"])
    .optional(),
});

interface ProjectContext {
  params: Promise<{ id: string }>;
}

// GET /api/design/projects/[id] - Get a single project
export async function GET(request: NextRequest, context: ProjectContext) {
  try {
    const { id } = await context.params;

    const project = await prisma.designProject.findUnique({
      where: { id },
      include: {
        rooms: {
          include: {
            products: true,
          },
          orderBy: { createdAt: "asc" },
        },
        cartItems: {
          include: {
            product: true,
          },
        },
        finishSchedule: true,
        linkedAnalysis: {
          select: {
            id: true,
            address: true,
            verdict: true,
          },
        },
      },
    });

    if (!project) {
      return NextResponse.json(
        { success: false, error: "Project not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: project,
    });
  } catch (error) {
    console.error("Error fetching project:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch project" },
      { status: 500 }
    );
  }
}

// PUT /api/design/projects/[id] - Update a project
export async function PUT(request: NextRequest, context: ProjectContext) {
  try {
    const { id } = await context.params;
    const body = await request.json();

    // Validate input
    const validation = UpdateProjectSchema.safeParse(body);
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

    // Check if project exists
    const existing = await prisma.designProject.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json(
        { success: false, error: "Project not found" },
        { status: 404 }
      );
    }

    // Update project
    const project = await prisma.designProject.update({
      where: { id },
      data: validation.data,
      include: {
        rooms: true,
      },
    });

    return NextResponse.json({
      success: true,
      data: project,
    });
  } catch (error) {
    console.error("Error updating project:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update project" },
      { status: 500 }
    );
  }
}

// DELETE /api/design/projects/[id] - Delete a project
export async function DELETE(request: NextRequest, context: ProjectContext) {
  try {
    const { id } = await context.params;

    // Check if project exists
    const existing = await prisma.designProject.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json(
        { success: false, error: "Project not found" },
        { status: 404 }
      );
    }

    // Delete files from storage (best effort)
    try {
      await Promise.all([
        deleteProjectFiles(STORAGE_BUCKETS.DESIGN_PHOTOS, id),
        deleteProjectFiles(STORAGE_BUCKETS.DESIGN_RENDERS, id),
      ]);
    } catch (storageError) {
      console.error("Error deleting project files:", storageError);
      // Continue with database deletion even if storage cleanup fails
    }

    // Delete project (cascade deletes rooms, products, cart items, finish schedule)
    await prisma.designProject.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: "Project deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting project:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete project" },
      { status: 500 }
    );
  }
}
