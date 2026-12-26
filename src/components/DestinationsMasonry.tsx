import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { trendingDestinations } from '../data/packages';
import { formatINR } from '../utils/whatsapp';
import { SafeImage } from './SafeImage';

interface DestinationsMasonryProps {
  onSelectDestination: (destinationName: string) => void;
}

export const DestinationsMasonry: React.FC<DestinationsMasonryProps> = ({
  onSelectDestination,
}) => {
  return (
    <section id="destinations" className="py-14 lg:py-20 bg-white border-y border-[#e2dfd7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#165a51] block mb-2">
              Handpicked Regions
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#0b2b26]">
              Trending Destinations
            </h2>
          </div>
          <p className="text-sm text-[#61736f] max-w-md">
            Tap any destination to request a custom itinerary tailored to your travel dates and pace.
          </p>
        </div>

        {/* Masonry-style Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-[240px]">
          {trendingDestinations.map((dest, idx) => (
            <button
              key={dest.id}
              type="button"
              onClick={() => onSelectDestination(dest.name)}
              className={`group relative rounded-[12px] overflow-hidden text-left cursor-pointer border border-[#e2dfd7] ${
                idx === 0 || idx === 3 ? 'sm:row-span-2' : ''
              }`}
            >
              <SafeImage
                src={dest.image}
                alt={`${dest.name}, ${dest.countryOrRegion}`}
                loading="lazy"
                fallbackLabel={dest.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(11,43,38,0.08) 25%, rgba(11,43,38,0.88) 100%)',
                }}
              />

              <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/90 text-[#0b2b26] flex items-center justify-center opacity-90 group-hover:bg-[#e06d3b] group-hover:text-white transition-colors">
                <ArrowUpRight className="w-4 h-4" />
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-[#f9f8f4]">
                <span className="inline-block text-[11px] uppercase tracking-wider font-semibold text-[#f9f8f4]/80 mb-0.5">
                  {dest.countryOrRegion}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold leading-tight mb-1">
                  {dest.name}
                </h3>
                <p className="text-xs sm:text-sm font-medium text-[#f9f8f4]/90 tabular-nums">
                  {dest.packagesCount} Packages &bull; From {formatINR(dest.startingPrice)}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
