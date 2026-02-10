'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  Camera,
  Upload,
  X,
  Sparkles,
  Loader2,
  AlertCircle,
  Check,
  Maximize2,
  Trash2,
  RefreshCw,
  Ruler,
  Image as ImageIcon,
  ShoppingCart,
  ChevronLeft,
  ChevronRight,
  Plus,
} from 'lucide-react';
import { HubLayout } from '@/components/layout/HubLayout';
import { GlassCard } from '@/components/ui/GlassCard';
import type { RoomType, GenerationStatus, PhotoAnalysis } from '@/lib/design-types';
import { ROOM_TYPE_LABELS } from '@/lib/design-types';

interface Room {
  id: string;
  projectId: string;
  roomType: RoomType;
  name: string;
  widthFt?: number;
  lengthFt?: number;
  heightFt?: number;
  sqft?: number;
  originalPhotos: string[];
  photoAnalysis?: PhotoAnalysis;
  renderedImages?: string[];
  selectedRender?: number;
  styleNotes?: string;
  generationStatus: GenerationStatus;
  generationError?: string;
  products: Array<{ id: string; name: string; category: string; price: number; imageUrl?: string }>;
  project: {
    id: string;
    name: string;
    targetPersona: string;
    budget: string;
    metalFinish: string;
  };
}

const STATUS_CONFIG: Record<GenerationStatus, { label: string; color: string; bgColor: string }> = {
  pending: { label: 'Upload Photos to Begin', color: 'text-gray-400', bgColor: 'bg-gray-500/20' },
  analyzing: { label: 'Analyzing Room...', color: 'text-blue-400', bgColor: 'bg-blue-500/20' },
  generating: { label: 'Generating Design...', color: 'text-purple-400', bgColor: 'bg-purple-500/20' },
  complete: { label: 'Design Complete', color: 'text-emerald-400', bgColor: 'bg-emerald-500/20' },
  failed: { label: 'Generation Failed', color: 'text-red-400', bgColor: 'bg-red-500/20' },
};

export default function RoomDetailPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.id as string;
  const roomId = params.roomId as string;
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [room, setRoom] = useState<Room | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedRenderIndex, setSelectedRenderIndex] = useState(0);
  const [isMatchingProducts, setIsMatchingProducts] = useState(false);
  const [addingToCartId, setAddingToCartId] = useState<string | null>(null);

  const fetchRoom = useCallback(async () => {
    try {
      const res = await fetch(`/api/design/rooms/${roomId}`);
      const data = await res.json();
      if (data.success) {
        setRoom(data.data);
        if (data.data.selectedRender !== undefined) {
          setSelectedRenderIndex(data.data.selectedRender);
        }
      } else {
        setError(data.error);
      }
    } catch {
      setError('Failed to load room');
    } finally {
      setIsLoading(false);
    }
  }, [roomId]);

  useEffect(() => {
    fetchRoom();
  }, [fetchRoom]);

  const handleFileSelect = async (files: FileList | null) => {
    if (!files || files.length === 0 || !room) return;

    const validFiles = Array.from(files).filter((file) => {
      const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'];
      return validTypes.includes(file.type) && file.size <= 10 * 1024 * 1024;
    });

    if (validFiles.length === 0) {
      setError('No valid images selected. Use JPG, PNG, or WebP under 10MB.');
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);
    setError(null);

    try {
      const formData = new FormData();
      validFiles.forEach((file) => formData.append('photos', file));

      const res = await fetch(
        `/api/design/rooms/${roomId}/upload?projectId=${projectId}`,
        {
          method: 'POST',
          body: formData,
        }
      );

      const data = await res.json();

      if (data.success) {
        // Update room with new photos
        const updatedPhotos = [...(room.originalPhotos || []), ...data.urls];
        await fetch(`/api/design/rooms/${roomId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ originalPhotos: updatedPhotos }),
        });

        await fetchRoom();
        setUploadProgress(100);
      } else {
        setError(data.error || 'Upload failed');
      }
    } catch {
      setError('Failed to upload photos');
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileSelect(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDeletePhoto = async (photoUrl: string) => {
    if (!room) return;
    if (!confirm('Delete this photo?')) return;

    try {
      const updatedPhotos = room.originalPhotos.filter((url) => url !== photoUrl);
      const res = await fetch(`/api/design/rooms/${roomId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ originalPhotos: updatedPhotos }),
      });

      if (res.ok) {
        await fetchRoom();
        setSelectedPhotoIndex(null);
      }
    } catch {
      setError('Failed to delete photo');
    }
  };

  const handleAnalyzeRoom = async () => {
    if (!room || room.originalPhotos.length === 0) return;

    setIsAnalyzing(true);
    setError(null);

    try {
      const res = await fetch(`/api/design/rooms/${roomId}/analyze`, {
        method: 'POST',
      });

      const data = await res.json();

      if (data.success) {
        await fetchRoom();
      } else {
        setError(data.error || 'Analysis failed');
      }
    } catch {
      setError('Failed to analyze room');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleGenerateDesign = async () => {
    if (!room) return;

    try {
      const res = await fetch(`/api/design/rooms/${roomId}/generate`, {
        method: 'POST',
      });

      const data = await res.json();

      if (data.success) {
        // Start polling for status updates
        const pollInterval = setInterval(async () => {
          const statusRes = await fetch(`/api/design/rooms/${roomId}`);
          const statusData = await statusRes.json();
          if (statusData.success) {
            setRoom(statusData.data);
            if (
              statusData.data.generationStatus === 'complete' ||
              statusData.data.generationStatus === 'failed'
            ) {
              clearInterval(pollInterval);
            }
          }
        }, 3000);

        await fetchRoom();
      } else {
        setError(data.error || 'Failed to start generation');
      }
    } catch {
      setError('Failed to generate design');
    }
  };

  if (isLoading) {
    return (
      <HubLayout>
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-white/10 rounded w-1/3" />
            <div className="aspect-video bg-white/5 rounded-xl" />
          </div>
        </div>
      </HubLayout>
    );
  }

  if (error && !room) {
    return (
      <HubLayout>
        <div className="max-w-6xl mx-auto">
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

  if (!room) return null;

  const statusConfig = STATUS_CONFIG[room.generationStatus];
  const hasPhotos = room.originalPhotos.length > 0;
  const hasRenders = room.renderedImages && room.renderedImages.length > 0;
  const canGenerate = hasPhotos && room.generationStatus !== 'generating' && room.generationStatus !== 'analyzing';

  return (
    <HubLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Link
            href={`/design/${projectId}`}
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to {room.project.name}
          </Link>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-white mb-1">{room.name}</h1>
              <p className="text-gray-400">
                {ROOM_TYPE_LABELS[room.roomType]}
                {room.sqft && ` • ${room.sqft} sq ft`}
              </p>
            </div>

            {/* Status Badge */}
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${statusConfig.bgColor}`}>
              {room.generationStatus === 'analyzing' || room.generationStatus === 'generating' ? (
                <Loader2 className={`w-4 h-4 ${statusConfig.color} animate-spin`} />
              ) : room.generationStatus === 'complete' ? (
                <Check className={`w-4 h-4 ${statusConfig.color}`} />
              ) : room.generationStatus === 'failed' ? (
                <AlertCircle className={`w-4 h-4 ${statusConfig.color}`} />
              ) : (
                <Camera className={`w-4 h-4 ${statusConfig.color}`} />
              )}
              <span className={`text-sm font-medium ${statusConfig.color}`}>
                {statusConfig.label}
              </span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content - Photos & Renders */}
          <div className="lg:col-span-2 space-y-6">
            {/* AI Rendered Designs */}
            {hasRenders && (
              <GlassCard variant="strong" hover={false}>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-purple-400" />
                    AI Generated Design
                  </h2>
                  <button
                    onClick={handleGenerateDesign}
                    disabled={room.generationStatus === 'generating'}
                    className="text-sm text-gray-400 hover:text-white flex items-center gap-1 transition-colors"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Regenerate
                  </button>
                </div>

                {/* Main Render Display */}
                <div className="relative aspect-video rounded-xl overflow-hidden bg-black/20 mb-4">
                  <img
                    src={room.renderedImages![selectedRenderIndex]}
                    alt={`Design ${selectedRenderIndex + 1}`}
                    className="w-full h-full object-cover"
                  />

                  {/* Navigation Arrows */}
                  {room.renderedImages!.length > 1 && (
                    <>
                      <button
                        onClick={() =>
                          setSelectedRenderIndex((prev) =>
                            prev === 0 ? room.renderedImages!.length - 1 : prev - 1
                          )
                        }
                        className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full glass-strong text-white hover:bg-white/20 transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() =>
                          setSelectedRenderIndex((prev) =>
                            prev === room.renderedImages!.length - 1 ? 0 : prev + 1
                          )
                        }
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full glass-strong text-white hover:bg-white/20 transition-colors"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}
                </div>

                {/* Render Thumbnails */}
                {room.renderedImages!.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {room.renderedImages!.map((url, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedRenderIndex(index)}
                        className={`flex-shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                          selectedRenderIndex === index
                            ? 'border-purple-500'
                            : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={url} alt={`Design ${index + 1}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}

                {/* Style Notes */}
                {room.styleNotes && (
                  <div className="mt-4 p-4 rounded-xl bg-white/5">
                    <h3 className="text-sm font-medium text-gray-300 mb-2">Design Notes</h3>
                    <p className="text-sm text-gray-400">{room.styleNotes}</p>
                  </div>
                )}
              </GlassCard>
            )}

            {/* Photo Upload Area */}
            <GlassCard variant="strong" hover={false}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                  <Camera className="w-5 h-5 text-blue-400" />
                  Room Photos
                  {hasPhotos && (
                    <span className="text-sm font-normal text-gray-400">
                      ({room.originalPhotos.length}/10)
                    </span>
                  )}
                </h2>
                {hasPhotos && (
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploading || room.originalPhotos.length >= 10}
                    className="text-sm text-purple-400 hover:text-purple-300 flex items-center gap-1 transition-colors disabled:opacity-50"
                  >
                    <Upload className="w-4 h-4" />
                    Add More
                  </button>
                )}
              </div>

              {/* Drop Zone / Upload Area */}
              {!hasPhotos || room.originalPhotos.length < 10 ? (
                <div
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onClick={() => !isUploading && fileInputRef.current?.click()}
                  className={`
                    relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all
                    ${isDragging ? 'border-purple-500 bg-purple-500/10' : 'border-white/20 hover:border-white/40'}
                    ${isUploading ? 'pointer-events-none opacity-50' : ''}
                  `}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
                    multiple
                    onChange={(e) => handleFileSelect(e.target.files)}
                    className="hidden"
                  />

                  {isUploading ? (
                    <div className="space-y-3">
                      <Loader2 className="w-10 h-10 text-purple-400 mx-auto animate-spin" />
                      <p className="text-gray-400">Uploading photos...</p>
                      <div className="w-48 mx-auto h-2 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-purple-500 transition-all duration-300"
                          style={{ width: `${uploadProgress}%` }}
                        />
                      </div>
                    </div>
                  ) : (
                    <>
                      <Upload className="w-10 h-10 text-gray-500 mx-auto mb-3" />
                      <p className="text-gray-300 mb-1">
                        {hasPhotos ? 'Add more photos' : 'Drop photos here or click to upload'}
                      </p>
                      <p className="text-sm text-gray-500">
                        JPG, PNG, or WebP up to 10MB • Up to 10 photos per room
                      </p>
                    </>
                  )}
                </div>
              ) : null}

              {/* Photo Grid */}
              {hasPhotos && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mt-4">
                  {room.originalPhotos.map((url, index) => (
                    <div
                      key={index}
                      className="relative aspect-square rounded-lg overflow-hidden group cursor-pointer"
                      onClick={() => setSelectedPhotoIndex(index)}
                    >
                      <img src={url} alt={`Photo ${index + 1}`} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <button className="p-2 rounded-lg bg-white/20 hover:bg-white/30 transition-colors">
                          <Maximize2 className="w-4 h-4 text-white" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeletePhoto(url);
                          }}
                          className="p-2 rounded-lg bg-red-500/50 hover:bg-red-500/70 transition-colors"
                        >
                          <Trash2 className="w-4 h-4 text-white" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Tips */}
              {!hasPhotos && (
                <div className="mt-4 p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
                  <h3 className="text-sm font-medium text-blue-400 mb-2">Photo Tips</h3>
                  <ul className="text-sm text-gray-400 space-y-1">
                    <li>• Take photos from multiple angles (corners work best)</li>
                    <li>• Include windows and doors for better dimension estimates</li>
                    <li>• Good lighting helps the AI understand the space</li>
                    <li>• 4-6 photos per room is ideal</li>
                  </ul>
                </div>
              )}
            </GlassCard>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Room Analysis */}
            <GlassCard variant="strong" hover={false}>
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Ruler className="w-5 h-5 text-emerald-400" />
                Room Analysis
              </h3>

              {room.photoAnalysis ? (
                <div className="space-y-4">
                  {/* Dimensions */}
                  <div>
                    <div className="text-sm text-gray-500 mb-2">Estimated Dimensions</div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="text-center p-3 rounded-lg bg-white/5">
                        <div className="text-lg font-bold text-white">
                          {room.photoAnalysis.estimatedDimensions.widthFt}'
                        </div>
                        <div className="text-xs text-gray-500">Width</div>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-white/5">
                        <div className="text-lg font-bold text-white">
                          {room.photoAnalysis.estimatedDimensions.lengthFt}'
                        </div>
                        <div className="text-xs text-gray-500">Length</div>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-white/5">
                        <div className="text-lg font-bold text-white">
                          {room.photoAnalysis.estimatedDimensions.heightFt}'
                        </div>
                        <div className="text-xs text-gray-500">Height</div>
                      </div>
                    </div>
                    <div className="text-center mt-2 text-sm text-gray-400">
                      ~{room.photoAnalysis.estimatedDimensions.widthFt * room.photoAnalysis.estimatedDimensions.lengthFt} sq ft
                    </div>
                  </div>

                  {/* Detected Features */}
                  {room.photoAnalysis.detectedFeatures.length > 0 && (
                    <div>
                      <div className="text-sm text-gray-500 mb-2">Detected Features</div>
                      <div className="flex flex-wrap gap-1">
                        {room.photoAnalysis.detectedFeatures.map((feature, i) => (
                          <span
                            key={i}
                            className="px-2 py-1 rounded-full bg-white/5 text-xs text-gray-400"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Confidence */}
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Analysis Confidence</span>
                    <span className="text-emerald-400">
                      {Math.round(room.photoAnalysis.confidence * 100)}%
                    </span>
                  </div>

                  <button
                    onClick={handleAnalyzeRoom}
                    disabled={isAnalyzing}
                    className="w-full px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 text-sm flex items-center justify-center gap-2 transition-colors"
                  >
                    <RefreshCw className={`w-4 h-4 ${isAnalyzing ? 'animate-spin' : ''}`} />
                    Re-analyze
                  </button>
                </div>
              ) : hasPhotos ? (
                <div className="text-center py-4">
                  <p className="text-gray-400 mb-4 text-sm">
                    Analyze your photos to estimate room dimensions
                  </p>
                  <button
                    onClick={handleAnalyzeRoom}
                    disabled={isAnalyzing}
                    className={`
                      w-full px-4 py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2
                      ${isAnalyzing
                        ? 'bg-blue-500/50 cursor-not-allowed'
                        : 'bg-blue-500 hover:bg-blue-600'
                      }
                      text-white
                    `}
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Ruler className="w-4 h-4" />
                        Analyze Room
                      </>
                    )}
                  </button>
                </div>
              ) : (
                <p className="text-gray-500 text-sm text-center py-4">
                  Upload photos to analyze room dimensions
                </p>
              )}
            </GlassCard>

            {/* Generate Design Button */}
            <GlassCard variant="strong" hover={false}>
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-400" />
                AI Design
              </h3>

              {room.generationStatus === 'generating' ? (
                <div className="text-center py-4">
                  <Loader2 className="w-10 h-10 text-purple-400 mx-auto animate-spin mb-3" />
                  <p className="text-gray-300 mb-1">Generating your design...</p>
                  <p className="text-sm text-gray-500">This may take 1-2 minutes</p>
                </div>
              ) : room.generationStatus === 'complete' ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <Check className="w-5 h-5" />
                    <span>Design generated successfully!</span>
                  </div>
                  <button
                    onClick={handleGenerateDesign}
                    className="w-full px-4 py-3 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 font-medium flex items-center justify-center gap-2 transition-colors"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Generate New Variation
                  </button>
                </div>
              ) : (
                <div>
                  {!hasPhotos ? (
                    <p className="text-gray-500 text-sm text-center py-4">
                      Upload at least one photo to generate a design
                    </p>
                  ) : (
                    <button
                      onClick={handleGenerateDesign}
                      disabled={!canGenerate}
                      className={`
                        w-full px-4 py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2
                        ${canGenerate
                          ? 'bg-purple-500 hover:bg-purple-600 text-white'
                          : 'bg-white/10 text-gray-500 cursor-not-allowed'
                        }
                      `}
                    >
                      <Sparkles className="w-5 h-5" />
                      Generate Design
                    </button>
                  )}

                  {room.generationError && (
                    <div className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                      {room.generationError}
                    </div>
                  )}
                </div>
              )}
            </GlassCard>

            {/* Products */}
            <GlassCard variant="strong" hover={false}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-amber-400" />
                  Products
                </h3>
                {room.products.length > 0 && (
                  <span className="text-sm text-gray-400">{room.products.length} items</span>
                )}
              </div>

              {room.products.length > 0 ? (
                <>
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {room.products.slice(0, 5).map((product) => (
                      <div
                        key={product.id}
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors"
                      >
                        <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center overflow-hidden">
                          {product.imageUrl ? (
                            <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                          ) : (
                            <ImageIcon className="w-5 h-5 text-gray-500" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm text-white truncate">{product.name}</div>
                          <div className="text-xs text-gray-500">{product.category}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-emerald-400 font-medium">
                            ${product.price}
                          </span>
                          <button
                            onClick={async () => {
                              setAddingToCartId(product.id);
                              try {
                                await fetch(`/api/design/projects/${projectId}/cart`, {
                                  method: 'POST',
                                  headers: { 'Content-Type': 'application/json' },
                                  body: JSON.stringify({ productId: product.id, quantity: 1 }),
                                });
                              } finally {
                                setAddingToCartId(null);
                              }
                            }}
                            disabled={addingToCartId === product.id}
                            className="p-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 transition-colors disabled:opacity-50"
                          >
                            {addingToCartId === product.id ? (
                              <Loader2 className="w-3 h-3 animate-spin" />
                            ) : (
                              <Plus className="w-3 h-3" />
                            )}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2 mt-4">
                    <Link
                      href={`/design/${projectId}/cart`}
                      className="flex-1 text-center py-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 text-sm font-medium transition-colors"
                    >
                      View Cart
                    </Link>
                    <button
                      onClick={async () => {
                        setIsMatchingProducts(true);
                        try {
                          await fetch(`/api/design/rooms/${roomId}/products`, { method: 'POST' });
                          await fetchRoom();
                        } finally {
                          setIsMatchingProducts(false);
                        }
                      }}
                      disabled={isMatchingProducts}
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 transition-colors disabled:opacity-50"
                      title="Refresh products"
                    >
                      {isMatchingProducts ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <RefreshCw className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </>
              ) : hasRenders ? (
                <div className="text-center py-4">
                  <p className="text-gray-400 mb-4 text-sm">
                    Find matching products from your AI-generated design
                  </p>
                  <button
                    onClick={async () => {
                      setIsMatchingProducts(true);
                      try {
                        await fetch(`/api/design/rooms/${roomId}/products`, { method: 'POST' });
                        await fetchRoom();
                      } finally {
                        setIsMatchingProducts(false);
                      }
                    }}
                    disabled={isMatchingProducts}
                    className={`
                      w-full px-4 py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2
                      ${isMatchingProducts
                        ? 'bg-amber-500/50 cursor-not-allowed'
                        : 'bg-amber-500 hover:bg-amber-600'
                      }
                      text-white
                    `}
                  >
                    {isMatchingProducts ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Finding Products...
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-4 h-4" />
                        Match Products
                      </>
                    )}
                  </button>
                </div>
              ) : (
                <p className="text-gray-500 text-sm text-center py-4">
                  Generate a design to discover matching products
                </p>
              )}
            </GlassCard>
          </div>
        </div>

        {/* Photo Lightbox */}
        {selectedPhotoIndex !== null && (
          <div
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedPhotoIndex(null)}
          >
            <button
              className="absolute top-4 right-4 p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
              onClick={() => setSelectedPhotoIndex(null)}
            >
              <X className="w-6 h-6" />
            </button>

            <img
              src={room.originalPhotos[selectedPhotoIndex]}
              alt={`Photo ${selectedPhotoIndex + 1}`}
              className="max-w-full max-h-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />

            {room.originalPhotos.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedPhotoIndex((prev) =>
                      prev === 0 ? room.originalPhotos.length - 1 : prev! - 1
                    );
                  }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedPhotoIndex((prev) =>
                      prev === room.originalPhotos.length - 1 ? 0 : prev! + 1
                    );
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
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
