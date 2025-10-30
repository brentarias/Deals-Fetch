// API Types based on OpenAPI spec
export interface Offer {
  BusinessName: string;
  Category: 'Things to Do' | 'Health & Beauty' | 'Food & Drinks';
  Description: string;
  DistanceInMiles: string;
  ID: number;
  ImageURL: string;
  Latitude: string;
  Longitude: string;
  Title: string;
  Type: 'collector' | 'buy-now';
  UpdatedAt: string;
  URL: string;
}

export interface ApiFilters {
  dist: number;
  postalCode: number;
}

// UI Types
export type CategoryFilter = 'all' | 'fun' | 'zen' | 'yum';
export type DistanceFilter = 5 | 10 | 25 | 50;

export interface UIFilters {
  zipCode: string;
  category: CategoryFilter;
  distance: DistanceFilter;
}

export interface City {
  name: string;
  zipCode: string;
}

export const CITIES: City[] = [
  { name: 'Atlanta', zipCode: '30301' },
  { name: 'Baltimore', zipCode: '21201' },
  { name: 'Boston', zipCode: '02101' },
  { name: 'Chicago', zipCode: '60601' },
  { name: 'Charlotte', zipCode: '28201' },
  { name: 'Dallas', zipCode: '75201' },
  { name: 'Denver', zipCode: '80201' },
  { name: 'Houston', zipCode: '77001' },
  { name: 'Los Angeles', zipCode: '90001' },
  { name: 'Miami', zipCode: '33101' },
  { name: 'Memphis', zipCode: '38101' },
  { name: 'New York', zipCode: '10001' },
  { name: 'Orlando', zipCode: '32801' },
  { name: 'Philadelphia', zipCode: '19101' },
  { name: 'Phoenix', zipCode: '85284' },
  { name: 'Riverside, CA', zipCode: '92501' },
  { name: 'San Francisco', zipCode: '94101' },
  { name: 'Seattle', zipCode: '98101' },
  { name: 'Tucson, AZ', zipCode: '85701' },
  { name: 'Washington, D.C.', zipCode: '20001' },
];

// Campaign details from /buy-nows/{id}/content endpoint
export interface CampaignDetails {
  Business: Business;
  ChargeServiceFee: boolean;
  CollectSubscriberPhone: boolean;
  Description: string;
  DiscountShown: boolean;
  EnableMobileCallNow: boolean;
  ExpirationDate: null;
  ExpirationDurationInDays: number;
  FinePrint: string[];
  FinishAt: null;
  GiftingEnabled: boolean;
  ID: number;
  IframeURL: string;
  ImageURL: string;
  Locations: Location[];
  MakeSubscriberPhoneMandatory: boolean;
  Name: string;
  Options: Option[];
  PostPurchaseMessage: string;
  PromotionID: number;
  ServiceFees: ServiceFee[];
  SharingEnabled: boolean;
  StartArt: string;
  Status: string;
  StripeConnectEnabled: boolean;
  Theme: string;
  ThemeOverride: ThemeOverride;
  Title: string;
}

export interface Business {
  About: string;
  Address1: string;
  Address2: string;
  AdministrativeArea: string;
  CSFMaxInCents: null;
  CSFMultiplier: string;
  DefaultLocale: string;
  Email: string;
  HideConfirmationCode: boolean;
  Hours: Hours;
  ID: number;
  Locality: string;
  LogoURL: string;
  Name: string;
  PaymentEnabled: boolean;
  Phone: string;
  PostalCode: string;
  Status: string;
  Website: string;
}

export interface Hours {
  Sunday: string;
  Monday: string;
  Tuesday: string;
  Wednesday: string;
  Thursday: string;
  Friday: string;
  Saturday: string;
}

export interface Location {
  Address1: string;
  Address2: string;
  AdministrativeArea: string;
  BusinessName: string;
  CampaignID: number;
  Locality: string;
  PostalCode: string;
}

export interface Option {
  CanSplitGifts: boolean;
  CurrentPrice: string;
  ID: number;
  LimitedQuantity: boolean;
  MaximumPerSubscriber: string;
  MaximumTotal: number;
  Name: string;
  OriginalPrice: string;
  Position: number;
  Products: unknown[];
  PurchasedQuantity: number;
  UseVoucherCode: boolean;
}

export interface ServiceFee {
  Fee: number;
  Max: number;
  Min: number;
}

export interface ThemeOverride {
  Active: boolean;
  Background: string;
  ButtonEnd: string;
  ButtonStart: string;
}

export const CATEGORY_MAPPING: Record<CategoryFilter, string | null> = {
  all: null,
  fun: 'Things to Do',
  zen: 'Health & Beauty',
  yum: 'Food & Drinks',
};