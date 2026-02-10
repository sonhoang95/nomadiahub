'use client';

import Link from 'next/link';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen gradient-mesh noise-overlay">
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4">
        <div className="text-center max-w-md">
          {/* 404 Number */}
          <div className="relative mb-8">
            <h1 className="text-[10rem] font-black leading-none gradient-text">
              404
            </h1>
            <div className="absolute inset-0 text-[10rem] font-black leading-none text-emerald-500/10 blur-xl">
              404
            </div>
          </div>

          {/* Message */}
          <div className="glass-card p-8 mb-8 animate-fade-in-up">
            <h2 className="text-2xl font-bold text-white mb-3">
              Page Not Found
            </h2>
            <p className="text-gray-400">
              The page you&apos;re looking for doesn&apos;t exist or has been moved.
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up stagger-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-medium transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30"
            >
              <Home className="w-5 h-5" />
              Back to Home
            </Link>
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass text-gray-300 hover:text-white font-medium transition-all duration-200"
            >
              <ArrowLeft className="w-5 h-5" />
              Go Back
            </button>
          </div>
        </div>
      </div>

      {/* Floating Orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="orb orb-emerald w-[400px] h-[400px] -top-32 -left-32 opacity-20" />
        <div className="orb orb-emerald-light w-[300px] h-[300px] bottom-1/4 -right-24 opacity-15" />
      </div>
    </div>
  );
}
