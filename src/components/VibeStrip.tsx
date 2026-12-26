import React from 'react';
import {
  Compass,
  Heart,
  Mountain,
  Sparkles,
  Sun,
  Tent,
  Users,
} from 'lucide-react';
import { travelVibes, type TravelVibeOption } from '../data/packages';
import type { TravelVibeId } from '../types/travel';

interface VibeStripProps {
  selectedVibe: TravelVibeId;
  onSelectVibe: (vibe: TravelVibeId) => void;
}

const iconMap: Record<TravelVibeOption['iconName'], React.ReactNode> = {
  Compass: <Compass className="w-4 h-4" />,
  Heart: <Heart className="w-4 h-4" />,
  Users: <Users className="w-4 h-4" />,
  Sparkles: <Sparkles className="w-4 h-4" />,
  Mountain: <Mountain className="w-4 h-4" />,
  Tent: <Tent className="w-4 h-4" />,
  Sun: <Sun className="w-4 h-4" />,
};

export const VibeStrip: React.FC<VibeStripProps> = ({
  selectedVibe,
  onSelectVibe,
}) => {
  return (
    <section className="py-8 bg-[#f9f8f4] border-b border-[#e2dfd7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#61736f]">
            Explore by Travel Vibe
          </h2>
        </div>

        <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
          {travelVibes.map((vibe) => {
            const active = selectedVibe === vibe.id;
            return (
              <button
                key={vibe.id}
                type="button"
                onClick={() => onSelectVibe(vibe.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all cursor-pointer border ${
                  active
                    ? 'bg-[#165a51] text-white border-[#165a51] shadow-sm'
                    : 'bg-white text-[#2d3b38] border-[#e2dfd7] hover:border-[#165a51]/50 hover:text-[#165a51]'
                }`}
              >
                {iconMap[vibe.iconName]}
                <span>{vibe.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
