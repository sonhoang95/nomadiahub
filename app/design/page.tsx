'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Palette,
  Plus,
  Sparkles,
  ArrowRight,
  Clock,
  ChevronRight,
  Stethoscope,
  Laptop,
  Briefcase,
  Users,
  ShoppingCart,
  FileText,
} from 'lucide-react';
import { HubLayout } from '@/components/layout/HubLayout';
import { GlassCard, GlassCardHeader, GlassCardTitle } from '@/components/ui/GlassCard';
import { BentoGrid, BentoCard } from '@/components/ui/BentoGrid';

interface DesignProject {
  id: string;
  name: string;
  propertyAddress?: string;
  targetPersona: string;
  budget: string;
  status: string;
  createdAt: string;
  rooms: Array<{ id: string; roomType: string; name: string; generationStatus: string }>;
  _count: { rooms: number; cartItems: number };
}

const PERSONA_ICONS: Record<string, React.ReactNode> = {
  travel_nurse: <Stethoscope className="w-4 h-4" />,
  digital_nomad: <Laptop className="w-4 h-4" />,
  corporate_executive: <Briefcase className="w-4 h-4" />,
  traveling_family: <Users className="w-4 h-4" />,
};

const PERSONA_LABELS: Record<string, string> = {
  travel_nurse: 'Travel Nurse',
  digital_nomad: 'Digital Nomad',
  corporate_executive: 'Executive',
  traveling_family: 'Family',
};

const STATUS_COLORS: Record<string, string> = {
  draft: 'bg-gray-500/20 text-gray-400',
  capturing: 'bg-blue-500/20 text-blue-400',
  generating: 'bg-purple-500/20 text-purple-400',
  reviewing: 'bg-amber-500/20 text-amber-400',
  complete: 'bg-emerald-500/20 text-emerald-400',
};

export default function DesignStudioPage() {
  const [projects, setProjects] = useState<DesignProject[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProjects() {
      try {
        const res = await fetch('/api/design/projects');
        const data = await res.json();
        if (data.success) {
          setProjects(data.data.projects);
        } else {
          setError(data.error);
        }
      } catch {
        setError('Failed to load projects');
      } finally {
        setIsLoading(false);
      }
    }
    fetchProjects();
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <HubLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                <Palette className="w-5 h-5 text-purple-400" />
              </div>
              Design Studio
            </h1>
            <p className="text-gray-400">
              AI-powered interior design tailored to your target tenant
            </p>
          </div>
          <Link
            href="/design/new"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-purple-500 hover:bg-purple-600 text-white font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20"
          >
            <Plus className="w-5 h-5" />
            New Project
          </Link>
        </div>

        {/* Feature Overview for Empty State */}
        {!isLoading && projects.length === 0 && !error && (
          <div className="mb-12">
            <BentoGrid columns={3} gap="md">
              {/* Main Feature Card */}
              <BentoCard size="2x2" className="col-span-1 md:col-span-2">
                <div className="h-full flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-white">AI-Powered Design</h2>
                      <p className="text-sm text-gray-400">Tailored to your target tenant</p>
                    </div>
                  </div>
                  <p className="text-gray-300 mb-6 flex-1">
                    Upload photos of your property and let our AI create stunning, persona-driven
                    designs. From travel nurses who need blackout curtains to digital nomads who need
                    ergonomic workstations - we optimize every room for your ideal guest.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(PERSONA_LABELS).map(([key, label]) => (
                      <span
                        key={key}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-subtle text-sm text-gray-300"
                      >
                        {PERSONA_ICONS[key]}
                        {label}
                      </span>
                    ))}
                  </div>
                </div>
              </BentoCard>

              {/* Shopping Cart Feature */}
              <BentoCard className="col-span-1">
                <div className="flex flex-col h-full">
                  <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center mb-3">
                    <ShoppingCart className="w-5 h-5 text-amber-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">Instant Shopping</h3>
                  <p className="text-sm text-gray-400 flex-1">
                    Every item in your AI render is a real product you can buy. Get direct links to
                    Amazon, Wayfair, West Elm, and more.
                  </p>
                </div>
              </BentoCard>

              {/* Finish Schedule Feature */}
              <BentoCard className="col-span-1">
                <div className="flex flex-col h-full">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center mb-3">
                    <FileText className="w-5 h-5 text-emerald-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">Contractor Ready</h3>
                  <p className="text-sm text-gray-400 flex-1">
                    Export a professional finish schedule with paint codes, flooring specs, and
                    fixture SKUs. Hand it directly to your contractor.
                  </p>
                </div>
              </BentoCard>
            </BentoGrid>

            {/* Empty State CTA */}
            <div className="mt-8 text-center">
              <div className="glass-card p-8 max-w-lg mx-auto">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-purple-500/10 flex items-center justify-center">
                  <Palette className="w-8 h-8 text-purple-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Start Your First Design</h3>
                <p className="text-gray-400 mb-6">
                  Create a new project to begin transforming your property with AI-powered design.
                </p>
                <Link
                  href="/design/new"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-purple-500 hover:bg-purple-600 text-white font-semibold transition-all"
                >
                  <Plus className="w-5 h-5" />
                  Create Project
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="glass-card p-6 animate-pulse">
                <div className="h-4 bg-white/10 rounded w-3/4 mb-4" />
                <div className="h-3 bg-white/5 rounded w-1/2 mb-6" />
                <div className="flex gap-2">
                  <div className="h-6 bg-white/5 rounded-full w-20" />
                  <div className="h-6 bg-white/5 rounded-full w-16" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="glass-card p-8 text-center">
            <p className="text-red-400 mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Projects List */}
        {!isLoading && projects.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-white">Your Projects</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <Link
                  key={project.id}
                  href={`/design/${project.id}`}
                  className="glass-card p-6 group transition-all hover:border-purple-500/30"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white group-hover:text-purple-400 transition-colors">
                        {project.name}
                      </h3>
                      {project.propertyAddress && (
                        <p className="text-sm text-gray-500 truncate">{project.propertyAddress}</p>
                      )}
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-500 group-hover:text-purple-400 transition-colors" />
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {/* Persona Badge */}
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full glass-subtle text-xs text-gray-300">
                      {PERSONA_ICONS[project.targetPersona]}
                      {PERSONA_LABELS[project.targetPersona]}
                    </span>
                    {/* Status Badge */}
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs capitalize ${STATUS_COLORS[project.status]}`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center gap-3">
                      <span>{project._count.rooms} rooms</span>
                      {project._count.cartItems > 0 && (
                        <span className="flex items-center gap-1">
                          <ShoppingCart className="w-3 h-3" />
                          {project._count.cartItems}
                        </span>
                      )}
                    </div>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatDate(project.createdAt)}
                    </span>
                  </div>
                </Link>
              ))}

              {/* New Project Card */}
              <Link
                href="/design/new"
                className="glass-subtle rounded-2xl p-6 border-2 border-dashed border-white/10 hover:border-purple-500/30 flex flex-col items-center justify-center text-center min-h-[200px] transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mb-3 group-hover:bg-purple-500/20 transition-colors">
                  <Plus className="w-6 h-6 text-purple-400" />
                </div>
                <span className="text-gray-400 group-hover:text-white transition-colors">
                  New Project
                </span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </HubLayout>
  );
}
