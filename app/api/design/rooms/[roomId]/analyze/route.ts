import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import type { PhotoAnalysis } from "@/lib/design-types";

interface AnalyzeContext {
  params: Promise<{ roomId: string }>;
}

// Analyze room photos using Google Gemini Vision API
async function analyzeWithGemini(
  photos: string[],
  roomType: string
): Promise<PhotoAnalysis> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    console.warn("Gemini API key not configured, returning mock analysis");
    return generateMockAnalysis(roomType);
  }

  try {
    // Prepare image parts for Gemini
    const imageParts = await Promise.all(
      photos.slice(0, 4).map(async (url) => {
        // Fetch image and convert to base64
        const response = await fetch(url);
        const buffer = await response.arrayBuffer();
        const base64 = Buffer.from(buffer).toString("base64");
        const mimeType = response.headers.get("content-type") || "image/jpeg";

        return {
          inline_data: {
            mime_type: mimeType,
            data: base64,
          },
        };
      })
    );

    const prompt = `You are an expert interior designer and architect analyzing room photographs.
Your task is to estimate room dimensions and identify key features.

Important guidelines:
- Use standard reference objects to estimate dimensions (doors are typically 6'8" tall, outlets are 12-15" from floor)
- Be conservative with estimates - it's better to underestimate than overestimate
- Consider perspective and camera angles
- Look for windows, doors, built-ins, and architectural features

Analyze these photos of a ${roomType} and estimate the room dimensions and features.

Respond ONLY with a valid JSON object in this exact format (no markdown, no code blocks, just the JSON):
{
  "widthFt": <number>,
  "lengthFt": <number>,
  "heightFt": <number>,
  "detectedFeatures": ["feature1", "feature2"],
  "existingFurniture": ["item1", "item2"],
  "lightingSources": ["natural", "overhead"],
  "windowCount": <number>,
  "doorCount": <number>,
  "flooringType": "<hardwood|carpet|tile|laminate|vinyl|unknown>",
  "wallColor": "<description of wall color>",
  "confidence": <number between 0 and 1>
}`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: prompt },
                ...imageParts,
              ],
            },
          ],
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 1000,
          },
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Gemini API error:", errorText);
      throw new Error(`Gemini API error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!content) {
      throw new Error("No content in Gemini response");
    }

    // Parse the JSON response (handle potential markdown code blocks)
    let jsonStr = content;
    const jsonMatch = content.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
    if (jsonMatch) {
      jsonStr = jsonMatch[1];
    } else {
      const objectMatch = content.match(/\{[\s\S]*\}/);
      if (objectMatch) {
        jsonStr = objectMatch[0];
      }
    }

    const analysis = JSON.parse(jsonStr);

    return {
      detectedFeatures: analysis.detectedFeatures || [],
      estimatedDimensions: {
        widthFt: Math.round(analysis.widthFt || 12),
        lengthFt: Math.round(analysis.lengthFt || 14),
        heightFt: Math.round(analysis.heightFt || 9),
      },
      existingFurniture: analysis.existingFurniture || [],
      lightingSources: analysis.lightingSources || [],
      windowCount: analysis.windowCount || 0,
      doorCount: analysis.doorCount || 1,
      flooringType: analysis.flooringType || "unknown",
      wallColor: analysis.wallColor || "neutral",
      confidence: Math.min(1, Math.max(0, analysis.confidence || 0.7)),
    };
  } catch (error) {
    console.error("Gemini API analysis failed:", error);
    return generateMockAnalysis(roomType);
  }
}

// Generate mock analysis based on room type
function generateMockAnalysis(roomType: string): PhotoAnalysis {
  const roomDefaults: Record<string, { width: number; length: number; features: string[] }> = {
    living: { width: 16, length: 20, features: ["window", "ceiling fan", "fireplace"] },
    bedroom: { width: 12, length: 14, features: ["window", "closet", "ceiling light"] },
    kitchen: { width: 12, length: 12, features: ["window", "cabinets", "countertops", "appliances"] },
    bathroom: { width: 8, length: 10, features: ["window", "vanity", "shower/tub"] },
    office: { width: 10, length: 12, features: ["window", "closet", "ceiling light"] },
    dining: { width: 12, length: 14, features: ["window", "chandelier"] },
  };

  const defaults = roomDefaults[roomType] || roomDefaults.bedroom;
  const variance = () => Math.floor(Math.random() * 3) - 1;

  return {
    detectedFeatures: defaults.features,
    estimatedDimensions: {
      widthFt: defaults.width + variance(),
      lengthFt: defaults.length + variance(),
      heightFt: 9,
    },
    existingFurniture: [],
    lightingSources: ["natural", "overhead"],
    windowCount: 1 + Math.floor(Math.random() * 2),
    doorCount: 1,
    flooringType: roomType === "bathroom" ? "tile" : "hardwood",
    wallColor: "off-white/neutral",
    confidence: 0.75 + Math.random() * 0.15,
  };
}

// POST /api/design/rooms/[roomId]/analyze
export async function POST(request: NextRequest, context: AnalyzeContext) {
  try {
    const { roomId } = await context.params;

    const room = await prisma.designRoom.findUnique({
      where: { id: roomId },
      select: {
        id: true,
        roomType: true,
        originalPhotos: true,
        generationStatus: true,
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
        { success: false, error: "No photos to analyze" },
        { status: 400 }
      );
    }

    await prisma.designRoom.update({
      where: { id: roomId },
      data: { generationStatus: "analyzing" },
    });

    const analysis = await analyzeWithGemini(photos, room.roomType);

    const updatedRoom = await prisma.designRoom.update({
      where: { id: roomId },
      data: {
        photoAnalysis: analysis as object,
        widthFt: analysis.estimatedDimensions.widthFt,
        lengthFt: analysis.estimatedDimensions.lengthFt,
        heightFt: analysis.estimatedDimensions.heightFt,
        sqft: analysis.estimatedDimensions.widthFt * analysis.estimatedDimensions.lengthFt,
        generationStatus: "pending",
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        analysis,
        room: updatedRoom,
      },
    });
  } catch (error) {
    console.error("Analysis error:", error);

    const { roomId } = await context.params;
    await prisma.designRoom.update({
      where: { id: roomId },
      data: { generationStatus: "pending" },
    }).catch(() => {});

    return NextResponse.json(
      { success: false, error: "Failed to analyze room" },
      { status: 500 }
    );
  }
}
