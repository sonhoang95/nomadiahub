import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { generateRoomSpecificPrompt } from "@/lib/design-personas";
import type { DesignPersona, BudgetTier, RoomType } from "@/lib/design-types";

interface GenerateContext {
  params: Promise<{ roomId: string }>;
}

// ============================================
// Fal.ai API Integration (Primary)
// ============================================

interface FalImage {
  url: string;
  width: number;
  height: number;
  content_type: string;
}

interface FalResponse {
  images: FalImage[];
  seed: number;
  prompt: string;
}

// Generate design using Fal.ai API (much better than Replicate)
async function generateWithFal(
  imageUrl: string,
  prompt: string
): Promise<string[]> {
  const apiKey = process.env.FAL_KEY;

  if (!apiKey) {
    console.warn("Fal.ai API key not configured, trying Replicate fallback...");
    return generateWithReplicateFallback(imageUrl, prompt);
  }

  try {
    // Use Fal.ai's SDXL img2img endpoint
    const response = await fetch("https://fal.run/fal-ai/flux/dev/image-to-image", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Key ${apiKey}`,
      },
      body: JSON.stringify({
        image_url: imageUrl,
        prompt: `Interior design photograph, ${prompt}, professional photography, magazine quality, 8k resolution`,
        strength: 0.75,
        num_inference_steps: 28,
        guidance_scale: 3.5,
        num_images: 1,
        enable_safety_checker: false,
        output_format: "jpeg",
        sync_mode: true, // Wait for result
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("Fal.ai API error:", response.status, errorData);

      // Try alternative Fal model or fallback to Replicate
      if (response.status === 422 || response.status === 400) {
        return await generateWithFalSDXL(imageUrl, prompt, apiKey);
      }

      throw new Error(`Fal.ai API error: ${response.status}`);
    }

    const result: FalResponse = await response.json();

    if (!result.images || result.images.length === 0) {
      throw new Error("No images generated");
    }

    return result.images.map((img) => img.url);
  } catch (error) {
    console.error("Fal.ai generation failed:", error);
    // Fallback to Replicate if Fal fails
    return generateWithReplicateFallback(imageUrl, prompt);
  }
}

// Alternative Fal.ai model using SDXL (text-to-image fallback)
async function generateWithFalSDXL(
  _imageUrl: string, // Not used in text-to-image
  prompt: string,
  apiKey: string
): Promise<string[]> {
  console.log("Trying Fal.ai SDXL model...");

  const response = await fetch("https://fal.run/fal-ai/fast-sdxl", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Key ${apiKey}`,
    },
    body: JSON.stringify({
      prompt: `Interior design photograph of a beautifully designed room, ${prompt}, professional real estate photography, magazine quality`,
      negative_prompt: "blurry, low quality, distorted, watermark, text, logo, cartoon, anime, illustration, bad architecture",
      image_size: "landscape_16_9",
      num_inference_steps: 25,
      guidance_scale: 7.5,
      num_images: 1,
      enable_safety_checker: false,
      sync_mode: true,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error("Fal.ai SDXL error:", errorText);
    throw new Error("Fal.ai SDXL generation failed");
  }

  const result: FalResponse = await response.json();
  return result.images.map((img) => img.url);
}

// ============================================
// Replicate Fallback (if Fal.ai not configured)
// ============================================

async function generateWithReplicateFallback(
  _imageUrl: string, // Not used in text-to-image fallback
  prompt: string
): Promise<string[]> {
  const apiKey = process.env.REPLICATE_API_TOKEN;

  if (!apiKey) {
    console.warn("No AI API keys configured, returning mock renders");
    return generateMockRenders();
  }

  // Use Replicate's official model format
  const response = await fetch("https://api.replicate.com/v1/predictions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      version: "ac732df83cea7fff18b8472768c88ad041fa750ff7682a21affe81863cbe77e4", // stability-ai/sdxl
      input: {
        prompt: `Interior design photograph, ${prompt}, professional photography, magazine quality`,
        negative_prompt: "blurry, low quality, distorted, watermark, text, unrealistic",
        width: 1024,
        height: 768,
        num_outputs: 1,
        guidance_scale: 7.5,
        num_inference_steps: 25,
      },
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    console.error("Replicate API error:", response.status, errorData);
    throw new Error(`Replicate API error: ${response.status}`);
  }

  const prediction = await response.json();
  return await pollReplicateCompletion(prediction, apiKey);
}

// Poll Replicate for prediction completion
async function pollReplicateCompletion(
  prediction: { id: string; status: string; output?: string | string[]; error?: string },
  apiKey: string
): Promise<string[]> {
  let result = prediction;
  let attempts = 0;
  const maxAttempts = 60;

  while (result.status !== "succeeded" && result.status !== "failed" && attempts < maxAttempts) {
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const statusResponse = await fetch(
      `https://api.replicate.com/v1/predictions/${result.id}`,
      { headers: { Authorization: `Bearer ${apiKey}` } }
    );

    result = await statusResponse.json();
    attempts++;
  }

  if (result.status === "failed") {
    throw new Error(result.error || "Generation failed");
  }

  if (result.status !== "succeeded" || !result.output) {
    throw new Error("Generation timed out");
  }

  return Array.isArray(result.output) ? result.output : [result.output];
}

// Generate mock renders for development/testing
function generateMockRenders(): string[] {
  // Using placeholder images for mock renders
  const mockUrls = [
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&h=600&fit=crop",
  ];
  return mockUrls;
}

// POST /api/design/rooms/[roomId]/generate
export async function POST(_request: NextRequest, context: GenerateContext) {
  try {
    const { roomId } = await context.params;

    // Fetch room with project info
    const room = await prisma.designRoom.findUnique({
      where: { id: roomId },
      include: {
        project: {
          select: {
            id: true,
            targetPersona: true,
            budget: true,
            metalFinish: true,
          },
        },
      },
    });

    if (!room) {
      return NextResponse.json(
        { success: false, error: "Room not found" },
        { status: 404 }
      );
    }

    const photos = room.originalPhotos as string[];

    if (!photos || photos.length === 0) {
      return NextResponse.json(
        { success: false, error: "No photos available for generation" },
        { status: 400 }
      );
    }

    // Check if already generating
    if (room.generationStatus === "generating") {
      return NextResponse.json(
        { success: false, error: "Generation already in progress" },
        { status: 400 }
      );
    }

    // Update status to generating
    await prisma.designRoom.update({
      where: { id: roomId },
      data: {
        generationStatus: "generating",
        generationError: null,
      },
    });

    // Generate the design prompt based on persona and room type
    const prompt = generateRoomSpecificPrompt(
      room.roomType as RoomType,
      room.project.targetPersona as DesignPersona,
      room.project.budget as BudgetTier
    );

    // Use the first photo as the base image
    const baseImage = photos[0];

    try {
      // Generate renders
      const renderedImages = await generateWithFal(baseImage, prompt);

      // Generate style notes
      const styleNotes = generateStyleNotes(
        room.roomType as RoomType,
        room.project.targetPersona as DesignPersona,
        room.project.budget as BudgetTier
      );

      // Update room with generated images
      await prisma.designRoom.update({
        where: { id: roomId },
        data: {
          renderedImages: renderedImages,
          styleNotes: styleNotes,
          selectedRender: 0,
          generationStatus: "complete",
          generationError: null,
        },
      });

      return NextResponse.json({
        success: true,
        data: {
          renderedImages,
          styleNotes,
        },
      });
    } catch (genError) {
      // Update with error status
      await prisma.designRoom.update({
        where: { id: roomId },
        data: {
          generationStatus: "failed",
          generationError: genError instanceof Error ? genError.message : "Generation failed",
        },
      });

      throw genError;
    }
  } catch (error) {
    console.error("Generation error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to generate design",
      },
      { status: 500 }
    );
  }
}

// Generate style notes based on persona and room
function generateStyleNotes(
  roomType: RoomType,
  persona: DesignPersona,
  budget: BudgetTier
): string {
  const personaNotes: Record<DesignPersona, Record<RoomType, string>> = {
    travel_nurse: {
      living: "Calming neutral tones with comfortable seating for relaxation after long shifts. Easy-to-clean surfaces and minimal clutter for stress-free living.",
      bedroom: "Sleep-optimized design with blackout curtains, white noise machine placement, and calming color palette. Quality mattress and bedding for restorative rest.",
      kitchen: "Efficient meal prep setup with easy-to-use appliances. Coffee station, Instant Pot, and organized storage for quick healthy meals.",
      bathroom: "Spa-like retreat with soft lighting, quality towels, and relaxing color scheme. Easy-clean surfaces throughout.",
      office: "Simple charting station with good lighting and comfortable seating. Minimal distractions for focused work.",
      dining: "Casual dining area that can double as a work surface. Easy to maintain and clean.",
    },
    digital_nomad: {
      living: "Modern aesthetic with Instagram-worthy backdrop for video calls. Cable management and tech-forward design throughout.",
      bedroom: "Clean separation from workspace with modern minimal design. Quality sleep setup away from work distractions.",
      kitchen: "Coffee-forward design with snack organization. Standing desk-compatible breakfast bar option.",
      bathroom: "Clean modern lines with good selfie lighting. Minimal but high-quality fixtures.",
      office: "Ergonomic workstation as the centerpiece. Ring light positioning, professional backdrop, multiple monitor support.",
      dining: "Flexible space that can serve as secondary workspace. Good lighting for video calls.",
    },
    corporate_executive: {
      living: "Sophisticated entertaining space with premium finishes. Statement pieces and curated art. Smart home integration throughout.",
      bedroom: "Luxury hotel-inspired design with premium bedding. Blackout automation and ambient lighting control.",
      kitchen: "High-end appliances and premium countertops. Wine storage and espresso bar setup.",
      bathroom: "Spa-quality fixtures with rain shower, heated floors consideration. Premium toiletries display.",
      office: "Executive home office with leather seating and wood accents. Video conferencing setup that conveys professionalism.",
      dining: "Formal dining capability with statement chandelier. Premium tableware storage.",
    },
    traveling_family: {
      living: "Durable, family-friendly furniture with stain-resistant fabrics. Entertainment center for movie nights. Toy storage solutions.",
      bedroom: "Flexible sleeping arrangements. Nightlights and kid-safe furniture choices. Easy-to-wash bedding.",
      kitchen: "Family meal prep focused with kid-friendly organization. Easy-clean surfaces and appliances.",
      bathroom: "Kid-safe with non-slip surfaces. Step stool storage and bath toy organization.",
      office: "Multipurpose space that can serve as homework area. Parent workspace with kid visibility.",
      dining: "Durable dining set with easy-clean surfaces. High chair compatible spacing.",
    },
  };

  const budgetNote = {
    budget: "Value-focused selections that maximize impact without breaking the budget.",
    mid: "Quality pieces balanced with smart savings on supporting items.",
    luxury: "Premium materials and designer pieces throughout for maximum impact.",
  };

  const baseNote = personaNotes[persona]?.[roomType] || "Thoughtfully designed space optimized for comfort and functionality.";
  return `${baseNote} ${budgetNote[budget]}`;
}
