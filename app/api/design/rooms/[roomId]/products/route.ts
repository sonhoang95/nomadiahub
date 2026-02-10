import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import type { DesignPersona, BudgetTier, RoomType, ProductCategory, Retailer } from "@/lib/design-types";
import { BUDGET_MULTIPLIERS } from "@/lib/design-types";

interface ProductsContext {
  params: Promise<{ roomId: string }>;
}

interface IdentifiedProduct {
  name: string;
  category: ProductCategory;
  description: string;
  estimatedPrice: number;
  searchTerms: string[];
}

// Identify products in rendered image using Gemini
async function identifyProductsWithGemini(
  renderUrl: string,
  roomType: RoomType,
  persona: DesignPersona,
  budget: BudgetTier
): Promise<IdentifiedProduct[]> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    console.warn("Gemini API key not configured, returning mock products");
    return generateMockProducts(roomType, budget);
  }

  try {
    // Fetch and convert image to base64
    const imageResponse = await fetch(renderUrl);
    const buffer = await imageResponse.arrayBuffer();
    const base64 = Buffer.from(buffer).toString("base64");
    const mimeType = imageResponse.headers.get("content-type") || "image/jpeg";

    const budgetRange = BUDGET_MULTIPLIERS[budget];
    const priceGuidance = {
      budget: "affordable, value-focused ($50-$500 per item)",
      mid: "quality, mid-range ($100-$1500 per item)",
      luxury: "premium, high-end ($500-$5000+ per item)",
    }[budget];

    const prompt = `You are an expert interior designer identifying furniture and decor items in a room render.

Analyze this ${roomType} design image and identify all the furniture, decor, lighting, and accessories visible.

Budget tier: ${budget} (${priceGuidance})
Target tenant: ${persona.replace("_", " ")}

For each item, provide:
- name: specific product name (e.g., "Mid-Century Modern Walnut Coffee Table")
- category: one of "furniture", "lighting", "decor", "textiles", "electronics", "appliances"
- description: brief description of style, color, material
- estimatedPrice: realistic price for ${budget} budget tier
- searchTerms: array of 3-4 search terms to find this product online

Respond with a JSON array of products. Include 8-12 items that are clearly visible.
Format: [{"name": "...", "category": "...", "description": "...", "estimatedPrice": 0, "searchTerms": ["...", "..."]}]

Return ONLY the JSON array, no markdown or explanation.`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: prompt },
                {
                  inline_data: {
                    mime_type: mimeType,
                    data: base64,
                  },
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 2000,
          },
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!content) {
      throw new Error("No content in response");
    }

    // Parse JSON from response
    let jsonStr = content;
    const jsonMatch = content.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
    if (jsonMatch) {
      jsonStr = jsonMatch[1];
    } else {
      const arrayMatch = content.match(/\[[\s\S]*\]/);
      if (arrayMatch) {
        jsonStr = arrayMatch[0];
      }
    }

    const products = JSON.parse(jsonStr);
    return products.map((p: IdentifiedProduct) => ({
      name: p.name,
      category: p.category as ProductCategory,
      description: p.description,
      estimatedPrice: p.estimatedPrice,
      searchTerms: p.searchTerms || [p.name],
    }));
  } catch (error) {
    console.error("Product identification failed:", error);
    return generateMockProducts(roomType, budget);
  }
}

// Generate mock products based on room type and budget
function generateMockProducts(roomType: RoomType, budget: BudgetTier): IdentifiedProduct[] {
  const priceMultiplier = budget === "luxury" ? 3 : budget === "mid" ? 1.5 : 1;

  const roomProducts: Record<RoomType, IdentifiedProduct[]> = {
    living: [
      { name: "Modern Sectional Sofa", category: "furniture", description: "L-shaped sectional in gray fabric", estimatedPrice: Math.round(1200 * priceMultiplier), searchTerms: ["sectional sofa gray", "modern L shaped couch"] },
      { name: "Walnut Coffee Table", category: "furniture", description: "Mid-century modern with storage", estimatedPrice: Math.round(350 * priceMultiplier), searchTerms: ["walnut coffee table", "mid century coffee table"] },
      { name: "Floor Lamp", category: "lighting", description: "Arc floor lamp with brass finish", estimatedPrice: Math.round(180 * priceMultiplier), searchTerms: ["arc floor lamp", "brass floor lamp modern"] },
      { name: "Area Rug 8x10", category: "textiles", description: "Neutral geometric pattern", estimatedPrice: Math.round(400 * priceMultiplier), searchTerms: ["area rug 8x10", "geometric rug neutral"] },
      { name: "Accent Chair", category: "furniture", description: "Velvet accent chair in emerald", estimatedPrice: Math.round(450 * priceMultiplier), searchTerms: ["velvet accent chair", "emerald green chair"] },
      { name: "TV Stand", category: "furniture", description: "70-inch media console walnut", estimatedPrice: Math.round(500 * priceMultiplier), searchTerms: ["tv stand 70 inch", "walnut media console"] },
      { name: "Throw Pillows Set", category: "textiles", description: "Set of 4 decorative pillows", estimatedPrice: Math.round(80 * priceMultiplier), searchTerms: ["throw pillow set", "decorative pillows living room"] },
      { name: "Wall Art Set", category: "decor", description: "Abstract canvas prints set of 3", estimatedPrice: Math.round(150 * priceMultiplier), searchTerms: ["wall art set", "abstract canvas prints"] },
    ],
    bedroom: [
      { name: "Platform Bed Frame", category: "furniture", description: "King size upholstered platform bed", estimatedPrice: Math.round(800 * priceMultiplier), searchTerms: ["platform bed king", "upholstered bed frame"] },
      { name: "Nightstand Pair", category: "furniture", description: "Modern nightstands with drawers", estimatedPrice: Math.round(400 * priceMultiplier), searchTerms: ["nightstand set", "modern bedside table"] },
      { name: "Dresser", category: "furniture", description: "6-drawer dresser in white oak", estimatedPrice: Math.round(700 * priceMultiplier), searchTerms: ["6 drawer dresser", "white oak dresser"] },
      { name: "Table Lamps", category: "lighting", description: "Ceramic table lamps set of 2", estimatedPrice: Math.round(120 * priceMultiplier), searchTerms: ["ceramic table lamp", "bedside lamp set"] },
      { name: "Duvet Cover Set", category: "textiles", description: "King duvet set in white linen", estimatedPrice: Math.round(180 * priceMultiplier), searchTerms: ["linen duvet cover king", "white bedding set"] },
      { name: "Blackout Curtains", category: "textiles", description: "84-inch blackout curtains", estimatedPrice: Math.round(80 * priceMultiplier), searchTerms: ["blackout curtains", "room darkening curtains"] },
      { name: "Full Length Mirror", category: "decor", description: "Floor mirror with wood frame", estimatedPrice: Math.round(200 * priceMultiplier), searchTerms: ["full length mirror", "floor mirror wood"] },
      { name: "Throw Blanket", category: "textiles", description: "Chunky knit throw blanket", estimatedPrice: Math.round(60 * priceMultiplier), searchTerms: ["chunky knit blanket", "throw blanket bedroom"] },
    ],
    kitchen: [
      { name: "Bar Stools Set", category: "furniture", description: "Counter height stools set of 3", estimatedPrice: Math.round(450 * priceMultiplier), searchTerms: ["counter height bar stools", "kitchen bar stool set"] },
      { name: "Pendant Lights", category: "lighting", description: "Kitchen island pendant set of 3", estimatedPrice: Math.round(250 * priceMultiplier), searchTerms: ["kitchen pendant lights", "island pendant set"] },
      { name: "Kitchen Rug", category: "textiles", description: "Washable kitchen runner rug", estimatedPrice: Math.round(60 * priceMultiplier), searchTerms: ["kitchen runner rug", "washable kitchen mat"] },
      { name: "Knife Block Set", category: "appliances", description: "15-piece knife set with block", estimatedPrice: Math.round(150 * priceMultiplier), searchTerms: ["knife block set", "kitchen knife set"] },
      { name: "Coffee Maker", category: "appliances", description: "12-cup programmable coffee maker", estimatedPrice: Math.round(80 * priceMultiplier), searchTerms: ["coffee maker", "programmable coffee machine"] },
      { name: "Instant Pot", category: "appliances", description: "6-quart multi-cooker", estimatedPrice: Math.round(100 * priceMultiplier), searchTerms: ["instant pot", "pressure cooker 6 qt"] },
    ],
    bathroom: [
      { name: "Bath Towel Set", category: "textiles", description: "6-piece towel set in white", estimatedPrice: Math.round(80 * priceMultiplier), searchTerms: ["bath towel set", "white towels set"] },
      { name: "Shower Curtain", category: "textiles", description: "Waffle weave shower curtain", estimatedPrice: Math.round(40 * priceMultiplier), searchTerms: ["waffle shower curtain", "white shower curtain"] },
      { name: "Bath Mat", category: "textiles", description: "Memory foam bath mat", estimatedPrice: Math.round(35 * priceMultiplier), searchTerms: ["memory foam bath mat", "bathroom rug"] },
      { name: "Vanity Mirror", category: "decor", description: "LED bathroom mirror", estimatedPrice: Math.round(200 * priceMultiplier), searchTerms: ["LED bathroom mirror", "vanity mirror with lights"] },
      { name: "Storage Ladder", category: "furniture", description: "Bamboo towel ladder", estimatedPrice: Math.round(50 * priceMultiplier), searchTerms: ["towel ladder", "bamboo bathroom ladder"] },
    ],
    office: [
      { name: "Office Desk", category: "furniture", description: "60-inch executive desk", estimatedPrice: Math.round(500 * priceMultiplier), searchTerms: ["executive desk", "home office desk 60"] },
      { name: "Ergonomic Chair", category: "furniture", description: "Mesh ergonomic office chair", estimatedPrice: Math.round(350 * priceMultiplier), searchTerms: ["ergonomic office chair", "mesh desk chair"] },
      { name: "Desk Lamp", category: "lighting", description: "LED desk lamp with USB port", estimatedPrice: Math.round(50 * priceMultiplier), searchTerms: ["LED desk lamp", "desk lamp with USB"] },
      { name: "Monitor Stand", category: "furniture", description: "Dual monitor arm mount", estimatedPrice: Math.round(80 * priceMultiplier), searchTerms: ["dual monitor arm", "monitor stand mount"] },
      { name: "Bookshelf", category: "furniture", description: "5-tier ladder bookshelf", estimatedPrice: Math.round(150 * priceMultiplier), searchTerms: ["ladder bookshelf", "5 tier bookcase"] },
      { name: "Desk Organizer", category: "decor", description: "Desktop organizer set", estimatedPrice: Math.round(40 * priceMultiplier), searchTerms: ["desk organizer", "desktop storage set"] },
      { name: "Ring Light", category: "electronics", description: "18-inch ring light with stand", estimatedPrice: Math.round(80 * priceMultiplier), searchTerms: ["ring light 18 inch", "video call ring light"] },
    ],
    dining: [
      { name: "Dining Table", category: "furniture", description: "Extendable dining table seats 6-8", estimatedPrice: Math.round(800 * priceMultiplier), searchTerms: ["extendable dining table", "dining table 6 person"] },
      { name: "Dining Chairs Set", category: "furniture", description: "Upholstered dining chairs set of 6", estimatedPrice: Math.round(600 * priceMultiplier), searchTerms: ["dining chairs set 6", "upholstered dining chairs"] },
      { name: "Chandelier", category: "lighting", description: "Modern dining room chandelier", estimatedPrice: Math.round(300 * priceMultiplier), searchTerms: ["dining room chandelier", "modern chandelier"] },
      { name: "Sideboard", category: "furniture", description: "Buffet sideboard with storage", estimatedPrice: Math.round(500 * priceMultiplier), searchTerms: ["buffet sideboard", "dining room storage"] },
      { name: "Table Runner", category: "textiles", description: "Linen table runner", estimatedPrice: Math.round(30 * priceMultiplier), searchTerms: ["table runner linen", "dining table runner"] },
      { name: "Dinnerware Set", category: "decor", description: "16-piece dinnerware set", estimatedPrice: Math.round(100 * priceMultiplier), searchTerms: ["dinnerware set 16 piece", "stoneware dishes"] },
    ],
  };

  return roomProducts[roomType] || roomProducts.living;
}

// Generate retailer links (mock implementation - would integrate with real APIs)
function generateRetailerLinks(searchTerms: string[], price: number): { retailer: Retailer; url: string }[] {
  const encodedSearch = encodeURIComponent(searchTerms[0]);

  return [
    { retailer: "amazon" as Retailer, url: `https://www.amazon.com/s?k=${encodedSearch}` },
    { retailer: "wayfair" as Retailer, url: `https://www.wayfair.com/keyword.html?keyword=${encodedSearch}` },
    { retailer: "target" as Retailer, url: `https://www.target.com/s?searchTerm=${encodedSearch}` },
  ];
}

// GET /api/design/rooms/[roomId]/products - List products for a room
export async function GET(request: NextRequest, context: ProductsContext) {
  try {
    const { roomId } = await context.params;

    const products = await prisma.roomProduct.findMany({
      where: { roomId },
      orderBy: { createdAt: "asc" },
    });

    return NextResponse.json({
      success: true,
      data: products,
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

// POST /api/design/rooms/[roomId]/products - Generate products from render
export async function POST(request: NextRequest, context: ProductsContext) {
  try {
    const { roomId } = await context.params;

    // Fetch room with project info
    const room = await prisma.designRoom.findUnique({
      where: { id: roomId },
      include: {
        project: {
          select: {
            targetPersona: true,
            budget: true,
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

    const renderedImages = room.renderedImages as string[] | null;
    if (!renderedImages || renderedImages.length === 0) {
      return NextResponse.json(
        { success: false, error: "No rendered images available" },
        { status: 400 }
      );
    }

    // Delete existing products for this room
    await prisma.roomProduct.deleteMany({
      where: { roomId },
    });

    // Identify products from the selected render
    const selectedRender = room.selectedRender || 0;
    const renderUrl = renderedImages[selectedRender];

    const identifiedProducts = await identifyProductsWithGemini(
      renderUrl,
      room.roomType as RoomType,
      room.project.targetPersona as DesignPersona,
      room.project.budget as BudgetTier
    );

    // Create product records with retailer links
    const createdProducts = await Promise.all(
      identifiedProducts.map(async (product) => {
        const retailerLinks = generateRetailerLinks(product.searchTerms, product.estimatedPrice);
        const primaryRetailer = retailerLinks[0];

        return prisma.roomProduct.create({
          data: {
            roomId,
            name: product.name,
            category: product.category,
            description: product.description,
            price: product.estimatedPrice,
            retailer: primaryRetailer.retailer,
            productUrl: primaryRetailer.url,
            aiConfidence: 0.85,
            alternatives: retailerLinks.slice(1),
          },
        });
      })
    );

    return NextResponse.json({
      success: true,
      data: createdProducts,
    });
  } catch (error) {
    console.error("Error generating products:", error);
    return NextResponse.json(
      { success: false, error: "Failed to generate products" },
      { status: 500 }
    );
  }
}
