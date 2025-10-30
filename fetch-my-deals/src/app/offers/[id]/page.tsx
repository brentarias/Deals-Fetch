'use client';

import { useParams, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { fetchCampaignDetails } from '@/lib/api';
import { CampaignDetails } from '@/lib/types';
import Image from 'next/image';
import { ArrowLeft, MapPin, ExternalLink, CreditCard, Loader2, Clock, Phone, Globe } from 'lucide-react';
import { useState } from 'react';

export default function OfferDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const offerId = parseInt(params.id as string);

  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  // Fetch campaign details using the dedicated endpoint
  const { data: campaign, isLoading, error } = useQuery<CampaignDetails>({
    queryKey: ['campaign', offerId],
    queryFn: () => fetchCampaignDetails(offerId),
    enabled: !!offerId,
  });

  const handlePurchase = async () => {
    setIsProcessingPayment(true);
    // In a real implementation, this would integrate with Stripe
    // For now, we'll simulate the process
    setTimeout(() => {
      alert('Purchase completed! (This is a demo - Stripe integration would be implemented here)');
      setIsProcessingPayment(false);
    }, 2000);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">Loading offer details...</p>
        </div>
      </div>
    );
  }

  if (error || !campaign) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Offer Not Found</h2>
          <p className="text-gray-600 mb-4">
            The offer you're looking for doesn't exist or has been removed.
          </p>
          <button
            onClick={() => router.back()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="flex items-center text-blue-600 hover:text-blue-800 mb-6 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Offers
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Campaign Image */}
          <div className="relative h-96 lg:h-[500px] rounded-lg overflow-hidden shadow-lg">
            <Image
              src={campaign.ImageURL}
              alt={campaign.Title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          {/* Campaign Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{campaign.Title}</h1>
              <p className="text-lg text-gray-600">{campaign.Business.Name}</p>
            </div>

            <div className="flex items-center text-gray-600">
              <MapPin className="h-5 w-5 mr-2" />
              <span>{campaign.Locations[0]?.Locality}, {campaign.Locations[0]?.AdministrativeArea}</span>
            </div>

            <div className="bg-blue-50 px-4 py-2 rounded-lg inline-block">
              <span className="text-blue-800 font-medium">Deal</span>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Description</h2>
              <p className="text-gray-700 leading-relaxed">{campaign.Description}</p>
            </div>

            {/* Business Information */}
            <div className="border-t pt-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Business Information</h2>
              <div className="space-y-3">
                <div className="flex items-center text-gray-600">
                  <Globe className="h-4 w-4 mr-2" />
                  <a href={campaign.Business.Website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                    {campaign.Business.Website}
                  </a>
                </div>
                <div className="flex items-center text-gray-600">
                  <Phone className="h-4 w-4 mr-2" />
                  <a href={`tel:${campaign.Business.Phone}`} className="text-blue-600 hover:underline">
                    {campaign.Business.Phone}
                  </a>
                </div>
                <div className="flex items-center text-gray-600">
                  <Clock className="h-4 w-4 mr-2" />
                  <span>Check business hours</span>
                </div>
              </div>
            </div>

            {/* Fine Print */}
            {campaign.FinePrint && campaign.FinePrint.length > 0 && (
              <div className="border-t pt-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-3">Fine Print</h2>
                <ul className="text-sm text-gray-600 space-y-1">
                  {campaign.FinePrint.map((item, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-gray-400 mr-2">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="border-t pt-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Purchase Offer</h2>
              <p className="text-gray-600 mb-4">
                Ready to take advantage of this amazing deal? Complete your purchase securely below.
              </p>

              <button
                onClick={handlePurchase}
                disabled={isProcessingPayment}
                className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isProcessingPayment ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin mr-2" />
                    Processing...
                  </>
                ) : (
                  <>
                    <CreditCard className="h-5 w-5 mr-2" />
                    Purchase with Stripe
                  </>
                )}
              </button>

              <p className="text-sm text-gray-500 mt-3 text-center">
                Secure payment powered by Stripe
              </p>
            </div>

            <div className="border-t pt-6">
              <a
                href={campaign.IframeURL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                View Original Offer
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}