'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { Search, Link, MapPin } from 'lucide-react';

export function PropertyInput() {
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
      // Encode the input and navigate to the analyze page
      const encodedInput = encodeURIComponent(input.trim());
      router.push(`/analyze/${encodedInput}`);
    } catch {
      setError('Something went wrong. Please try again.');
      setIsLoading(false);
    }
  };

  const isUrl = input.includes('zillow.com') || input.includes('redfin.com');

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
          {isUrl ? <Link className="w-5 h-5" /> : <MapPin className="w-5 h-5" />}
        </div>
        <Input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste a Zillow/Redfin URL or enter an Austin address..."
          className="pl-12 pr-32 py-4 text-lg"
          error={error}
          disabled={isLoading}
        />
        <div className="absolute right-2 top-1/2 -translate-y-1/2">
          <Button
            type="submit"
            isLoading={isLoading}
            className="flex items-center gap-2"
          >
            <Search className="w-4 h-4" />
            Get Verdict
          </Button>
        </div>
      </div>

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
  );
}
