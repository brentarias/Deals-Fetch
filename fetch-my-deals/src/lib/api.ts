import axios from 'axios';
import { Offer, ApiFilters } from './types';

const API_BASE_URL = 'https://public-api.hownd.com';

import { CampaignDetails } from './types';

export const fetchOffers = async (filters: ApiFilters): Promise<Offer[]> => {
  try {
    const response = await axios.post(`${API_BASE_URL}/zip`, filters, {
      headers: {
        'Content-Type': 'application/json',
      },
    });

    return response.data;
  } catch (error) {
    console.error('Error fetching offers:', error);
    throw new Error('Failed to fetch offers. Please try again.');
  }
};

export const fetchCampaignDetails = async (id: number): Promise<CampaignDetails> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/buy-nows/${id}/content`);

    return response.data;
  } catch (error) {
    console.error('Error fetching campaign details:', error);
    throw new Error('Failed to fetch campaign details. Please try again.');
  }
};