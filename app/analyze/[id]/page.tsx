'use client';

import { useEffect, useState, useCallback, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  PropertyInfo,
  YieldCalculations,
  CalculatorInputs,
  RiskAssessment,
  RiskAssessmentWithMarket,
  VerdictType,
  MarketAnalysis,
  PersonaMatch,
} from '@/lib/types';
import { calculateYields, determineVerdict, formatCurrency } from '@/lib/yield-calculator';
import { HubLayout, PageContainer, PageHeader } from '@/components/layout/HubLayout';
import { VerdictBadge } from '@/components/VerdictBadge';
import { YieldBreakdown } from '@/components/YieldBreakdown';
import { RiskPanel } from '@/components/RiskPanel';
import { LogicStatement } from '@/components/LogicStatement';
import { Calculator } from '@/components/Calculator';
import { PropertyMap } from '@/components/PropertyMap';
import { Button } from '@/components/ui/Button';
import { GlassCard, GlassCardContent } from '@/components/ui/GlassCard';
import { InfoTooltip, TOOLTIPS } from '@/components/ui/InfoTooltip';
import { Logo } from '@/components/layout/Logo';
import {
  ArrowLeft,
  Share2,
  Home,
  Bed,
  Bath,
  Square,
  Calendar,
  Check,
  Copy,
  Users,
  TrendingUp,
  MapPin,
  Star,
  Lightbulb,
  Target,
  Building2,
} from 'lucide-react';

interface AnalyzePageProps {
  params: Promise<{ id: string }>;
}

export default function AnalyzePage({ params }: AnalyzePageProps) {
  const { id } = use(params);
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [propertyInfo, setPropertyInfo] = useState<PropertyInfo | null>(null);
  const [yields, setYields] = useState<YieldCalculations | null>(null);
  const [calculatorInputs, setCalculatorInputs] = useState<CalculatorInputs | null>(null);
  const [riskAssessment, setRiskAssessment] = useState<RiskAssessmentWithMarket | null>(null);
  const [verdict, setVerdict] = useState<{ verdict: VerdictType; reason: string } | null>(null);
  const [shareId, setShareId] = useState<string | null>(null);
  const [fromCache, setFromCache] = useState(false);
  const [copied, setCopied] = useState(false);

  // UI state
  const [selectedScenario, setSelectedScenario] = useState<'conservative' | 'realistic' | 'aggressive'>('realistic');

  useEffect(() => {
    async function analyze() {
      try {
        const input = decodeURIComponent(id);

        // Call the consolidated analyze API (checks cache first)
        const response = await fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ input }),
        });

        const result = await response.json();

        if (!result.success) {
          setError(result.error || 'Failed to analyze property');
          setIsLoading(false);
          return;
        }

        const data = result.data;
        setFromCache(result.fromCache || false);

        // Set all state from the API response
        setPropertyInfo(data.propertyData);
        setYields(data.yieldCalculations);
        setCalculatorInputs(data.calculatorInputs);
        setRiskAssessment(data.riskAssessment);
        setVerdict({ verdict: data.verdict, reason: data.verdictReason });
        setShareId(data.shareId);

        setIsLoading(false);
      } catch (err) {
        console.error('Analysis error:', err);
        setError('An error occurred during analysis');
        setIsLoading(false);
      }
    }

    analyze();
  }, [id]);

  const handleCalculatorUpdate = useCallback((newYields: YieldCalculations, newInputs: CalculatorInputs) => {
    setYields(newYields);
    setCalculatorInputs(newInputs);

    // Recalculate verdict
    if (riskAssessment) {
      const newVerdict = determineVerdict(
        newYields,
        riskAssessment.spacing.passed,
        riskAssessment.hoa.riskLevel
      );
      setVerdict(newVerdict);
    }
  }, [riskAssessment]);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textArea = document.createElement('textarea');
      textArea.value = window.location.href;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen gradient-mesh flex flex-col items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <Logo size="lg" showText={false} href={undefined} />
          <div className="mt-8">
            <div className="w-20 h-20 mx-auto mb-8 rounded-full border-4 border-emerald-500/30 border-t-emerald-500 animate-spin" />
            <p className="text-xl text-white mb-2">Analyzing property...</p>
            <p className="text-sm text-gray-500">This usually takes less than a minute</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen gradient-mesh flex flex-col items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <Logo size="lg" showText={false} href={undefined} />
          <div className="mt-8 glass-strong rounded-2xl p-6 mb-6 border border-red-500/20">
            <p className="text-red-400 text-lg">{error}</p>
          </div>
          <Button onClick={() => router.push('/')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Try Another Property
          </Button>
        </div>
      </div>
    );
  }

  if (!propertyInfo || !yields || !calculatorInputs || !riskAssessment || !verdict) {
    return null;
  }

  return (
    <HubLayout>
      <div className="min-h-screen">
        {/* Sticky Header */}
        <header className="sticky top-0 z-40 glass-strong border-b border-white/5">
          <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" className="text-gray-400 hover:text-white transition-colors p-2 -ml-2 rounded-lg hover:bg-white/5">
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <div className="hidden sm:block">
                <h1 className="text-lg font-semibold text-white truncate max-w-md">
                  {propertyInfo.address}
                </h1>
              </div>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={handleShare}
              className="glass"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 mr-2 text-emerald-400" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 mr-2" />
                  Share
                </>
              )}
            </Button>
          </div>
        </header>

        <PageContainer maxWidth="2xl">
          {/* Property Summary Card */}
          <GlassCard className="mb-8 animate-fade-in-up" glow>
            <GlassCardContent className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-3">{propertyInfo.address}</h2>
                  <div className="flex flex-wrap gap-4 text-gray-400 text-sm">
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5">
                      <Bed className="w-4 h-4 text-emerald-400" />
                      <span>{propertyInfo.bedrooms} beds</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5">
                      <Bath className="w-4 h-4 text-emerald-400" />
                      <span>{propertyInfo.bathrooms} baths</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5">
                      <Square className="w-4 h-4 text-emerald-400" />
                      <span>{propertyInfo.squareFootage.toLocaleString()} sqft</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5">
                      <Calendar className="w-4 h-4 text-emerald-400" />
                      <span>Built {propertyInfo.yearBuilt}</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5">
                      <Home className="w-4 h-4 text-emerald-400" />
                      <span>{propertyInfo.propertyType}</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-start lg:items-end gap-1">
                  <div className="text-sm text-gray-500">Estimated Value</div>
                  <div className="text-3xl font-bold text-white">
                    {formatCurrency(propertyInfo.estimatedValue)}
                  </div>
                  <div className="text-sm text-gray-500">
                    Est. Rent: <span className="text-emerald-400">{formatCurrency(propertyInfo.rentalEstimates.rentEstimate)}/mo</span>
                  </div>
                </div>
              </div>
            </GlassCardContent>
          </GlassCard>

          {/* Verdict Badge */}
          <div className="mb-8 animate-fade-in-up stagger-1">
            <VerdictBadge verdict={verdict.verdict} reason={verdict.reason} />
          </div>

          {/* Logic Statement */}
          <div className="mb-10 animate-fade-in-up stagger-2">
            <LogicStatement nearestHospitals={riskAssessment.nearestHospitals} address={propertyInfo.address} />
          </div>

          {/* Market Analysis - Tenant Personas */}
          {riskAssessment.marketAnalysis && riskAssessment.marketAnalysis.topPersonas.length > 0 && (
            <div className="mb-10 animate-fade-in-up stagger-2">
              <MarketAnalysisSection marketAnalysis={riskAssessment.marketAnalysis} />
            </div>
          )}

          {/* Key Metrics - Quick Glance */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10 animate-fade-in-up stagger-3">
            <MetricCard
              label="Monthly Cash Flow"
              value={formatCurrency(yields.realistic.monthlyCashFlow)}
              subtext="Realistic scenario"
              isPositive={yields.realistic.monthlyCashFlow >= 0}
              tooltip={TOOLTIPS.cashFlow}
            />
            <MetricCard
              label="Cash-on-Cash Return"
              value={`${yields.realistic.cashOnCashReturn.toFixed(1)}%`}
              subtext="Annual return on cash"
              isPositive={yields.realistic.cashOnCashReturn >= 8}
              tooltip={TOOLTIPS.cashOnCash}
            />
            <MetricCard
              label="Monthly Rate (MTR)"
              value={formatCurrency(yields.realistic.monthlyRate)}
              subtext="Gross before occupancy"
              isPositive={true}
            />
            <MetricCard
              label="Monthly Expenses"
              value={formatCurrency(yields.realistic.monthlyExpenses)}
              subtext="All-in costs"
              isPositive={false}
              isExpense={true}
            />
          </div>

          {/* Scenario Comparison Table */}
          <GlassCard className="mb-10">
            <GlassCardContent className="p-6">
              <h3 className="text-lg font-semibold text-white mb-6">Scenario Comparison</h3>
              <div className="overflow-x-auto -mx-6 px-6">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left py-3 px-4 text-gray-400 font-medium">Metric</th>
                      <th className="text-right py-3 px-4 text-gray-400 font-medium">Conservative</th>
                      <th className="text-right py-3 px-4 text-emerald-400 font-medium bg-emerald-500/5 rounded-t-lg">Realistic</th>
                      <th className="text-right py-3 px-4 text-gray-400 font-medium">Aggressive</th>
                    </tr>
                  </thead>
                  <tbody>
                    <ComparisonRow label="Occupancy" values={['70%', '85%', '95%']} />
                    <ComparisonRow label="Monthly Rate" values={[
                      formatCurrency(yields.conservative.monthlyRate),
                      formatCurrency(yields.realistic.monthlyRate),
                      formatCurrency(yields.aggressive.monthlyRate),
                    ]} />
                    <ComparisonRow label="Effective Revenue" values={[
                      formatCurrency(yields.conservative.monthlyRevenue),
                      formatCurrency(yields.realistic.monthlyRevenue),
                      formatCurrency(yields.aggressive.monthlyRevenue),
                    ]} isRevenue />
                    <ComparisonRow label="Monthly Expenses" values={[
                      formatCurrency(yields.conservative.monthlyExpenses),
                      formatCurrency(yields.realistic.monthlyExpenses),
                      formatCurrency(yields.aggressive.monthlyExpenses),
                    ]} isExpense />
                    <ComparisonRow label="Monthly Cash Flow" values={[
                      formatCurrency(yields.conservative.monthlyCashFlow),
                      formatCurrency(yields.realistic.monthlyCashFlow),
                      formatCurrency(yields.aggressive.monthlyCashFlow),
                    ]} isCashFlow cashFlowValues={[
                      yields.conservative.monthlyCashFlow,
                      yields.realistic.monthlyCashFlow,
                      yields.aggressive.monthlyCashFlow,
                    ]} />
                    <ComparisonRow label="Annual Cash Flow" values={[
                      formatCurrency(yields.conservative.annualCashFlow),
                      formatCurrency(yields.realistic.annualCashFlow),
                      formatCurrency(yields.aggressive.annualCashFlow),
                    ]} isCashFlow cashFlowValues={[
                      yields.conservative.annualCashFlow,
                      yields.realistic.annualCashFlow,
                      yields.aggressive.annualCashFlow,
                    ]} />
                    <ComparisonRow label="Cash-on-Cash Return" values={[
                      `${yields.conservative.cashOnCashReturn.toFixed(1)}%`,
                      `${yields.realistic.cashOnCashReturn.toFixed(1)}%`,
                      `${yields.aggressive.cashOnCashReturn.toFixed(1)}%`,
                    ]} isReturn returnValues={[
                      yields.conservative.cashOnCashReturn,
                      yields.realistic.cashOnCashReturn,
                      yields.aggressive.cashOnCashReturn,
                    ]} />
                    <ComparisonRow label="Cap Rate" values={[
                      `${yields.conservative.capRate.toFixed(1)}%`,
                      `${yields.realistic.capRate.toFixed(1)}%`,
                      `${yields.aggressive.capRate.toFixed(1)}%`,
                    ]} isLast />
                  </tbody>
                </table>
              </div>
            </GlassCardContent>
          </GlassCard>

          {/* Detailed Breakdown */}
          <div className="mb-10">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
              <h3 className="text-lg font-semibold text-white">Detailed Breakdown</h3>
              <div className="flex glass rounded-xl p-1">
                {(['conservative', 'realistic', 'aggressive'] as const).map((scenario) => (
                  <button
                    key={scenario}
                    onClick={() => setSelectedScenario(scenario)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      selectedScenario === scenario
                        ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {scenario === 'conservative' && 'Conservative'}
                    {scenario === 'realistic' && 'Realistic'}
                    {scenario === 'aggressive' && 'Aggressive'}
                  </button>
                ))}
              </div>
            </div>
            <YieldBreakdown
              scenario={yields[selectedScenario]}
              propertyInfo={propertyInfo}
              inputs={calculatorInputs}
              isHighlighted={selectedScenario === 'realistic'}
            />
          </div>

          {/* Calculator */}
          <div className="mb-10">
            <Calculator
              propertyInfo={propertyInfo}
              initialInputs={calculatorInputs}
              onUpdate={handleCalculatorUpdate}
            />
          </div>

          {/* Risk & Location */}
          <div className="grid lg:grid-cols-2 gap-8 pb-8">
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Risk Assessment</h3>
              <RiskPanel spacing={riskAssessment.spacing} hoa={riskAssessment.hoa} hospitals={riskAssessment.nearestHospitals} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Location Analysis</h3>
              <PropertyMap
                latitude={propertyInfo.latitude}
                longitude={propertyInfo.longitude}
                hospitals={riskAssessment.nearestHospitals}
                address={propertyInfo.address}
              />
            </div>
          </div>
        </PageContainer>
      </div>
    </HubLayout>
  );
}

// Helper Components
function MetricCard({
  label,
  value,
  subtext,
  isPositive,
  isExpense,
  tooltip,
}: {
  label: string;
  value: string;
  subtext: string;
  isPositive: boolean;
  isExpense?: boolean;
  tooltip?: { term: string; content: string };
}) {
  return (
    <GlassCard hover={false}>
      <GlassCardContent className="p-5">
        <div className="flex items-center gap-1.5 text-sm text-gray-400 mb-2">
          {label}
          {tooltip && (
            <InfoTooltip term={tooltip.term}>
              {tooltip.content}
            </InfoTooltip>
          )}
        </div>
        <p className={`text-2xl font-bold ${
          isExpense ? 'text-gray-300' :
          isPositive ? 'text-emerald-400' : 'text-red-400'
        }`}>
          {isExpense && '-'}{value}
        </p>
        <p className="text-xs text-gray-500 mt-1">{subtext}</p>
      </GlassCardContent>
    </GlassCard>
  );
}

function ComparisonRow({
  label,
  values,
  isRevenue,
  isExpense,
  isCashFlow,
  cashFlowValues,
  isReturn,
  returnValues,
  isLast,
}: {
  label: string;
  values: string[];
  isRevenue?: boolean;
  isExpense?: boolean;
  isCashFlow?: boolean;
  cashFlowValues?: number[];
  isReturn?: boolean;
  returnValues?: number[];
  isLast?: boolean;
}) {
  return (
    <tr className={isLast ? '' : 'border-b border-white/5'}>
      <td className="py-3 px-4 text-gray-300">{label}</td>
      {values.map((value, i) => {
        let colorClass = 'text-gray-300';
        if (isRevenue) colorClass = 'text-emerald-400';
        if (isExpense) colorClass = 'text-red-400';
        if (isCashFlow && cashFlowValues) {
          colorClass = cashFlowValues[i] >= 0 ? 'text-emerald-400' : 'text-red-400';
        }
        if (isReturn && returnValues) {
          colorClass = returnValues[i] >= 8 ? 'text-emerald-400' :
            returnValues[i] >= 5 ? 'text-yellow-400' :
            returnValues[i] >= 0 ? 'text-gray-400' : 'text-red-400';
        }

        return (
          <td
            key={i}
            className={`py-3 px-4 text-right font-medium ${colorClass} ${i === 1 ? 'bg-emerald-500/5' : ''} ${i === 1 && isLast ? 'rounded-b-lg' : ''}`}
          >
            {value}
          </td>
        );
      })}
    </tr>
  );
}

// Market Analysis Section - Shows tenant persona matches
function MarketAnalysisSection({ marketAnalysis }: { marketAnalysis: MarketAnalysis }) {
  const [expandedPersona, setExpandedPersona] = useState<string | null>(null);

  const getDemandBadge = (level: 'high' | 'medium' | 'low') => {
    const styles = {
      high: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
      medium: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
      low: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
    };
    return (
      <span className={`px-2 py-0.5 text-xs font-medium rounded-full border ${styles[level]}`}>
        {level.charAt(0).toUpperCase() + level.slice(1)} Demand
      </span>
    );
  };

  const getScoreColor = (score: number) => {
    if (score >= 70) return 'text-emerald-400';
    if (score >= 50) return 'text-amber-400';
    return 'text-gray-400';
  };

  return (
    <GlassCard glow>
      <GlassCardContent className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
              <Users className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Who Will Rent Here?</h3>
              <p className="text-sm text-gray-400">Austin Mid-Term Rental Tenant Analysis</p>
            </div>
          </div>
          {getDemandBadge(marketAnalysis.overallDemand)}
        </div>

        {/* Top Personas Grid */}
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          {marketAnalysis.topPersonas.map((persona, index) => (
            <div
              key={persona.persona}
              className={`relative rounded-xl border transition-all duration-200 cursor-pointer ${
                expandedPersona === persona.persona
                  ? 'bg-white/10 border-purple-500/50'
                  : 'bg-white/5 border-white/10 hover:border-white/20'
              }`}
              onClick={() => setExpandedPersona(expandedPersona === persona.persona ? null : persona.persona)}
            >
              <div className="p-4">
                {/* Persona Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{persona.icon}</span>
                    <div>
                      <h4 className="font-semibold text-white">{persona.label}</h4>
                      <p className="text-xs text-gray-500">{persona.avgStayLength} stays</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${getScoreColor(persona.score)}`}>
                      {persona.score}
                    </div>
                    <div className="text-xs text-gray-500">match</div>
                  </div>
                </div>

                {/* Score Bar */}
                <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-3">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      persona.score >= 70 ? 'bg-emerald-500' :
                      persona.score >= 50 ? 'bg-amber-500' : 'bg-gray-500'
                    }`}
                    style={{ width: `${persona.score}%` }}
                  />
                </div>

                {/* Quick Info */}
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">{persona.priceRange}</span>
                  {getDemandBadge(persona.demandLevel)}
                </div>

                {/* Nearby POIs Preview */}
                {persona.nearbyPOIs.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-white/10">
                    <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
                      <MapPin className="w-3 h-3" />
                      Nearby:
                    </div>
                    <div className="text-sm text-gray-300">
                      {persona.nearbyPOIs[0].name}
                      <span className="text-gray-500 ml-1">
                        ({persona.nearbyPOIs[0].distance} mi)
                      </span>
                    </div>
                  </div>
                )}

                {/* Expanded Details */}
                {expandedPersona === persona.persona && (
                  <div className="mt-4 pt-4 border-t border-white/10 space-y-4 animate-fade-in">
                    {/* Description */}
                    <p className="text-sm text-gray-400">{persona.description}</p>

                    {/* All Nearby POIs */}
                    {persona.nearbyPOIs.length > 1 && (
                      <div>
                        <div className="text-xs text-gray-500 mb-2 flex items-center gap-1">
                          <Building2 className="w-3 h-3" />
                          All Nearby Locations
                        </div>
                        <div className="space-y-1">
                          {persona.nearbyPOIs.map((poi, i) => (
                            <div key={i} className="flex items-center justify-between text-sm">
                              <span className="text-gray-300">{poi.name}</span>
                              <span className="text-gray-500">{poi.distance} mi</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Key Features */}
                    <div>
                      <div className="text-xs text-gray-500 mb-2 flex items-center gap-1">
                        <Star className="w-3 h-3" />
                        What They Want
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {persona.keyFeatures.slice(0, 4).map((feature, i) => (
                          <span
                            key={i}
                            className="px-2 py-1 text-xs bg-white/10 text-gray-300 rounded-lg"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Expand Indicator */}
                <div className="absolute bottom-2 right-2 text-gray-500 text-xs">
                  {expandedPersona === persona.persona ? 'Click to collapse' : 'Click for details'}
                </div>
              </div>

              {/* Rank Badge */}
              {index === 0 && (
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center text-xs font-bold text-black">
                  1
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Market Insights */}
        {marketAnalysis.marketInsights.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-4 h-4 text-blue-400" />
              <h4 className="text-sm font-medium text-white">Market Insights</h4>
            </div>
            <div className="space-y-2">
              {marketAnalysis.marketInsights.map((insight, i) => (
                <div key={i} className="flex items-start gap-2 text-sm">
                  <span className="text-blue-400 mt-1">•</span>
                  <span className="text-gray-300">{insight}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recommendations */}
        {marketAnalysis.recommendations.length > 0 && (
          <div className="p-4 rounded-xl bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20">
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb className="w-4 h-4 text-amber-400" />
              <h4 className="text-sm font-medium text-white">Recommendations</h4>
            </div>
            <div className="space-y-2">
              {marketAnalysis.recommendations.map((rec, i) => (
                <div key={i} className="flex items-start gap-2 text-sm">
                  <Target className="w-3 h-3 text-purple-400 mt-1 flex-shrink-0" />
                  <span className="text-gray-300">{rec}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Competitive Advantages */}
        {marketAnalysis.competitiveAdvantages.length > 0 && (
          <div className="mt-4 pt-4 border-t border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <Star className="w-4 h-4 text-emerald-400" />
              <h4 className="text-sm font-medium text-white">Competitive Advantages</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {marketAnalysis.competitiveAdvantages.map((adv, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 text-sm bg-emerald-500/10 text-emerald-400 rounded-lg border border-emerald-500/20"
                >
                  {adv}
                </span>
              ))}
            </div>
          </div>
        )}
      </GlassCardContent>
    </GlassCard>
  );
}
