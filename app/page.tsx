'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import {
  BarChart3,
  Palette,
  Shield,
  Search,
  Link,
  MapPin,
  Zap,
  TrendingUp,
  Calculator,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { Logo } from '@/components/layout/Logo';
import { BentoGrid, BentoCard } from '@/components/ui/BentoGrid';
import { FeatureCard } from '@/components/ui/FeatureCard';

export default function Home() {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!input.trim()) {
      setError('Please enter a property address or listing URL');
      return;
    }

    setIsLoading(true);

    try {
      const encodedInput = encodeURIComponent(input.trim());
      router.push(`/analyze/${encodedInput}`);
    } catch {
      setError('Something went wrong. Please try again.');
      setIsLoading(false);
    }
  };

  const isUrl = input.includes('zillow.com') || input.includes('redfin.com');

  return (
    <div className="min-h-screen gradient-mesh noise-overlay">
      <div className="relative z-10">
        {/* Header */}
        <header className="px-6 py-6">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <Logo size="md" />
            <a
              href="#features"
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              Features
            </a>
          </div>
        </header>

        {/* Hero Section */}
        <section className="px-6 pt-12 pb-20 md:pt-20 md:pb-32">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-fade-in-down">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-sm text-gray-300">Your MTR Investment Hub</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 animate-fade-in-up text-balance">
              <span className="text-white">The Smart Way to </span>
              <span className="gradient-text-animated">Invest in MTRs</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 animate-fade-in-up stagger-2">
              Analyze properties, design interiors, and protect your investment.
              Everything you need to succeed with mid-term rentals in one place.
            </p>

            {/* Search Input */}
            <form onSubmit={handleSubmit} className="max-w-2xl mx-auto animate-fade-in-up stagger-3">
              <div className="relative group">
                {/* Glow effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500/20 to-emerald-600/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Input container */}
                <div className="relative glass-strong rounded-2xl p-2">
                  <div className="flex items-center gap-2">
                    <div className="flex-shrink-0 pl-4 text-gray-500">
                      {isUrl ? <Link className="w-5 h-5" /> : <MapPin className="w-5 h-5" />}
                    </div>
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => {
                        setInput(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Paste a Zillow/Redfin URL or enter an address..."
                      className="flex-1 bg-transparent border-none text-white text-lg placeholder-gray-500 focus:outline-none py-4"
                      disabled={isLoading}
                    />
                    <button
                      type="submit"
                      disabled={isLoading}
                      className={`
                        flex-shrink-0 flex items-center gap-2
                        px-6 py-4 rounded-xl font-semibold
                        transition-all duration-300
                        ${isLoading
                          ? 'bg-emerald-500/50 cursor-not-allowed'
                          : 'bg-emerald-500 hover:bg-emerald-600 hover:shadow-lg hover:shadow-emerald-500/20'
                        }
                        text-white
                      `}
                    >
                      {isLoading ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <Search className="w-5 h-5" />
                      )}
                      <span className="hidden sm:inline">Get Verdict</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Error message */}
              {error && (
                <p className="mt-3 text-sm text-red-400 text-center">{error}</p>
              )}

              {/* Input hints */}
              <div className="mt-4 flex items-center justify-center gap-6 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <Link className="w-4 h-4" />
                  <span>Zillow / Redfin URL</span>
                </div>
                <span className="text-gray-700">or</span>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>Property Address</span>
                </div>
              </div>
            </form>
          </div>
        </section>

        {/* Features Bento Grid */}
        <section id="features" className="px-6 pb-20 md:pb-32">
          <div className="max-w-6xl mx-auto">
            {/* Section header */}
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Your Complete MTR Toolkit
              </h2>
              <p className="text-gray-400 max-w-xl mx-auto">
                Everything you need to analyze, design, and protect your mid-term rental investments.
              </p>
            </div>

            {/* Bento Grid */}
            <BentoGrid columns={3} gap="md">
              {/* Analyze Feature - Main/Large */}
              <FeatureCard
                size="large"
                title="Property Analyzer"
                description="Get instant verdicts on any property's MTR viability. Our AI analyzes cash flow, risk factors, and provides three investment scenarios - from conservative to aggressive."
                icon={<BarChart3 size={28} />}
                status="active"
                href="/analyze"
                accentColor="emerald"
                className="col-span-1 md:col-span-2 row-span-2"
              />

              {/* Design Studio - Coming Soon */}
              <FeatureCard
                title="Design Studio"
                description="AI-powered interior design to maximize your rental appeal and revenue."
                icon={<Palette size={24} />}
                status="coming-soon"
                accentColor="purple"
                className="col-span-1"
              />

              {/* Contractor Shield - Coming Soon */}
              <FeatureCard
                title="Contractor Shield"
                description="Protect your investment with verified contractors and milestone tracking."
                icon={<Shield size={24} />}
                status="coming-soon"
                accentColor="amber"
                className="col-span-1"
              />

              {/* Stats Card */}
              <BentoCard size="full" className="col-span-1 md:col-span-3">
                <div className="flex flex-col md:flex-row items-center justify-around gap-8 py-4">
                  <div className="text-center">
                    <div className="text-3xl md:text-4xl font-bold text-white mb-1">60s</div>
                    <div className="text-sm text-gray-400">Average Analysis Time</div>
                  </div>
                  <div className="hidden md:block w-px h-12 bg-white/10" />
                  <div className="text-center">
                    <div className="text-3xl md:text-4xl font-bold text-white mb-1">3</div>
                    <div className="text-sm text-gray-400">Investment Scenarios</div>
                  </div>
                  <div className="hidden md:block w-px h-12 bg-white/10" />
                  <div className="text-center">
                    <div className="text-3xl md:text-4xl font-bold text-emerald-400 mb-1">Austin</div>
                    <div className="text-sm text-gray-400">STR Compliance Checks</div>
                  </div>
                </div>
              </BentoCard>
            </BentoGrid>
          </div>
        </section>

        {/* How It Works */}
        <section className="px-6 pb-20 md:pb-32">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                How Verdict Works
              </h2>
              <p className="text-gray-400">
                From property URL to investment decision in three simple steps.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  step: '01',
                  icon: <Link size={24} />,
                  title: 'Paste Your Link',
                  description: 'Drop a Zillow or Redfin URL, or enter any Austin property address.',
                },
                {
                  step: '02',
                  icon: <Zap size={24} />,
                  title: 'Instant Analysis',
                  description: 'Our AI crunches the numbers: cash flow, risks, and three scenarios.',
                },
                {
                  step: '03',
                  icon: <CheckCircle2 size={24} />,
                  title: 'Get Your Verdict',
                  description: 'Receive a clear GO, NO-GO, or CAUTION verdict with full breakdown.',
                },
              ].map((item, index) => (
                <div
                  key={item.step}
                  className="glass-card p-6 text-center animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="text-emerald-500/30 text-4xl font-black mb-4">{item.step}</div>
                  <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-400">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-6 pb-20 md:pb-32">
          <div className="max-w-4xl mx-auto">
            <div className="glass-strong rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
              {/* Background decoration */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent" />

              <div className="relative z-10">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  Ready to make smarter MTR investments?
                </h2>
                <p className="text-gray-400 mb-8 max-w-lg mx-auto">
                  Start analyzing properties now and get instant verdicts backed by real data.
                </p>
                <button
                  onClick={() => {
                    const input = document.querySelector('input');
                    if (input) {
                      input.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      input.focus();
                    }
                  }}
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/20"
                >
                  Analyze Your First Property
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="px-6 py-8 border-t border-white/5">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Logo size="sm" showText={false} href={undefined} />
              <span className="text-sm text-gray-500">
                Built for Austin MTR investors
              </span>
            </div>
            <div className="text-sm text-gray-600">
              &copy; {new Date().getFullYear()} Verdict. All rights reserved.
            </div>
          </div>
        </footer>
      </div>

      {/* Floating Orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="orb orb-emerald w-[600px] h-[600px] -top-64 -left-64 opacity-30" />
        <div className="orb orb-emerald-light w-[500px] h-[500px] top-1/3 -right-48 opacity-20" />
        <div className="orb orb-emerald w-[400px] h-[400px] -bottom-32 left-1/4 opacity-25" />
      </div>
    </div>
  );
}
