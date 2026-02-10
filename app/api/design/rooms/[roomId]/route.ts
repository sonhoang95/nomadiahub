import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { z } from "zod";
import { deleteFiles, extractPathFromUrl, STORAGE_BUCKETS } from "@/lib/storage";

// Validation schema for updating a room
const UpdateRoomSchema = z.object({
  name: z.string().min(1).max(50).optional(),
  widthFt: z.number().positive().optional(),
  lengthFt: z.number().positive().optional(),
  heightFt: z.number().positive().optional(),
  selectedRender: z.number().int().min(0).optional(),
  originalPhotos: z.array(z.string().url()).optional(),
});

interface RoomContext {
  params: Promise<{ roomId: string }>;
}

// GET /api/design/rooms/[roomId] - Get a single room
export async function GET(request: NextRequest, context: RoomContext) {
  try {
    const { roomId } = await context.params;

    const room = await prisma.designRoom.findUnique({
      where: { id: roomId },
      include: {
        project: {
          select: {
            id: true,
            name: true,
            targetPersona: true,
            budget: true,
            metalFinish: true,
          },
        },
        products: true,
      },
    });

    if (!room) {
      return NextResponse.json(
        { success: false, error: "Room not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: room,
    });
  } catch (error) {
    console.error("Error fetching room:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch room" },
      { status: 500 }
    );
  }
}

// PUT /api/design/rooms/[roomId] - Update a room
export async function PUT(request: NextRequest, context: RoomContext) {
  try {
    const { roomId } = await context.params;
    const body = await request.json();

    // Validate input
    const validation = UpdateRoomSchema.safeParse(body);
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

    // Check if room exists
    const existing = await prisma.designRoom.findUnique({
      where: { id: roomId },
    });

    if (!existing) {
      return NextResponse.json(
        { success: false, error: "Room not found" },
        { status: 404 }
      );
    }

    const { widthFt, lengthFt, ...rest } = validation.data;

    // Calculate sqft if dimensions updated
    let sqft = existing.sqft;
    if (widthFt !== undefined || lengthFt !== undefined) {
      const finalWidth = widthFt ?? existing.widthFt;
      const finalLength = lengthFt ?? existing.lengthFt;
      sqft = finalWidth && finalLength ? finalWidth * finalLength : null;
    }

    // Update room
    const room = await prisma.designRoom.update({
      where: { id: roomId },
      data: {
        ...rest,
        widthFt,
        lengthFt,
        sqft,
      },
      include: {
        products: true,
      },
    });

    return NextResponse.json({
      success: true,
      data: room,
    });
  } catch (error) {
    console.error("Error updating room:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update room" },
      { status: 500 }
    );
  }
}

// DELETE /api/design/rooms/[roomId] - Delete a room
export async function DELETE(request: NextRequest, context: RoomContext) {
  try {
    const { roomId } = await context.params;

    // Check if room exists and get photo URLs
    const existing = await prisma.designRoom.findUnique({
      where: { id: roomId },
      select: {
        id: true,
        projectId: true,
        originalPhotos: true,
        renderedImages: true,
      },
    });

    if (!existing) {
      return NextResponse.json(
        { success: false, error: "Room not found" },
        { status: 404 }
      );
    }

    // Delete files from storage (best effort)
    try {
      const photoPaths: string[] = [];
      const renderPaths: string[] = [];

      // Extract paths from photo URLs
      const originalPhotos = existing.originalPhotos as string[];
      for (const url of originalPhotos) {
        const path = extractPathFromUrl(url, STORAGE_BUCKETS.DESIGN_PHOTOS);
        if (path) photoPaths.push(path);
      }

      // Extract paths from render URLs
      const renderedImages = (existing.renderedImages as string[]) || [];
      for (const url of renderedImages) {
        const path = extractPathFromUrl(url, STORAGE_BUCKETS.DESIGN_RENDERS);
        if (path) renderPaths.push(path);
      }

      await Promise.all([
        deleteFiles(STORAGE_BUCKETS.DESIGN_PHOTOS, photoPaths),
        deleteFiles(STORAGE_BUCKETS.DESIGN_RENDERS, renderPaths),
      ]);
    } catch (storageError) {
      console.error("Error deleting room files:", storageError);
      // Continue with database deletion
    }

    // Delete room (cascade deletes products)
    await prisma.designRoom.delete({
      where: { id: roomId },
    });

    return NextResponse.json({
      success: true,
      message: "Room deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting room:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete room" },
      { status: 500 }
    );
  }
}
