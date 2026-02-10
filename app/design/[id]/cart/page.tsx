'use client';

import { useState, useEffect, useCallback } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ExternalLink,
  AlertCircle,
  Loader2,
  Package,
  X,
  Image as ImageIcon,
} from 'lucide-react';
import { HubLayout } from '@/components/layout/HubLayout';
import { GlassCard } from '@/components/ui/GlassCard';
import type { Retailer } from '@/lib/design-types';
import { RETAILER_INFO } from '@/lib/design-types';

interface CartProduct {
  id: string;
  name: string;
  category: string;
  description?: string;
  price: number;
  retailer: Retailer;
  productUrl: string;
  imageUrl?: string;
  room: {
    id: string;
    name: string;
    roomType: string;
  };
}

interface CartItem {
  id: string;
  productId: string;
  quantity: number;
  notes?: string;
  product: CartProduct;
}

interface RetailerSummary {
  retailer: Retailer;
  retailerName: string;
  retailerColor: string;
  itemCount: number;
  subtotal: number;
}

interface CartData {
  items: CartItem[];
  summary: {
    totalItems: number;
    totalPrice: number;
    byRetailer: RetailerSummary[];
  };
  projectBudget: string;
}

export default function CartPage() {
  const params = useParams();
  const projectId = params.id as string;

  const [cart, setCart] = useState<CartData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatingItemId, setUpdatingItemId] = useState<string | null>(null);
  const [deletingItemId, setDeletingItemId] = useState<string | null>(null);

  const fetchCart = useCallback(async () => {
    try {
      const res = await fetch(`/api/design/projects/${projectId}/cart`);
      const data = await res.json();
      if (data.success) {
        setCart(data.data);
      } else {
        setError(data.error);
      }
    } catch {
      setError('Failed to load cart');
    } finally {
      setIsLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const updateQuantity = async (itemId: string, newQuantity: number) => {
    if (newQuantity < 1) return;

    setUpdatingItemId(itemId);
    try {
      const res = await fetch(`/api/design/projects/${projectId}/cart?itemId=${itemId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity: newQuantity }),
      });

      if (res.ok) {
        await fetchCart();
      }
    } catch {
      setError('Failed to update quantity');
    } finally {
      setUpdatingItemId(null);
    }
  };

  const removeItem = async (itemId: string) => {
    setDeletingItemId(itemId);
    try {
      const res = await fetch(`/api/design/projects/${projectId}/cart?itemId=${itemId}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        await fetchCart();
      }
    } catch {
      setError('Failed to remove item');
    } finally {
      setDeletingItemId(null);
    }
  };

  const clearCart = async () => {
    if (!confirm('Are you sure you want to clear your cart?')) return;

    setIsLoading(true);
    try {
      const res = await fetch(`/api/design/projects/${projectId}/cart?clearAll=true`, {
        method: 'DELETE',
      });

      if (res.ok) {
        await fetchCart();
      }
    } catch {
      setError('Failed to clear cart');
    } finally {
      setIsLoading(false);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  if (isLoading) {
    return (
      <HubLayout>
        <div className="max-w-5xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-white/10 rounded w-1/3" />
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="glass-card p-4 h-24" />
              ))}
            </div>
          </div>
        </div>
      </HubLayout>
    );
  }

  if (error && !cart) {
    return (
      <HubLayout>
        <div className="max-w-5xl mx-auto">
          <div className="glass-card p-8 text-center">
            <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
            <p className="text-red-400 mb-4">{error}</p>
            <Link
              href={`/design/${projectId}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Project
            </Link>
          </div>
        </div>
      </HubLayout>
    );
  }

  const isEmpty = !cart || cart.items.length === 0;

  return (
    <HubLayout>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Link
            href={`/design/${projectId}`}
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Project
          </Link>

          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-white flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
                <ShoppingCart className="w-5 h-5 text-amber-400" />
              </div>
              Shopping Cart
            </h1>

            {!isEmpty && (
              <button
                onClick={clearCart}
                className="text-sm text-gray-400 hover:text-red-400 flex items-center gap-1 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                Clear Cart
              </button>
            )}
          </div>
        </div>

        {isEmpty ? (
          <GlassCard variant="strong" hover={false} className="text-center py-12">
            <Package className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-white mb-2">Your cart is empty</h2>
            <p className="text-gray-400 mb-6">
              Generate designs for your rooms to discover products you can purchase.
            </p>
            <Link
              href={`/design/${projectId}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-purple-500 hover:bg-purple-600 text-white font-medium transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Project
            </Link>
          </GlassCard>
        ) : (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {/* Group by room */}
              {Object.entries(
                cart!.items.reduce((acc, item) => {
                  const roomId = item.product.room.id;
                  if (!acc[roomId]) {
                    acc[roomId] = { room: item.product.room, items: [] };
                  }
                  acc[roomId].items.push(item);
                  return acc;
                }, {} as Record<string, { room: CartProduct['room']; items: CartItem[] }>)
              ).map(([roomId, { room, items }]) => (
                <GlassCard key={roomId} variant="strong" hover={false}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-white">{room.name}</h3>
                    <span className="text-sm text-gray-400">{items.length} items</span>
                  </div>

                  <div className="space-y-4">
                    {items.map((item) => {
                      const retailerInfo = RETAILER_INFO[item.product.retailer];
                      const isUpdating = updatingItemId === item.id;
                      const isDeleting = deletingItemId === item.id;

                      return (
                        <div
                          key={item.id}
                          className={`flex gap-4 p-3 rounded-xl bg-white/5 ${
                            isDeleting ? 'opacity-50' : ''
                          }`}
                        >
                          {/* Product Image */}
                          <div className="w-20 h-20 rounded-lg bg-white/10 flex-shrink-0 overflow-hidden">
                            {item.product.imageUrl ? (
                              <img
                                src={item.product.imageUrl}
                                alt={item.product.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <ImageIcon className="w-8 h-8 text-gray-600" />
                              </div>
                            )}
                          </div>

                          {/* Product Info */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h4 className="font-medium text-white truncate">{item.product.name}</h4>
                                <p className="text-sm text-gray-400 line-clamp-1">
                                  {item.product.description || item.product.category}
                                </p>
                              </div>
                              <button
                                onClick={() => removeItem(item.id)}
                                disabled={isDeleting}
                                className="p-1 text-gray-500 hover:text-red-400 transition-colors"
                              >
                                {isDeleting ? (
                                  <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                  <X className="w-4 h-4" />
                                )}
                              </button>
                            </div>

                            <div className="flex items-center justify-between mt-2">
                              <div className="flex items-center gap-3">
                                {/* Retailer Badge */}
                                <span
                                  className="text-xs px-2 py-1 rounded-full"
                                  style={{
                                    backgroundColor: `${retailerInfo?.color}20`,
                                    color: retailerInfo?.color,
                                  }}
                                >
                                  {retailerInfo?.name || item.product.retailer}
                                </span>

                                {/* Quantity Controls */}
                                <div className="flex items-center gap-1">
                                  <button
                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                    disabled={isUpdating || item.quantity <= 1}
                                    className="p-1 rounded bg-white/10 hover:bg-white/20 disabled:opacity-50 transition-colors"
                                  >
                                    <Minus className="w-3 h-3 text-white" />
                                  </button>
                                  <span className="w-8 text-center text-sm text-white">
                                    {isUpdating ? (
                                      <Loader2 className="w-3 h-3 animate-spin mx-auto" />
                                    ) : (
                                      item.quantity
                                    )}
                                  </span>
                                  <button
                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                    disabled={isUpdating}
                                    className="p-1 rounded bg-white/10 hover:bg-white/20 disabled:opacity-50 transition-colors"
                                  >
                                    <Plus className="w-3 h-3 text-white" />
                                  </button>
                                </div>
                              </div>

                              <div className="flex items-center gap-3">
                                <span className="font-semibold text-emerald-400">
                                  {formatPrice(item.product.price * item.quantity)}
                                </span>
                                <a
                                  href={item.product.productUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="p-1 text-gray-400 hover:text-white transition-colors"
                                >
                                  <ExternalLink className="w-4 h-4" />
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </GlassCard>
              ))}
            </div>

            {/* Order Summary */}
            <div className="space-y-6">
              <GlassCard variant="strong" hover={false}>
                <h3 className="text-lg font-semibold text-white mb-4">Order Summary</h3>

                {/* Retailer Breakdown */}
                <div className="space-y-3 mb-6">
                  {cart!.summary.byRetailer.map((retailer) => (
                    <div key={retailer.retailer} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: retailer.retailerColor }}
                        />
                        <span className="text-gray-400">{retailer.retailerName}</span>
                        <span className="text-xs text-gray-500">({retailer.itemCount})</span>
                      </div>
                      <span className="text-white">{formatPrice(retailer.subtotal)}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-white/10 pt-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400">Total Items</span>
                    <span className="text-white">{cart!.summary.totalItems}</span>
                  </div>
                  <div className="flex items-center justify-between text-lg">
                    <span className="font-semibold text-white">Estimated Total</span>
                    <span className="font-bold text-emerald-400">
                      {formatPrice(cart!.summary.totalPrice)}
                    </span>
                  </div>
                </div>
              </GlassCard>

              {/* Checkout by Retailer */}
              <GlassCard variant="strong" hover={false}>
                <h3 className="text-lg font-semibold text-white mb-4">Checkout</h3>
                <p className="text-sm text-gray-400 mb-4">
                  Click each retailer button to open their website with your items.
                </p>

                <div className="space-y-3">
                  {cart!.summary.byRetailer.map((retailer) => (
                    <a
                      key={retailer.retailer}
                      href={`https://www.${retailer.retailer}.com`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 rounded-xl transition-all hover:scale-[1.02]"
                      style={{
                        backgroundColor: `${retailer.retailerColor}20`,
                        borderColor: `${retailer.retailerColor}40`,
                        borderWidth: 1,
                      }}
                    >
                      <div className="flex items-center gap-2">
                        <span style={{ color: retailer.retailerColor }} className="font-medium">
                          {retailer.retailerName}
                        </span>
                        <span className="text-xs text-gray-400">
                          {retailer.itemCount} items
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-white font-medium">
                          {formatPrice(retailer.subtotal)}
                        </span>
                        <ExternalLink className="w-4 h-4 text-gray-400" />
                      </div>
                    </a>
                  ))}
                </div>
              </GlassCard>

              {/* Budget Comparison */}
              {cart!.projectBudget && (
                <GlassCard variant="subtle" hover={false}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Budget Tier</span>
                    <span className="text-white capitalize">{cart!.projectBudget}</span>
                  </div>
                </GlassCard>
              )}
            </div>
          </div>
        )}

        {/* Error Toast */}
        {error && (
          <div className="fixed bottom-4 right-4 p-4 rounded-xl glass-strong border border-red-500/20 flex items-center gap-3 text-red-400 animate-fade-in-up z-50">
            <AlertCircle className="w-5 h-5" />
            <span>{error}</span>
            <button onClick={() => setError(null)} className="ml-2 text-gray-400 hover:text-white">
              ×
            </button>
          </div>
        )}
      </div>
    </HubLayout>
  );
}
