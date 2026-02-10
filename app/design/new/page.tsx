'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Stethoscope,
  Laptop,
  Briefcase,
  Users,
  Check,
  DollarSign,
  Sparkles,
  AlertCircle,
} from 'lucide-react';
import { HubLayout } from '@/components/layout/HubLayout';
import { GlassCard } from '@/components/ui/GlassCard';
import type { DesignPersona, BudgetTier, MetalFinish } from '@/lib/design-types';
import { METAL_FINISH_LABELS } from '@/lib/design-types';

type WizardStep = 'persona' | 'budget' | 'details' | 'review';

interface PersonaOption {
  id: DesignPersona;
  name: string;
  tagline: string;
  description: string;
  icon: React.ReactNode;
  priorities: string[];
}

interface BudgetOption {
  id: BudgetTier;
  name: string;
  description: string;
  priceRange: string;
}

const PERSONAS: PersonaOption[] = [
  {
    id: 'travel_nurse',
    name: 'Travel Nurse',
    tagline: 'Rest & Recover Ready',
    description: 'Healthcare professionals on 13-week contracts who work irregular hours',
    icon: <Stethoscope className="w-6 h-6" />,
    priorities: ['Blackout curtains', 'Quality sleep setup', 'Easy meal prep', 'Quiet spaces'],
  },
  {
    id: 'digital_nomad',
    name: 'Digital Nomad',
    tagline: 'Work From Anywhere',
    description: 'Remote workers and entrepreneurs who need productive workspaces',
    icon: <Laptop className="w-6 h-6" />,
    priorities: ['Ergonomic workstation', 'Fast WiFi', 'Video call backdrop', 'Natural lighting'],
  },
  {
    id: 'corporate_executive',
    name: 'Corporate Executive',
    tagline: 'Executive Comfort',
    description: 'Business travelers who expect premium amenities and sophisticated spaces',
    icon: <Briefcase className="w-6 h-6" />,
    priorities: ['Premium finishes', 'Home office', 'Luxury bathroom', 'Smart home'],
  },
  {
    id: 'traveling_family',
    name: 'Traveling Family',
    tagline: 'Family-Friendly Haven',
    description: 'Families with children who need safe, practical spaces',
    icon: <Users className="w-6 h-6" />,
    priorities: ['Child-safe', 'Full kitchen', 'Entertainment', 'Easy to clean'],
  },
];

const BUDGETS: BudgetOption[] = [
  {
    id: 'budget',
    name: 'Budget-Friendly',
    description: 'Smart, affordable choices that maximize value without sacrificing style',
    priceRange: '$5K - $10K',
  },
  {
    id: 'mid',
    name: 'Quality Balance',
    description: 'Quality furniture with thoughtful design investments where it matters',
    priceRange: '$10K - $25K',
  },
  {
    id: 'luxury',
    name: 'Premium Design',
    description: 'High-end materials and designer pieces throughout the property',
    priceRange: '$25K+',
  },
];

const METAL_FINISHES: { id: MetalFinish; name: string; color: string }[] = [
  { id: 'brushed_nickel', name: 'Brushed Nickel', color: 'bg-gray-300' },
  { id: 'chrome', name: 'Chrome', color: 'bg-gray-200' },
  { id: 'matte_black', name: 'Matte Black', color: 'bg-gray-900' },
  { id: 'brushed_gold', name: 'Brushed Gold', color: 'bg-amber-400' },
  { id: 'oil_rubbed_bronze', name: 'Oil Rubbed Bronze', color: 'bg-amber-900' },
];

export default function NewProjectPage() {
  const router = useRouter();
  const [step, setStep] = useState<WizardStep>('persona');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form state
  const [selectedPersona, setSelectedPersona] = useState<DesignPersona | null>(null);
  const [selectedBudget, setSelectedBudget] = useState<BudgetTier | null>(null);
  const [projectName, setProjectName] = useState('');
  const [propertyAddress, setPropertyAddress] = useState('');
  const [metalFinish, setMetalFinish] = useState<MetalFinish>('brushed_nickel');

  const steps: WizardStep[] = ['persona', 'budget', 'details', 'review'];
  const currentStepIndex = steps.indexOf(step);

  const canProceed = () => {
    switch (step) {
      case 'persona':
        return selectedPersona !== null;
      case 'budget':
        return selectedBudget !== null;
      case 'details':
        return projectName.trim().length > 0;
      case 'review':
        return true;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (!canProceed()) return;
    const nextIndex = currentStepIndex + 1;
    if (nextIndex < steps.length) {
      setStep(steps[nextIndex]);
    }
  };

  const handleBack = () => {
    const prevIndex = currentStepIndex - 1;
    if (prevIndex >= 0) {
      setStep(steps[prevIndex]);
    }
  };

  const handleSubmit = async () => {
    if (!selectedPersona || !selectedBudget || !projectName.trim()) return;

    setIsSubmitting(true);
    setError(null);

    try {
      const res = await fetch('/api/design/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: projectName.trim(),
          propertyAddress: propertyAddress.trim() || undefined,
          targetPersona: selectedPersona,
          budget: selectedBudget,
          metalFinish,
        }),
      });

      const data = await res.json();

      if (data.success) {
        router.push(`/design/${data.data.id}`);
      } else {
        setError(data.error || 'Failed to create project');
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <HubLayout>
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/design"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Design Studio
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2">New Design Project</h1>
          <p className="text-gray-400">
            Tell us about your property and target tenant to get started.
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between relative">
            {/* Progress line */}
            <div className="absolute top-5 left-0 right-0 h-0.5 bg-white/10" />
            <div
              className="absolute top-5 left-0 h-0.5 bg-purple-500 transition-all duration-300"
              style={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
            />

            {steps.map((s, i) => {
              const isActive = i === currentStepIndex;
              const isComplete = i < currentStepIndex;
              return (
                <div key={s} className="relative flex flex-col items-center">
                  <div
                    className={`
                      w-10 h-10 rounded-full flex items-center justify-center
                      transition-all duration-300 z-10
                      ${isComplete ? 'bg-purple-500 text-white' : ''}
                      ${isActive ? 'bg-purple-500 text-white ring-4 ring-purple-500/20' : ''}
                      ${!isActive && !isComplete ? 'bg-white/10 text-gray-500' : ''}
                    `}
                  >
                    {isComplete ? <Check className="w-5 h-5" /> : i + 1}
                  </div>
                  <span
                    className={`mt-2 text-xs capitalize ${
                      isActive ? 'text-purple-400' : 'text-gray-500'
                    }`}
                  >
                    {s}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step Content */}
        <GlassCard variant="strong" hover={false} className="mb-6">
          {/* Step 1: Persona */}
          {step === 'persona' && (
            <div>
              <h2 className="text-xl font-semibold text-white mb-2">Who is your target tenant?</h2>
              <p className="text-gray-400 mb-6">
                We'll optimize the design for their specific needs and preferences.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {PERSONAS.map((persona) => (
                  <button
                    key={persona.id}
                    onClick={() => setSelectedPersona(persona.id)}
                    className={`
                      p-4 rounded-xl text-left transition-all duration-200
                      ${
                        selectedPersona === persona.id
                          ? 'bg-purple-500/20 border-2 border-purple-500'
                          : 'bg-white/5 border-2 border-transparent hover:bg-white/10'
                      }
                    `}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          selectedPersona === persona.id
                            ? 'bg-purple-500/30 text-purple-400'
                            : 'bg-white/10 text-gray-400'
                        }`}
                      >
                        {persona.icon}
                      </div>
                      <div>
                        <div className="font-semibold text-white">{persona.name}</div>
                        <div className="text-xs text-purple-400">{persona.tagline}</div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-400 mb-3">{persona.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {persona.priorities.map((priority) => (
                        <span
                          key={priority}
                          className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-gray-500"
                        >
                          {priority}
                        </span>
                      ))}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Budget */}
          {step === 'budget' && (
            <div>
              <h2 className="text-xl font-semibold text-white mb-2">What's your budget tier?</h2>
              <p className="text-gray-400 mb-6">
                This helps us recommend appropriate products and materials.
              </p>
              <div className="space-y-4">
                {BUDGETS.map((budget) => (
                  <button
                    key={budget.id}
                    onClick={() => setSelectedBudget(budget.id)}
                    className={`
                      w-full p-4 rounded-xl text-left transition-all duration-200 flex items-center gap-4
                      ${
                        selectedBudget === budget.id
                          ? 'bg-purple-500/20 border-2 border-purple-500'
                          : 'bg-white/5 border-2 border-transparent hover:bg-white/10'
                      }
                    `}
                  >
                    <div
                      className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        selectedBudget === budget.id
                          ? 'bg-purple-500/30 text-purple-400'
                          : 'bg-white/10 text-gray-400'
                      }`}
                    >
                      <DollarSign className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-white">{budget.name}</span>
                        <span className="text-sm text-purple-400">{budget.priceRange}</span>
                      </div>
                      <p className="text-sm text-gray-400">{budget.description}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Details */}
          {step === 'details' && (
            <div>
              <h2 className="text-xl font-semibold text-white mb-2">Project Details</h2>
              <p className="text-gray-400 mb-6">
                Give your project a name and optionally add the property address.
              </p>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Project Name *
                  </label>
                  <input
                    type="text"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    placeholder="e.g., Downtown Austin 2BR"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Property Address (optional)
                  </label>
                  <input
                    type="text"
                    value={propertyAddress}
                    onChange={(e) => setPropertyAddress(e.target.value)}
                    placeholder="e.g., 123 Main St, Austin, TX 78701"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Metal Finish (fixtures throughout)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {METAL_FINISHES.map((finish) => (
                      <button
                        key={finish.id}
                        onClick={() => setMetalFinish(finish.id)}
                        className={`
                          flex items-center gap-2 px-3 py-2 rounded-lg transition-all
                          ${
                            metalFinish === finish.id
                              ? 'bg-purple-500/20 border border-purple-500'
                              : 'bg-white/5 border border-transparent hover:bg-white/10'
                          }
                        `}
                      >
                        <span className={`w-4 h-4 rounded-full ${finish.color}`} />
                        <span className="text-sm text-white">{finish.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Review */}
          {step === 'review' && (
            <div>
              <h2 className="text-xl font-semibold text-white mb-2">Review Your Project</h2>
              <p className="text-gray-400 mb-6">
                Make sure everything looks good before creating your project.
              </p>
              <div className="space-y-4">
                <div className="glass-subtle rounded-xl p-4">
                  <div className="text-sm text-gray-500 mb-1">Project Name</div>
                  <div className="text-white font-medium">{projectName}</div>
                </div>
                {propertyAddress && (
                  <div className="glass-subtle rounded-xl p-4">
                    <div className="text-sm text-gray-500 mb-1">Property Address</div>
                    <div className="text-white font-medium">{propertyAddress}</div>
                  </div>
                )}
                <div className="glass-subtle rounded-xl p-4">
                  <div className="text-sm text-gray-500 mb-1">Target Tenant</div>
                  <div className="flex items-center gap-2">
                    <span className="text-white font-medium">
                      {PERSONAS.find((p) => p.id === selectedPersona)?.name}
                    </span>
                    <span className="text-xs text-purple-400">
                      {PERSONAS.find((p) => p.id === selectedPersona)?.tagline}
                    </span>
                  </div>
                </div>
                <div className="glass-subtle rounded-xl p-4">
                  <div className="text-sm text-gray-500 mb-1">Budget Tier</div>
                  <div className="flex items-center gap-2">
                    <span className="text-white font-medium">
                      {BUDGETS.find((b) => b.id === selectedBudget)?.name}
                    </span>
                    <span className="text-xs text-purple-400">
                      {BUDGETS.find((b) => b.id === selectedBudget)?.priceRange}
                    </span>
                  </div>
                </div>
                <div className="glass-subtle rounded-xl p-4">
                  <div className="text-sm text-gray-500 mb-1">Metal Finish</div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-4 h-4 rounded-full ${
                        METAL_FINISHES.find((f) => f.id === metalFinish)?.color
                      }`}
                    />
                    <span className="text-white font-medium">
                      {METAL_FINISH_LABELS[metalFinish]}
                    </span>
                  </div>
                </div>
              </div>

              {error && (
                <div className="mt-4 p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-red-400">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}
            </div>
          )}
        </GlassCard>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between">
          <button
            onClick={handleBack}
            disabled={currentStepIndex === 0}
            className={`
              flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all
              ${
                currentStepIndex === 0
                  ? 'opacity-50 cursor-not-allowed text-gray-500'
                  : 'text-gray-300 hover:text-white hover:bg-white/5'
              }
            `}
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>

          {step === 'review' ? (
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className={`
                flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all
                ${
                  isSubmitting
                    ? 'bg-purple-500/50 cursor-not-allowed'
                    : 'bg-purple-500 hover:bg-purple-600 hover:shadow-lg hover:shadow-purple-500/20'
                }
                text-white
              `}
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Create Project
                </>
              )}
            </button>
          ) : (
            <button
              onClick={handleNext}
              disabled={!canProceed()}
              className={`
                flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all
                ${
                  canProceed()
                    ? 'bg-purple-500 hover:bg-purple-600 text-white'
                    : 'bg-white/10 text-gray-500 cursor-not-allowed'
                }
              `}
            >
              Next
              <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </HubLayout>
  );
}
