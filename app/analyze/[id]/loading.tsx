'use client';

import { useEffect, useState } from 'react';
import { Logo } from '@/components/layout/Logo';

const steps = [
  { id: 1, text: 'Fetching property data...', duration: 1500 },
  { id: 2, text: 'Auditing Austin spacing rules...', duration: 2000 },
  { id: 3, text: 'Calculating yield scenarios...', duration: 1500 },
  { id: 4, text: 'Generating verdict...', duration: 1000 },
];

export default function AnalyzeLoading() {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const totalDuration = steps.reduce((acc, step) => acc + step.duration, 0);
    let elapsed = 0;

    const interval = setInterval(() => {
      elapsed += 100;
      setProgress(Math.min((elapsed / totalDuration) * 100, 95));

      // Update current step
      let stepTime = 0;
      for (let i = 0; i < steps.length; i++) {
        stepTime += steps[i].duration;
        if (elapsed < stepTime) {
          setCurrentStep(i);
          break;
        }
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen gradient-mesh noise-overlay">
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          {/* Logo */}
          <div className="mb-8 animate-fade-in">
            <Logo size="lg" showText={false} href={undefined} />
          </div>

          {/* Progress Ring */}
          <div className="relative w-28 h-28 mx-auto mb-8 animate-fade-in-up stagger-1">
            <svg
              className="w-full h-full -rotate-90"
              viewBox="0 0 100 100"
            >
              {/* Background circle */}
              <circle
                className="text-white/5"
                strokeWidth="6"
                stroke="currentColor"
                fill="transparent"
                r="44"
                cx="50"
                cy="50"
              />
              {/* Progress circle */}
              <circle
                className="text-emerald-500 transition-all duration-200 ease-out"
                strokeWidth="6"
                strokeLinecap="round"
                stroke="currentColor"
                fill="transparent"
                r="44"
                cx="50"
                cy="50"
                strokeDasharray="276.46"
                strokeDashoffset={276.46 - (progress / 100) * 276.46}
              />
            </svg>
            {/* Percentage text */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold text-white">
                {Math.round(progress)}%
              </span>
            </div>
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-full animate-pulse-glow opacity-50" />
          </div>

          {/* Current Step */}
          <div className="glass-card p-6 mb-6 animate-fade-in-up stagger-2">
            <p className="text-lg text-white font-medium">
              {steps[currentStep]?.text || 'Processing...'}
            </p>
          </div>

          {/* Step Indicators */}
          <div className="flex justify-center gap-3 mb-6 animate-fade-in-up stagger-3">
            {steps.map((step, i) => (
              <div
                key={step.id}
                className={`
                  flex items-center justify-center w-8 h-8 rounded-full
                  text-xs font-medium transition-all duration-300
                  ${
                    i < currentStep
                      ? 'bg-emerald-500 text-white'
                      : i === currentStep
                      ? 'bg-emerald-500/20 text-emerald-400 ring-2 ring-emerald-500/50'
                      : 'bg-white/5 text-gray-500'
                  }
                `}
              >
                {i < currentStep ? (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  step.id
                )}
              </div>
            ))}
          </div>

          {/* Subtext */}
          <p className="text-sm text-gray-500 animate-fade-in-up stagger-4">
            This usually takes less than a minute
          </p>
        </div>
      </div>

      {/* Floating Orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="orb orb-emerald w-[400px] h-[400px] top-1/4 -left-32 opacity-20 animate-float" />
        <div className="orb orb-emerald-light w-[300px] h-[300px] bottom-1/4 -right-24 opacity-15" style={{ animationDelay: '1s' }} />
      </div>
    </div>
  );
}
