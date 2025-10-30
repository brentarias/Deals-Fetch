import { useQuery } from '@tanstack/react-query';
import { fetchOffers } from '@/lib/api';
import { Offer, UIFilters, CATEGORY_MAPPING } from '@/lib/types';

export function useOffers(filters: UIFilters) {
  const apiFilters = {
    dist: filters.distance,
    postalCode: parseInt(filters.zipCode, 10),
  };

  return useQuery({
    queryKey: ['offers', apiFilters],
    queryFn: () => fetchOffers(apiFilters),
    enabled: !!filters.zipCode,
    select: (data: Offer[]) => {
      // Apply category filter on the client side
      if (filters.category === 'all') {
        return data;
      }

      const categoryFilter = CATEGORY_MAPPING[filters.category];
      if (!categoryFilter) return data;

      return data.filter(offer => offer.Category === categoryFilter);
    },
  });
}