'use client';

import { UIFilters, CategoryFilter, DistanceFilter } from '@/lib/types';

interface FilterControlsProps {
  filters: UIFilters;
  onFiltersChange: (filters: UIFilters) => void;
}

const CATEGORY_OPTIONS: { value: CategoryFilter; label: string }[] = [
  { value: 'all', label: 'Show All' },
  { value: 'fun', label: 'Fun' },
  { value: 'zen', label: 'Zen' },
  { value: 'yum', label: 'Yum' },
];

const DISTANCE_OPTIONS: DistanceFilter[] = [5, 10, 25, 50];

export function FilterControls({ filters, onFiltersChange }: FilterControlsProps) {
  const updateFilters = (updates: Partial<UIFilters>) => {
    onFiltersChange({ ...filters, ...updates });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Filters</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Zip Code */}
        <div>
          <label htmlFor="zipCode" className="block text-sm font-medium text-gray-700 mb-2">
            Zip Code
          </label>
          <input
            type="text"
            id="zipCode"
            value={filters.zipCode}
            onChange={(e) => updateFilters({ zipCode: e.target.value })}
            placeholder="Enter zip code"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            pattern="[0-9]{5}"
            maxLength={5}
          />
        </div>

        {/* Category */}
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
            Category
          </label>
          <select
            id="category"
            value={filters.category}
            onChange={(e) => updateFilters({ category: e.target.value as CategoryFilter })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          >
            {CATEGORY_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Distance */}
        <div>
          <label htmlFor="distance" className="block text-sm font-medium text-gray-700 mb-2">
            Distance
          </label>
          <select
            id="distance"
            value={filters.distance}
            onChange={(e) => updateFilters({ distance: parseInt(e.target.value) as DistanceFilter })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          >
            {DISTANCE_OPTIONS.map((distance) => (
              <option key={distance} value={distance}>
                Within {distance} miles
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}