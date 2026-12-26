export type PackageCategory = 'domestic' | 'international';

export type TravelVibeId =
  | 'all'
  | 'honeymoon'
  | 'family'
  | 'wellness'
  | 'adventure'
  | 'group'
  | 'spiritual';

export type HotelTier = '3★' | '4★' | '5★';

export interface DayItinerary {
  day: number;
  title: string;
  description: string;
  meals: string;
  stay?: string;
}

export interface GroupBatch {
  date: string;
  seatsLeft: number;
}

export interface TourPackage {
  id: string;
  title: string;
  destination: string;
  category: PackageCategory;
  duration: string;
  badge: string;
  highlight: string;
  image: string;
  startingPrice: number;
  tierPrices: Record<HotelTier, number>;
  vibes: Exclude<TravelVibeId, 'all'>[];
  bestTime: string;
  visaNote?: string;
  upcomingBatches?: GroupBatch[];
  inclusions: ('Hotels' | 'Meals' | 'Cab' | 'Sightseeing')[];
  includedDetails: string[];
  excludedDetails: string[];
  itinerary: DayItinerary[];
}

export interface DestinationMasonryItem {
  id: string;
  name: string;
  countryOrRegion: string;
  packagesCount: number;
  startingPrice: number;
  image: string;
  category: PackageCategory;
  tall?: boolean;
}

export interface TravelerReview {
  id: string;
  name: string;
  city: string;
  tripName: string;
  rating: number;
  quote: string;
  initials: string;
}
