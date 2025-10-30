'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CitySelector } from '@/components/CitySelector';
import { MapPin, Search } from 'lucide-react';

export default function Home() {
  const [zipCode, setZipCode] = useState('');
  const router = useRouter();

  const handleZipCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (zipCode.trim()) {
      router.push(`/offers?zip=${zipCode.trim()}`);
    }
  };

  const handleCitySelect = (selectedZipCode: string) => {
    router.push(`/offers?zip=${selectedZipCode}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Fetch My Deals
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover amazing deals and offers near you. Enter your zip code or choose from popular cities to get started.
          </p>
        </div>

        {/* Zip Code Input */}
        <div className="max-w-md mx-auto mb-12">
          <form onSubmit={handleZipCodeSubmit} className="flex gap-2">
            <div className="relative flex-1">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                value={zipCode}
                onChange={(e) => setZipCode(e.target.value)}
                placeholder="Enter your zip code"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                pattern="[0-9]{5}"
                maxLength={5}
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors flex items-center gap-2"
            >
              <Search className="h-5 w-5" />
              Search
            </button>
          </form>
        </div>

        {/* City Selection */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">
            Or choose from popular cities
          </h2>
          <p className="text-gray-600">
            Click on any city to explore deals in that area
          </p>
        </div>

        <CitySelector onCitySelect={handleCitySelect} />
      </div>
    </div>
  );
}
