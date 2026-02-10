import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { z } from "zod";
import type { Retailer } from "@/lib/design-types";
import { RETAILER_INFO } from "@/lib/design-types";

interface CartContext {
  params: Promise<{ id: string }>;
}

// Validation schema for adding to cart
const AddToCartSchema = z.object({
  productId: z.string().uuid(),
  quantity: z.number().int().positive().default(1),
  notes: z.string().optional(),
});

// Validation schema for updating cart item
const UpdateCartItemSchema = z.object({
  quantity: z.number().int().positive().optional(),
  notes: z.string().optional(),
});

// GET /api/design/projects/[id]/cart - Get cart with summary
export async function GET(request: NextRequest, context: CartContext) {
  try {
    const { id: projectId } = await context.params;

    // Verify project exists
    const project = await prisma.designProject.findUnique({
      where: { id: projectId },
      select: { id: true, name: true, budget: true },
    });

    if (!project) {
      return NextResponse.json(
        { success: false, error: "Project not found" },
        { status: 404 }
      );
    }

    // Fetch cart items with product details
    const cartItems = await prisma.shoppingCartItem.findMany({
      where: { projectId },
      include: {
        product: {
          include: {
            room: {
              select: {
                id: true,
                name: true,
                roomType: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: "asc" },
    });

    // Calculate totals
    let totalItems = 0;
    let totalPrice = 0;
    const byRetailer: Record<string, { items: number; subtotal: number }> = {};

    for (const item of cartItems) {
      const itemTotal = item.product.price * item.quantity;
      totalItems += item.quantity;
      totalPrice += itemTotal;

      const retailer = item.product.retailer;
      if (!byRetailer[retailer]) {
        byRetailer[retailer] = { items: 0, subtotal: 0 };
      }
      byRetailer[retailer].items += item.quantity;
      byRetailer[retailer].subtotal += itemTotal;
    }

    // Format retailer summary
    const retailerSummary = Object.entries(byRetailer).map(([retailer, data]) => ({
      retailer: retailer as Retailer,
      retailerName: RETAILER_INFO[retailer as Retailer]?.name || retailer,
      retailerColor: RETAILER_INFO[retailer as Retailer]?.color || "#666",
      itemCount: data.items,
      subtotal: data.subtotal,
    }));

    return NextResponse.json({
      success: true,
      data: {
        items: cartItems.map((item) => ({
          id: item.id,
          productId: item.productId,
          quantity: item.quantity,
          notes: item.notes,
          product: {
            id: item.product.id,
            name: item.product.name,
            category: item.product.category,
            description: item.product.description,
            price: item.product.price,
            retailer: item.product.retailer,
            productUrl: item.product.productUrl,
            imageUrl: item.product.imageUrl,
            room: item.product.room,
          },
        })),
        summary: {
          totalItems,
          totalPrice,
          byRetailer: retailerSummary,
        },
        projectBudget: project.budget,
      },
    });
  } catch (error) {
    console.error("Error fetching cart:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch cart" },
      { status: 500 }
    );
  }
}

// POST /api/design/projects/[id]/cart - Add item to cart
export async function POST(request: NextRequest, context: CartContext) {
  try {
    const { id: projectId } = await context.params;
    const body = await request.json();

    // Validate input
    const validation = AddToCartSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: "Invalid input", details: validation.error.issues },
        { status: 400 }
      );
    }

    const { productId, quantity, notes } = validation.data;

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

    // Verify product exists
    const product = await prisma.roomProduct.findUnique({
      where: { id: productId },
    });

    if (!product) {
      return NextResponse.json(
        { success: false, error: "Product not found" },
        { status: 404 }
      );
    }

    // Check if item already in cart
    const existingItem = await prisma.shoppingCartItem.findUnique({
      where: {
        projectId_productId: {
          projectId,
          productId,
        },
      },
    });

    let cartItem;
    if (existingItem) {
      // Update quantity
      cartItem = await prisma.shoppingCartItem.update({
        where: { id: existingItem.id },
        data: {
          quantity: existingItem.quantity + quantity,
          notes: notes || existingItem.notes,
        },
        include: { product: true },
      });
    } else {
      // Create new cart item
      cartItem = await prisma.shoppingCartItem.create({
        data: {
          projectId,
          productId,
          quantity,
          notes,
        },
        include: { product: true },
      });
    }

    return NextResponse.json({
      success: true,
      data: cartItem,
    });
  } catch (error) {
    console.error("Error adding to cart:", error);
    return NextResponse.json(
      { success: false, error: "Failed to add to cart" },
      { status: 500 }
    );
  }
}

// PUT /api/design/projects/[id]/cart - Update cart item
export async function PUT(request: NextRequest, context: CartContext) {
  try {
    const { id: projectId } = await context.params;
    const { searchParams } = request.nextUrl;
    const itemId = searchParams.get("itemId");

    if (!itemId) {
      return NextResponse.json(
        { success: false, error: "Item ID required" },
        { status: 400 }
      );
    }

    const body = await request.json();

    // Validate input
    const validation = UpdateCartItemSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: "Invalid input", details: validation.error.issues },
        { status: 400 }
      );
    }

    // Verify item exists and belongs to project
    const existingItem = await prisma.shoppingCartItem.findFirst({
      where: { id: itemId, projectId },
    });

    if (!existingItem) {
      return NextResponse.json(
        { success: false, error: "Cart item not found" },
        { status: 404 }
      );
    }

    // Update item
    const cartItem = await prisma.shoppingCartItem.update({
      where: { id: itemId },
      data: validation.data,
      include: { product: true },
    });

    return NextResponse.json({
      success: true,
      data: cartItem,
    });
  } catch (error) {
    console.error("Error updating cart item:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update cart item" },
      { status: 500 }
    );
  }
}

// DELETE /api/design/projects/[id]/cart - Remove item from cart
export async function DELETE(request: NextRequest, context: CartContext) {
  try {
    const { id: projectId } = await context.params;
    const { searchParams } = request.nextUrl;
    const itemId = searchParams.get("itemId");
    const clearAll = searchParams.get("clearAll") === "true";

    if (clearAll) {
      // Clear entire cart
      await prisma.shoppingCartItem.deleteMany({
        where: { projectId },
      });

      return NextResponse.json({
        success: true,
        message: "Cart cleared",
      });
    }

    if (!itemId) {
      return NextResponse.json(
        { success: false, error: "Item ID required" },
        { status: 400 }
      );
    }

    // Verify item exists and belongs to project
    const existingItem = await prisma.shoppingCartItem.findFirst({
      where: { id: itemId, projectId },
    });

    if (!existingItem) {
      return NextResponse.json(
        { success: false, error: "Cart item not found" },
        { status: 404 }
      );
    }

    // Delete item
    await prisma.shoppingCartItem.delete({
      where: { id: itemId },
    });

    return NextResponse.json({
      success: true,
      message: "Item removed from cart",
    });
  } catch (error) {
    console.error("Error removing from cart:", error);
    return NextResponse.json(
      { success: false, error: "Failed to remove from cart" },
      { status: 500 }
    );
  }
}
