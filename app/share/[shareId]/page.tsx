import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BarChart3, Search } from 'lucide-react';

interface SharePageProps {
  params: Promise<{ shareId: string }>;
}

export async function generateMetadata({ params }: SharePageProps): Promise<Metadata> {
  const { shareId } = await params;

  return {
    title: `Verdict Analysis | ${shareId}`,
    description: 'View this property analysis on Verdict - Austin MTR Property Analysis',
    openGraph: {
      title: 'Verdict - Property Analysis',
      description: 'Check out this Austin property analysis for MTR viability',
      type: 'website',
    },
  };
}

export default async function SharePage({ params }: SharePageProps) {
  const { shareId } = await params;

  // For MVP, shareable links redirect to the analyze page
  // In a production version, this would fetch saved analysis from Supabase
  const decodedId = decodeURIComponent(shareId);

  return (
    <div className="min-h-screen gradient-mesh noise-overlay">
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4">
        <div className="max-w-lg w-full text-center">
          {/* Logo */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center font-bold text-white text-xl shadow-lg shadow-emerald-500/20">
              V
            </div>
            <span className="text-2xl font-bold text-white">Verdict</span>
          </div>

          {/* Share Card */}
          <div className="glass-card p-8 mb-8 animate-fade-in-up">
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-emerald-500/10 flex items-center justify-center">
              <BarChart3 className="w-8 h-8 text-emerald-400" />
            </div>

            <h1 className="text-2xl font-bold text-white mb-3">
              Shared Property Analysis
            </h1>
            <p className="text-gray-400 mb-6">
              Someone shared an MTR property analysis with you.
            </p>

            <div className="glass-subtle rounded-xl p-4 mb-6">
              <p className="text-sm text-gray-500 mb-1">Property</p>
              <p className="text-white font-medium truncate">{decodedId}</p>
            </div>

            <Link
              href={`/analyze/${encodeURIComponent(decodedId)}`}
              className="inline-flex items-center justify-center gap-2 w-full px-6 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30"
            >
              View Full Analysis
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          {/* CTA */}
          <div className="glass rounded-xl p-6 animate-fade-in-up stagger-2">
            <p className="text-gray-400 mb-4">
              Want to analyze your own property?
            </p>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-medium transition-all duration-200"
            >
              <Search className="w-5 h-5" />
              Analyze a Property
            </Link>
          </div>
        </div>
      </div>

      {/* Floating Orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="orb orb-emerald w-96 h-96 -top-32 -left-32 opacity-20" />
        <div className="orb orb-emerald-light w-80 h-80 bottom-1/4 -right-24 opacity-15" />
      </div>
    </div>
  );
}
