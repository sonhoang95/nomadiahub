'use client';

import { useState, useEffect, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  Plus,
  Trash2,
  Camera,
  Sparkles,
  ShoppingCart,
  FileText,
  Settings,
  ChevronRight,
  ImageIcon,
  Stethoscope,
  Laptop,
  Briefcase,
  Users,
  AlertCircle,
  Check,
  Loader2,
} from 'lucide-react';
import { HubLayout } from '@/components/layout/HubLayout';
import { GlassCard } from '@/components/ui/GlassCard';
import type { RoomType, GenerationStatus } from '@/lib/design-types';
import { ROOM_TYPE_LABELS, METAL_FINISH_LABELS } from '@/lib/design-types';

interface Room {
  id: string;
  roomType: RoomType;
  name: string;
  widthFt?: number;
  lengthFt?: number;
  sqft?: number;
  originalPhotos: string[];
  renderedImages?: string[];
  generationStatus: GenerationStatus;
  products: Array<{ id: string; name: string; price: number }>;
}

interface Project {
  id: string;
  name: string;
  propertyAddress?: string;
  targetPersona: string;
  budget: string;
  metalFinish: string;
  status: string;
  rooms: Room[];
  cartItems: Array<{ id: string; quantity: number }>;
  finishSchedule?: { id: string };
  createdAt: string;
}

const PERSONA_ICONS: Record<string, React.ReactNode> = {
  travel_nurse: <Stethoscope className="w-5 h-5" />,
  digital_nomad: <Laptop className="w-5 h-5" />,
  corporate_executive: <Briefcase className="w-5 h-5" />,
  traveling_family: <Users className="w-5 h-5" />,
};

const PERSONA_LABELS: Record<string, string> = {
  travel_nurse: 'Travel Nurse',
  digital_nomad: 'Digital Nomad',
  corporate_executive: 'Executive',
  traveling_family: 'Family',
};

const BUDGET_LABELS: Record<string, string> = {
  budget: 'Budget-Friendly',
  mid: 'Quality Balance',
  luxury: 'Premium Design',
};

const STATUS_CONFIG: Record<GenerationStatus, { label: string; color: string; icon: React.ReactNode }> = {
  pending: { label: 'Awaiting Photos', color: 'text-gray-400', icon: <Camera className="w-4 h-4" /> },
  analyzing: { label: 'Analyzing...', color: 'text-blue-400', icon: <Loader2 className="w-4 h-4 animate-spin" /> },
  generating: { label: 'Generating...', color: 'text-purple-400', icon: <Sparkles className="w-4 h-4 animate-pulse" /> },
  complete: { label: 'Complete', color: 'text-emerald-400', icon: <Check className="w-4 h-4" /> },
  failed: { label: 'Failed', color: 'text-red-400', icon: <AlertCircle className="w-4 h-4" /> },
};

const ROOM_TYPES: { id: RoomType; label: string }[] = [
  { id: 'living', label: 'Living Room' },
  { id: 'bedroom', label: 'Bedroom' },
  { id: 'kitchen', label: 'Kitchen' },
  { id: 'bathroom', label: 'Bathroom' },
  { id: 'office', label: 'Home Office' },
  { id: 'dining', label: 'Dining Room' },
];

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.id as string;

  const [project, setProject] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAddRoom, setShowAddRoom] = useState(false);
  const [newRoomType, setNewRoomType] = useState<RoomType>('bedroom');
  const [newRoomName, setNewRoomName] = useState('');
  const [isAddingRoom, setIsAddingRoom] = useState(false);
  const [deletingRoomId, setDeletingRoomId] = useState<string | null>(null);

  const fetchProject = useCallback(async () => {
    try {
      const res = await fetch(`/api/design/projects/${projectId}`);
      const data = await res.json();
      if (data.success) {
        setProject(data.data);
      } else {
        setError(data.error);
      }
    } catch {
      setError('Failed to load project');
    } finally {
      setIsLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    fetchProject();
  }, [fetchProject]);

  const handleAddRoom = async () => {
    if (!newRoomName.trim()) return;

    setIsAddingRoom(true);
    try {
      const res = await fetch(`/api/design/projects/${projectId}/rooms`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          roomType: newRoomType,
          name: newRoomName.trim(),
        }),
      });

      const data = await res.json();
      if (data.success) {
        await fetchProject();
        setShowAddRoom(false);
        setNewRoomName('');
      } else {
        setError(data.error);
      }
    } catch {
      setError('Failed to add room');
    } finally {
      setIsAddingRoom(false);
    }
  };

  const handleDeleteRoom = async (roomId: string) => {
    if (!confirm('Are you sure you want to delete this room?')) return;

    setDeletingRoomId(roomId);
    try {
      const res = await fetch(`/api/design/rooms/${roomId}`, {
        method: 'DELETE',
      });

      const data = await res.json();
      if (data.success) {
        await fetchProject();
      } else {
        setError(data.error);
      }
    } catch {
      setError('Failed to delete room');
    } finally {
      setDeletingRoomId(null);
    }
  };

  if (isLoading) {
    return (
      <HubLayout>
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-white/10 rounded w-1/3" />
            <div className="h-4 bg-white/5 rounded w-1/2" />
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="glass-card p-6 h-48" />
              ))}
            </div>
          </div>
        </div>
      </HubLayout>
    );
  }

  if (error && !project) {
    return (
      <HubLayout>
        <div className="max-w-6xl mx-auto">
          <div className="glass-card p-8 text-center">
            <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
            <p className="text-red-400 mb-4">{error}</p>
            <Link
              href="/design"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Design Studio
            </Link>
          </div>
        </div>
      </HubLayout>
    );
  }

  if (!project) return null;

  const totalProducts = project.rooms.reduce((sum, room) => sum + room.products.length, 0);
  const totalCartItems = project.cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const completedRooms = project.rooms.filter((r) => r.generationStatus === 'complete').length;

  return (
    <HubLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/design"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Design Studio
          </Link>

          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">{project.name}</h1>
              {project.propertyAddress && (
                <p className="text-gray-400 mb-3">{project.propertyAddress}</p>
              )}
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-subtle text-sm text-gray-300">
                  {PERSONA_ICONS[project.targetPersona]}
                  {PERSONA_LABELS[project.targetPersona]}
                </span>
                <span className="inline-flex items-center px-3 py-1.5 rounded-full glass-subtle text-sm text-gray-300">
                  {BUDGET_LABELS[project.budget]}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-subtle text-sm text-gray-300">
                  {METAL_FINISH_LABELS[project.metalFinish as keyof typeof METAL_FINISH_LABELS]}
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => router.push(`/design/${projectId}/settings`)}
                className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <GlassCard variant="subtle" hover={false} className="p-4 text-center">
            <div className="text-2xl font-bold text-white">{project.rooms.length}</div>
            <div className="text-sm text-gray-400">Rooms</div>
          </GlassCard>
          <GlassCard variant="subtle" hover={false} className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-400">{completedRooms}</div>
            <div className="text-sm text-gray-400">Designed</div>
          </GlassCard>
          <GlassCard variant="subtle" hover={false} className="p-4 text-center">
            <div className="text-2xl font-bold text-white">{totalProducts}</div>
            <div className="text-sm text-gray-400">Products</div>
          </GlassCard>
          <GlassCard variant="subtle" hover={false} className="p-4 text-center">
            <div className="text-2xl font-bold text-amber-400">{totalCartItems}</div>
            <div className="text-sm text-gray-400">In Cart</div>
          </GlassCard>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <Link
            href={`/design/${projectId}/cart`}
            className="glass-card p-4 flex items-center gap-4 group hover:border-amber-500/30 transition-colors"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center">
              <ShoppingCart className="w-6 h-6 text-amber-400" />
            </div>
            <div className="flex-1">
              <div className="font-semibold text-white group-hover:text-amber-400 transition-colors">
                Shopping Cart
              </div>
              <div className="text-sm text-gray-400">
                {totalCartItems > 0 ? `${totalCartItems} items` : 'No items yet'}
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-500 group-hover:text-amber-400 transition-colors" />
          </Link>

          <Link
            href={`/design/${projectId}/schedule`}
            className="glass-card p-4 flex items-center gap-4 group hover:border-emerald-500/30 transition-colors"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center">
              <FileText className="w-6 h-6 text-emerald-400" />
            </div>
            <div className="flex-1">
              <div className="font-semibold text-white group-hover:text-emerald-400 transition-colors">
                Finish Schedule
              </div>
              <div className="text-sm text-gray-400">
                {project.finishSchedule ? 'View specs' : 'Generate when ready'}
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-500 group-hover:text-emerald-400 transition-colors" />
          </Link>
        </div>

        {/* Rooms Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-white">Rooms</h2>
            <button
              onClick={() => setShowAddRoom(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-500 hover:bg-purple-600 text-white font-medium transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Room
            </button>
          </div>

          {/* Add Room Modal */}
          {showAddRoom && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
              <GlassCard variant="strong" hover={false} className="w-full max-w-md">
                <h3 className="text-lg font-semibold text-white mb-4">Add New Room</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Room Type
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {ROOM_TYPES.map((type) => (
                        <button
                          key={type.id}
                          onClick={() => {
                            setNewRoomType(type.id);
                            if (!newRoomName) setNewRoomName(type.label);
                          }}
                          className={`
                            px-3 py-2 rounded-lg text-sm transition-all
                            ${
                              newRoomType === type.id
                                ? 'bg-purple-500/20 border border-purple-500 text-white'
                                : 'bg-white/5 border border-transparent text-gray-400 hover:bg-white/10'
                            }
                          `}
                        >
                          {type.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Room Name
                    </label>
                    <input
                      type="text"
                      value={newRoomName}
                      onChange={(e) => setNewRoomName(e.target.value)}
                      placeholder="e.g., Primary Bedroom"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                    />
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => {
                      setShowAddRoom(false);
                      setNewRoomName('');
                    }}
                    className="flex-1 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 font-medium transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddRoom}
                    disabled={!newRoomName.trim() || isAddingRoom}
                    className={`
                      flex-1 px-4 py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2
                      ${
                        newRoomName.trim() && !isAddingRoom
                          ? 'bg-purple-500 hover:bg-purple-600 text-white'
                          : 'bg-white/10 text-gray-500 cursor-not-allowed'
                      }
                    `}
                  >
                    {isAddingRoom ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                    Add Room
                  </button>
                </div>
              </GlassCard>
            </div>
          )}

          {/* Rooms Grid */}
          {project.rooms.length === 0 ? (
            <GlassCard variant="subtle" hover={false} className="p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-purple-500/10 flex items-center justify-center">
                <ImageIcon className="w-8 h-8 text-purple-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">No rooms yet</h3>
              <p className="text-gray-400 mb-4">
                Add rooms to your project to start designing.
              </p>
              <button
                onClick={() => setShowAddRoom(true)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-purple-500 hover:bg-purple-600 text-white font-medium transition-colors"
              >
                <Plus className="w-5 h-5" />
                Add Your First Room
              </button>
            </GlassCard>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {project.rooms.map((room) => {
                const statusConfig = STATUS_CONFIG[room.generationStatus];
                const photoCount = room.originalPhotos.length;

                return (
                  <div
                    key={room.id}
                    className="glass-card p-4 group relative"
                  >
                    {/* Room Preview */}
                    <div className="aspect-video rounded-lg bg-white/5 mb-4 overflow-hidden relative">
                      {room.renderedImages && room.renderedImages.length > 0 ? (
                        <img
                          src={room.renderedImages[0]}
                          alt={room.name}
                          className="w-full h-full object-cover"
                        />
                      ) : room.originalPhotos.length > 0 ? (
                        <img
                          src={room.originalPhotos[0]}
                          alt={room.name}
                          className="w-full h-full object-cover opacity-50"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Camera className="w-8 h-8 text-gray-600" />
                        </div>
                      )}

                      {/* Status Badge */}
                      <div className={`absolute top-2 right-2 flex items-center gap-1.5 px-2 py-1 rounded-full glass-strong text-xs ${statusConfig.color}`}>
                        {statusConfig.icon}
                        {statusConfig.label}
                      </div>

                      {/* Delete Button */}
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          handleDeleteRoom(room.id);
                        }}
                        disabled={deletingRoomId === room.id}
                        className="absolute top-2 left-2 p-2 rounded-lg glass-strong opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-red-400"
                      >
                        {deletingRoomId === room.id ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Trash2 className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    {/* Room Info */}
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-white">{room.name}</h3>
                        <p className="text-sm text-gray-400">
                          {ROOM_TYPE_LABELS[room.roomType]}
                          {room.sqft && ` • ${room.sqft} sq ft`}
                        </p>
                      </div>
                    </div>

                    {/* Room Stats */}
                    <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <Camera className="w-3 h-3" />
                        {photoCount} photos
                      </span>
                      {room.products.length > 0 && (
                        <span className="flex items-center gap-1">
                          <ShoppingCart className="w-3 h-3" />
                          {room.products.length} products
                        </span>
                      )}
                    </div>

                    {/* Action Button */}
                    <Link
                      href={`/design/${projectId}/room/${room.id}`}
                      className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-purple-500/20 text-gray-300 hover:text-purple-400 text-sm font-medium transition-colors"
                    >
                      {photoCount === 0 ? (
                        <>
                          <Camera className="w-4 h-4" />
                          Upload Photos
                        </>
                      ) : room.generationStatus === 'complete' ? (
                        <>
                          <Sparkles className="w-4 h-4" />
                          View Design
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4" />
                          Generate Design
                        </>
                      )}
                    </Link>
                  </div>
                );
              })}

              {/* Add Room Card */}
              <button
                onClick={() => setShowAddRoom(true)}
                className="glass-subtle rounded-2xl p-4 border-2 border-dashed border-white/10 hover:border-purple-500/30 flex flex-col items-center justify-center text-center min-h-[280px] transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mb-3 group-hover:bg-purple-500/20 transition-colors">
                  <Plus className="w-6 h-6 text-purple-400" />
                </div>
                <span className="text-gray-400 group-hover:text-white transition-colors">
                  Add Room
                </span>
              </button>
            </div>
          )}
        </div>

        {/* Error Toast */}
        {error && (
          <div className="fixed bottom-4 right-4 p-4 rounded-xl glass-strong border border-red-500/20 flex items-center gap-3 text-red-400 animate-fade-in-up">
            <AlertCircle className="w-5 h-5" />
            <span>{error}</span>
            <button
              onClick={() => setError(null)}
              className="ml-2 text-gray-400 hover:text-white"
            >
              ×
            </button>
          </div>
        )}
      </div>
    </HubLayout>
  );
}
