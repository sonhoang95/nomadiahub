'use client';

import { useState, useEffect } from 'react';
import { X, Check, Loader2, Sparkles } from 'lucide-react';

interface WaitlistModalProps {
  open: boolean;
  onClose: () => void;
  featureName: string;
}

export function WaitlistModal({ open, onClose, featureName }: WaitlistModalProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [open, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMessage('Please enter a valid email address');
      setStatus('error');
      return;
    }

    setStatus('loading');

    // Simulate API call - replace with actual implementation
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Store in localStorage for now (replace with actual API)
    try {
      const waitlist = JSON.parse(localStorage.getItem('waitlist') || '[]');
      waitlist.push({ email, feature: featureName, timestamp: Date.now() });
      localStorage.setItem('waitlist', JSON.stringify(waitlist));
      setStatus('success');
    } catch {
      setErrorMessage('Something went wrong. Please try again.');
      setStatus('error');
    }
  };

  const resetAndClose = () => {
    setEmail('');
    setStatus('idle');
    setErrorMessage('');
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in"
        onClick={resetAndClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md animate-scale-in">
        <div className="glass-strong rounded-2xl p-6 shadow-2xl">
          {/* Close button */}
          <button
            onClick={resetAndClose}
            className="absolute top-4 right-4 p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X size={20} />
          </button>

          {status === 'success' ? (
            // Success State
            <div className="text-center py-8">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-emerald-500/20 flex items-center justify-center animate-scale-in">
                <Check size={32} className="text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">You&apos;re on the list!</h3>
              <p className="text-gray-400 mb-6">
                We&apos;ll notify you when {featureName} is ready for early access.
              </p>
              <button
                onClick={resetAndClose}
                className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-medium transition-colors"
              >
                Got it
              </button>
            </div>
          ) : (
            // Form State
            <>
              {/* Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 flex items-center justify-center">
                  <Sparkles size={24} className="text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Get Early Access</h3>
                  <p className="text-sm text-gray-400">{featureName}</p>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-400 mb-6">
                Be the first to know when this feature launches. Join our waitlist and
                get exclusive early access.
              </p>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                    placeholder="Enter your email"
                    className={`
                      w-full px-4 py-3 rounded-xl
                      bg-white/5 border
                      ${status === 'error' ? 'border-red-500/50' : 'border-white/10'}
                      text-white placeholder-gray-500
                      focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20
                      transition-all duration-200
                    `}
                    disabled={status === 'loading'}
                  />
                  {status === 'error' && (
                    <p className="mt-2 text-sm text-red-400">{errorMessage}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className={`
                    w-full py-3 rounded-xl font-medium
                    flex items-center justify-center gap-2
                    transition-all duration-200
                    ${
                      status === 'loading'
                        ? 'bg-emerald-500/50 cursor-not-allowed'
                        : 'bg-emerald-500 hover:bg-emerald-600 hover:shadow-lg hover:shadow-emerald-500/20'
                    }
                    text-white
                  `}
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Joining...
                    </>
                  ) : (
                    'Join Waitlist'
                  )}
                </button>
              </form>

              {/* Footer */}
              <p className="mt-4 text-xs text-gray-500 text-center">
                No spam, ever. We&apos;ll only email you about this feature.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default WaitlistModal;
