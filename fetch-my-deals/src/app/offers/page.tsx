'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useOffers } from '@/hooks/useOffers';
import { OfferCard } from '@/components/OfferCard';
import { FilterControls } from '@/components/FilterControls';
import { UIFilters } from '@/lib/types';
import { Loader2, AlertCircle } from 'lucide-react';

export default function OffersPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialZipCode = searchParams.get('zip') || '';

  const [filters, setFilters] = useState<UIFilters>(() => {
    const category = (searchParams.get('category') || 'all') as UIFilters['category'];
    const distanceStr = searchParams.get('distance') || '25';
    const distance = [5, 10, 25, 50].includes(parseInt(distanceStr))
      ? parseInt(distanceStr) as UIFilters['distance']
      : 25;

    return {
      zipCode: initialZipCode,
      category,
      distance,
    };
  });

  const { data: offers, isLoading, error } = useOffers(filters);

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.zipCode) params.set('zip', filters.zipCode);
    if (filters.category !== 'all') params.set('category', filters.category);
    if (filters.distance !== 25) params.set('distance', filters.distance.toString());

    const newUrl = `/offers${params.toString() ? `?${params.toString()}` : ''}`;
    router.replace(newUrl, { scroll: false });
  }, [filters, router]);

  const handleOfferClick = (offerId: number) => {
    router.push(`/offers/${offerId}`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">Loading deals...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Error Loading Deals</h2>
          <p className="text-gray-600">
            {error instanceof Error ? error.message : 'Something went wrong. Please try again.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Deals Near You</h1>
          <p className="text-gray-600">
            Discover amazing offers and deals in your area
          </p>
        </div>

        <FilterControls filters={filters} onFiltersChange={setFilters} />

        {!offers || offers.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">
              {filters.zipCode ? 'No deals found in this area. Try adjusting your filters.' : 'Enter a zip code to find deals near you.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {offers.map((offer) => (
              <OfferCard
                key={offer.ID}
                offer={offer}
                onClick={() => handleOfferClick(offer.ID)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}