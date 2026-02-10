import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { z } from "zod";

// Validation schema for creating a room
const CreateRoomSchema = z.object({
  roomType: z.enum(["living", "bedroom", "kitchen", "bathroom", "office", "dining"]),
  name: z.string().min(1, "Name is required").max(50),
  widthFt: z.number().positive().optional(),
  lengthFt: z.number().positive().optional(),
  heightFt: z.number().positive().optional(),
});

interface RoomsContext {
  params: Promise<{ id: string }>;
}

// GET /api/design/projects/[id]/rooms - List all rooms in a project
export async function GET(request: NextRequest, context: RoomsContext) {
  try {
    const { id: projectId } = await context.params;

    // Verify project exists
    const project = await prisma.designProject.findUnique({
      where: { id: projectId },
    });

    if (!project) {
      return NextResponse.json(
        { success: false, error: "Project not found" },
        { status: 404 }
      );
    }

    const rooms = await prisma.designRoom.findMany({
      where: { projectId },
      include: {
        products: {
          select: {
            id: true,
            name: true,
            category: true,
            price: true,
            imageUrl: true,
          },
        },
        _count: {
          select: {
            products: true,
          },
        },
      },
      orderBy: { createdAt: "asc" },
    });

    return NextResponse.json({
      success: true,
      data: rooms,
    });
  } catch (error) {
    console.error("Error fetching rooms:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch rooms" },
      { status: 500 }
    );
  }
}

// POST /api/design/projects/[id]/rooms - Create a new room
export async function POST(request: NextRequest, context: RoomsContext) {
  try {
    const { id: projectId } = await context.params;
    const body = await request.json();

    // Validate input
    const validation = CreateRoomSchema.safeParse(body);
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

    // Verify project exists
    const project = await prisma.designProject.findUnique({
      where: { id: projectId },
    });

    if (!project) {
      return NextResponse.json(
        { success: false, error: "Project not found" },
        { status: 404 }
      );
    }

    const { roomType, name, widthFt, lengthFt, heightFt } = validation.data;

    // Calculate sqft if dimensions provided
    const sqft = widthFt && lengthFt ? widthFt * lengthFt : undefined;

    // Create room
    const room = await prisma.designRoom.create({
      data: {
        projectId,
        roomType,
        name,
        widthFt,
        lengthFt,
        heightFt,
        sqft,
        originalPhotos: [],
        generationStatus: "pending",
      },
    });

    // Update project status if this is the first room
    const roomCount = await prisma.designRoom.count({
      where: { projectId },
    });

    if (roomCount === 1 && project.status === "draft") {
      await prisma.designProject.update({
        where: { id: projectId },
        data: { status: "capturing" },
      });
    }

    return NextResponse.json({
      success: true,
      data: room,
    });
  } catch (error) {
    console.error("Error creating room:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create room" },
      { status: 500 }
    );
  }
}
