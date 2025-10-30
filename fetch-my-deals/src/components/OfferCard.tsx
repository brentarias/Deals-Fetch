import Image from 'next/image';
import { Offer } from '@/lib/types';
import { MapPin, ExternalLink } from 'lucide-react';

interface OfferCardProps {
  offer: Offer;
  onClick: () => void;
}

export function OfferCard({ offer, onClick }: OfferCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer border border-gray-200 overflow-hidden"
    >
      <div className="relative h-48">
        <Image
          src={offer.ImageURL}
          alt={offer.Title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
            {offer.Title}
          </h3>
          <ExternalLink className="h-4 w-4 text-gray-400 flex-shrink-0 ml-2" />
        </div>

        <p className="text-gray-600 text-sm mb-3 line-clamp-3">
          {offer.Description}
        </p>

        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center">
            <MapPin className="h-4 w-4 mr-1" />
            <span>{offer.DistanceInMiles} miles</span>
          </div>
          <span className="font-medium text-blue-600">
            {offer.Category}
          </span>
        </div>

        <div className="mt-3 text-sm text-gray-600">
          <span className="font-medium">{offer.BusinessName}</span>
        </div>
      </div>
    </div>
  );
}