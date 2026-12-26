import { siteConfig } from '../data/siteConfig';
import type { HotelTier } from '../types/travel';

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export interface WhatsAppQuoteParams {
  packageName?: string;
  duration?: string;
  destination?: string;
  month?: string;
  adults?: number;
  kids?: number;
  hotelTier?: HotelTier;
  customMessage?: string;
}

export function buildWhatsAppUrl(params: WhatsAppQuoteParams = {}): string {
  const {
    packageName,
    duration,
    destination,
    month,
    adults,
    kids,
    hotelTier,
    customMessage,
  } = params;

  let text = '';

  if (customMessage) {
    text = customMessage;
  } else if (packageName) {
    const durationPart = duration ? ` (${duration})` : '';
    const monthPart = month ? ` for ${month}` : '';
    const tierPart = hotelTier ? ` with ${hotelTier} hotels` : '';
    text = `Hi Compass & Co.! I'm interested in the ${packageName}${durationPart}${tierPart}. Can you share the best quote${monthPart}?`;
  } else if (destination) {
    const monthPart = month ? ` in ${month}` : '';
    const travelersPart =
      adults !== undefined
        ? ` for ${adults} Adult${adults === 1 ? '' : 's'}${kids ? ` & ${kids} Kid${kids === 1 ? '' : 's'}` : ''}`
        : '';
    text = `Hi Compass & Co.! I'm planning a trip to ${destination}${monthPart}${travelersPart}. Could you help me with a custom itinerary and quote?`;
  } else {
    text = `Hi Compass & Co.! I'd like to plan a handcrafted holiday. Can you share your best recommendations and quotes?`;
  }

  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
