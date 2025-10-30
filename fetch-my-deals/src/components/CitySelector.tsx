'use client';

import { CITIES } from '@/lib/types';

interface CitySelectorProps {
  onCitySelect: (zipCode: string) => void;
}

export function CitySelector({ onCitySelect }: CitySelectorProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
      {CITIES.map((city) => (
        <button
          key={city.zipCode}
          onClick={() => onCitySelect(city.zipCode)}
          className="p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200 hover:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <div className="text-lg font-semibold text-gray-900">{city.name}</div>
          <div className="text-sm text-gray-600">ZIP: {city.zipCode}</div>
        </button>
      ))}
    </div>
  );
}