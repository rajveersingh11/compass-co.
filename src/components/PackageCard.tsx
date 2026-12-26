import React from 'react';
import {
  BedDouble,
  Binoculars,
  Car,
  Check,
  GitCompareArrows,
  MessageCircle,
  Utensils,
} from 'lucide-react';
import type { TourPackage } from '../types/travel';
import { buildWhatsAppUrl, formatINR } from '../utils/whatsapp';
import { SafeImage } from './SafeImage';

interface PackageCardProps {
  pkg: TourPackage;
  onViewItinerary: (pkg: TourPackage) => void;
  isCompared?: boolean;
  onToggleCompare?: (pkg: TourPackage) => void;
}

const inclusionIcons: Record<TourPackage['inclusions'][number], React.ReactNode> = {
  Hotels: <BedDouble className="w-3.5 h-3.5 text-[#165a51]" />,
  Meals: <Utensils className="w-3.5 h-3.5 text-[#165a51]" />,
  Cab: <Car className="w-3.5 h-3.5 text-[#165a51]" />,
  Sightseeing: <Binoculars className="w-3.5 h-3.5 text-[#165a51]" />,
};

export const PackageCard: React.FC<PackageCardProps> = ({
  pkg,
  onViewItinerary,
  isCompared = false,
  onToggleCompare,
}) => {
  const whatsappUrl = buildWhatsAppUrl({
    packageName: pkg.title,
    duration: pkg.duration,
  });

  return (
    <article className="travel-card overflow-hidden flex flex-col justify-between min-w-[300px] sm:min-w-0 snap-start">
      <div>
        {/* Photo + Top-left Pill Badge */}
        <div className="relative h-52 overflow-hidden bg-[#0b2b26]/10">
          <SafeImage
            src={pkg.image}
            alt={pkg.title}
            loading="lazy"
            fallbackLabel={pkg.destination}
            className="travel-card-img w-full h-full object-cover"
          />
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#0b2b26]/85 text-[#f9f8f4] backdrop-blur-sm">
              {pkg.badge}
            </span>
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/90 text-[#0b2b26] tabular-nums">
              {pkg.duration}
            </span>
          </div>

          {onToggleCompare && (
            <button
              type="button"
              onClick={() => onToggleCompare(pkg)}
              className={`absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold backdrop-blur-sm transition-colors cursor-pointer ${
                isCompared
                  ? 'bg-[#e06d3b] text-white'
                  : 'bg-white/90 text-[#0b2b26] hover:bg-white'
              }`}
              title="Add to compare shortlist"
            >
              {isCompared ? (
                <>
                  <Check className="w-3 h-3" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <GitCompareArrows className="w-3 h-3" />
                  <span>Compare</span>
                </>
              )}
            </button>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="text-lg font-bold text-[#0b2b26] leading-snug mb-1.5">
            {pkg.title}
          </h3>
          <p className="text-sm text-[#61736f] truncate mb-4">{pkg.highlight}</p>

          {/* Inclusion Icon Strip */}
          <div className="grid grid-cols-4 gap-1.5 py-2.5 px-2 bg-[#f9f8f4] rounded-[8px] border border-[#e2dfd7]/70 mb-4">
            {pkg.inclusions.map((item) => (
              <div
                key={item}
                className="flex flex-col items-center justify-center gap-1 text-center"
              >
                {inclusionIcons[item]}
                <span className="text-[11px] font-medium text-[#2d3b38]">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Price & Dual CTAs */}
      <div className="px-5 pb-5 pt-1">
        <div className="mb-3.5">
          <span className="text-xs text-[#61736f] block">Starting from</span>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-bold text-[#0b2b26] tabular-nums">
              {formatINR(pkg.startingPrice)}
            </span>
            <span className="text-xs text-[#61736f]">/ person</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onViewItinerary(pkg)}
            className="px-3 py-2.5 rounded-[8px] border border-[#165a51] text-[#165a51] hover:bg-[#165a51] hover:text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            View Itinerary
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-[8px] bg-[#25d366] hover:bg-[#1fb858] text-white text-xs sm:text-sm font-semibold transition-colors"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>WhatsApp Quote</span>
          </a>
        </div>
      </div>
    </article>
  );
};
