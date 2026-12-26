import React, { useState } from 'react';
import { Calendar, ChevronDown, MapPin, Minus, Plus, Users } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface HeroSectionProps {
  onPrefillInquiry?: (destination: string, month: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onPrefillInquiry }) => {
  const [destination, setDestination] = useState('Kashmir');
  const [month, setMonth] = useState(siteConfig.travelMonths[2]);
  const [adults, setAdults] = useState(2);
  const [kids, setKids] = useState(0);
  const [showTravelers, setShowTravelers] = useState(false);

  const handleGetQuote = (e: React.FormEvent) => {
    e.preventDefault();
    setShowTravelers(false);
    if (onPrefillInquiry) {
      onPrefillInquiry(destination, month);
    }
    const url = buildWhatsAppUrl({
      destination,
      month,
      adults,
      kids,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="relative min-h-[580px] lg:min-h-[640px] flex items-center overflow-hidden bg-[#0b2b26]">
      {/* Background Scenic Image */}
      <img
        src={siteConfig.heroImage}
        alt="Scenic mountain lake holiday destination"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* #0b2b26 Left-to-Transparent Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(95deg, rgba(11, 43, 38, 0.94) 0%, rgba(11, 43, 38, 0.78) 48%, rgba(11, 43, 38, 0.25) 100%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="max-w-2xl">
          {/* Eyebrow Badge */}
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold tracking-wider uppercase bg-[#165a51]/90 text-[#f9f8f4] border border-white/15 mb-5">
            HANDCRAFTED HOLIDAYS ACROSS INDIA &amp; ABROAD
          </span>

          <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-bold text-[#f9f8f4] leading-[1.1] mb-4">
            Journeys Designed Around You
          </h1>

          <p className="text-base sm:text-lg text-[#f9f8f4]/85 max-w-xl leading-relaxed mb-8">
            Personalized itineraries, verified stays, and 24/7 WhatsApp assistance—without the headache of planning.
          </p>
        </div>

        {/* Floating Quick Trip Finder Card */}
        <form
          onSubmit={handleGetQuote}
          className="bg-white rounded-[12px] shadow-2xl border border-[#e2dfd7] p-3 sm:p-4 max-w-5xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            {/* 1. Destination */}
            <div className="md:col-span-4 relative">
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#61736f] mb-1 px-1">
                Destination
              </label>
              <div className="relative flex items-center">
                <MapPin className="w-4 h-4 text-[#165a51] absolute left-3 pointer-events-none" />
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full appearance-none bg-[#f9f8f4] border border-[#e2dfd7] rounded-[8px] pl-9 pr-8 py-2.5 text-sm font-medium text-[#2d3b38] focus:outline-none focus:border-[#165a51]"
                >
                  {siteConfig.finderDestinations.map((dest) => (
                    <option key={dest} value={dest}>
                      {dest}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-[#61736f] absolute right-3 pointer-events-none" />
              </div>
            </div>

            {/* 2. Travel Month */}
            <div className="md:col-span-3 relative">
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#61736f] mb-1 px-1">
                Travel Month
              </label>
              <div className="relative flex items-center">
                <Calendar className="w-4 h-4 text-[#165a51] absolute left-3 pointer-events-none" />
                <select
                  value={month}
                  onChange={(e) => setMonth(e.target.value)}
                  className="w-full appearance-none bg-[#f9f8f4] border border-[#e2dfd7] rounded-[8px] pl-9 pr-8 py-2.5 text-sm font-medium text-[#2d3b38] focus:outline-none focus:border-[#165a51]"
                >
                  {siteConfig.travelMonths.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-[#61736f] absolute right-3 pointer-events-none" />
              </div>
            </div>

            {/* 3. Travelers (Adults/Kids counter) */}
            <div className="md:col-span-3 relative">
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#61736f] mb-1 px-1">
                Travelers
              </label>
              <button
                type="button"
                onClick={() => setShowTravelers((prev) => !prev)}
                className="w-full flex items-center justify-between bg-[#f9f8f4] border border-[#e2dfd7] rounded-[8px] px-3 py-2.5 text-sm font-medium text-[#2d3b38] focus:outline-none focus:border-[#165a51] cursor-pointer"
              >
                <span className="flex items-center gap-2 tabular-nums">
                  <Users className="w-4 h-4 text-[#165a51]" />
                  {adults} Adult{adults === 1 ? '' : 's'}
                  {kids > 0 ? `, ${kids} Kid${kids === 1 ? '' : 's'}` : ''}
                </span>
                <ChevronDown className="w-4 h-4 text-[#61736f]" />
              </button>

              {showTravelers && (
                <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-[#e2dfd7] rounded-[12px] shadow-xl p-4 z-30 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-[#2d3b38]">Adults</p>
                      <p className="text-xs text-[#61736f]">Ages 12+</p>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setAdults((a) => Math.max(1, a - 1))}
                        className="w-7 h-7 rounded-[8px] border border-[#e2dfd7] flex items-center justify-center hover:bg-[#f9f8f4] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-5 text-center text-sm font-semibold tabular-nums">
                        {adults}
                      </span>
                      <button
                        type="button"
                        onClick={() => setAdults((a) => Math.min(20, a + 1))}
                        className="w-7 h-7 rounded-[8px] border border-[#e2dfd7] flex items-center justify-center hover:bg-[#f9f8f4] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-[#2d3b38]">Kids</p>
                      <p className="text-xs text-[#61736f]">Ages 2–11</p>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setKids((k) => Math.max(0, k - 1))}
                        className="w-7 h-7 rounded-[8px] border border-[#e2dfd7] flex items-center justify-center hover:bg-[#f9f8f4] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-5 text-center text-sm font-semibold tabular-nums">
                        {kids}
                      </span>
                      <button
                        type="button"
                        onClick={() => setKids((k) => Math.min(12, k + 1))}
                        className="w-7 h-7 rounded-[8px] border border-[#e2dfd7] flex items-center justify-center hover:bg-[#f9f8f4] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowTravelers(false)}
                    className="w-full text-xs font-semibold text-[#165a51] py-1.5 bg-[#f9f8f4] rounded-[8px] hover:bg-[#e2dfd7]/40 cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              )}
            </div>

            {/* 4. CTA Button */}
            <div className="md:col-span-2 md:pt-5">
              <button
                type="submit"
                className="w-full bg-[#e06d3b] hover:bg-[#c85626] text-white font-semibold text-sm py-2.5 px-4 rounded-[8px] shadow-sm transition-colors cursor-pointer"
              >
                Get Free Quote
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};
