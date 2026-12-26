import React, { useEffect, useState } from 'react';
import {
  CalendarDays,
  Check,
  ChevronDown,
  Globe,
  Lock,
  MessageCircle,
  Printer,
  Share2,
  Sun,
  Utensils,
  X,
  XCircle,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import type { HotelTier, TourPackage } from '../types/travel';
import { trackEvent } from '../utils/analytics';
import { buildWhatsAppUrl, formatINR } from '../utils/whatsapp';
import { ReserveTripModal } from './ReserveTripModal';
import { SafeImage } from './SafeImage';

interface ItineraryDrawerProps {
  pkg: TourPackage | null;
  onClose: () => void;
}

const tiers: HotelTier[] = ['3★', '4★', '5★'];

export const ItineraryDrawer: React.FC<ItineraryDrawerProps> = ({
  pkg,
  onClose,
}) => {
  const [selectedTier, setSelectedTier] = useState<HotelTier>('3★');
  const [selectedBatch, setSelectedBatch] = useState<string>('');
  const [openDays, setOpenDays] = useState<number[]>([1]);
  const [copied, setCopied] = useState(false);
  const [showReserve, setShowReserve] = useState(false);

  useEffect(() => {
    if (pkg) {
      setSelectedTier('3★');
      setSelectedBatch(pkg.upcomingBatches?.[0]?.date || '');
      setOpenDays([1]);
      setCopied(false);
      setShowReserve(false);
      document.body.style.overflow = 'hidden';
      const handleKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape' && !showReserve) onClose();
      };
      window.addEventListener('keydown', handleKey);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKey);
      };
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [pkg, onClose, showReserve]);

  if (!pkg) return null;

  const toggleDay = (day: number) => {
    setOpenDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleCopyShareLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}?package=${pkg.id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handlePrintPdf = () => {
    setOpenDays(pkg.itinerary.map((d) => d.day));
    setTimeout(() => {
      window.print();
    }, 100);
  };

  const currentPrice = pkg.tierPrices[selectedTier];
  const whatsappUrl = buildWhatsAppUrl({
    packageName: pkg.title,
    duration: pkg.duration,
    hotelTier: selectedTier,
    month: selectedBatch || undefined,
  });

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex justify-end bg-[#0b2b26]/60 backdrop-blur-xs print-drawer-root"
        onClick={onClose}
      >
        <div
          className="relative w-full max-w-2xl bg-[#f9f8f4] h-full flex flex-col shadow-2xl print-drawer-panel"
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label={`${pkg.title} Itinerary`}
        >
          {/* Top Image & Action Buttons */}
          <div className="relative h-48 sm:h-56 shrink-0 bg-[#0b2b26]">
            <SafeImage
              src={pkg.image}
              alt={pkg.title}
              fallbackLabel={pkg.destination}
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(11,43,38,0.25) 0%, rgba(11,43,38,0.9) 100%)',
              }}
            />

            {/* Top-right Share / PDF / Close */}
            <div className="absolute top-4 right-4 flex items-center gap-2 no-print">
              <button
                type="button"
                onClick={handleCopyShareLink}
                title="Copy shareable package link"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 hover:bg-white text-[#0b2b26] text-xs font-semibold shadow-md cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#165a51]" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Share</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handlePrintPdf}
                title="Download / Print PDF Itinerary"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 hover:bg-white text-[#0b2b26] text-xs font-semibold shadow-md cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">PDF</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close itinerary drawer"
                className="w-8 h-8 rounded-full bg-white/90 text-[#0b2b26] hover:bg-white flex items-center justify-center shadow-md cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="absolute bottom-4 left-5 right-5 text-[#f9f8f4]">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#e06d3b] text-white tabular-nums">
                  {pkg.duration}
                </span>
                <span className="text-xs font-medium text-[#f9f8f4]/85">
                  {pkg.highlight}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold leading-snug">
                {pkg.title}
              </h2>
              <p className="hidden print:block text-xs mt-1 text-[#f9f8f4]/90">
                Curated by {siteConfig.brandName} &bull; {siteConfig.phoneDisplay} &bull; {siteConfig.email}
              </p>
            </div>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6 print-drawer-scroll">
            {/* Best Time & Visa Info Strip */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#e2dfd7] text-xs font-medium text-[#2d3b38]">
                <Sun className="w-3.5 h-3.5 text-[#e06d3b]" />
                Best Time: <strong className="text-[#0b2b26]">{pkg.bestTime}</strong>
              </span>
              {pkg.visaNote && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#e2dfd7] text-xs font-medium text-[#2d3b38]">
                  <Globe className="w-3.5 h-3.5 text-[#165a51]" />
                  <strong className="text-[#0b2b26]">{pkg.visaNote}</strong>
                </span>
              )}
            </div>

            {/* Upcoming Group Batches (if applicable) */}
            {pkg.upcomingBatches && pkg.upcomingBatches.length > 0 && (
              <div className="bg-white border border-[#e2dfd7] rounded-[12px] p-4">
                <div className="flex items-center gap-2 mb-2.5">
                  <CalendarDays className="w-4 h-4 text-[#165a51]" />
                  <h3 className="text-sm font-bold text-[#0b2b26]">
                    Upcoming 2027 Group Departures
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {pkg.upcomingBatches.map((batch) => {
                    const active = selectedBatch === batch.date;
                    return (
                      <button
                        key={batch.date}
                        type="button"
                        onClick={() => setSelectedBatch(batch.date)}
                        className={`px-3 py-2 rounded-[8px] border text-left transition-all cursor-pointer ${
                          active
                            ? 'bg-[#165a51] text-white border-[#165a51]'
                            : 'bg-[#f9f8f4] text-[#2d3b38] border-[#e2dfd7] hover:border-[#165a51]/50'
                        }`}
                      >
                        <span className="block text-xs font-bold tabular-nums">
                          {batch.date}
                        </span>
                        <span
                          className={`block text-[11px] tabular-nums ${
                            active ? 'text-white/85' : 'text-[#e06d3b] font-semibold'
                          }`}
                        >
                          {batch.seatsLeft} seats left
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Hotel Tier Selector */}
            <div className="bg-white border border-[#e2dfd7] rounded-[12px] p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-sm font-bold text-[#0b2b26]">
                    Select Hotel Tier
                  </h3>
                  <p className="text-xs text-[#61736f]">
                    Indicative per-person price updates live
                  </p>
                </div>
                <span className="text-lg font-bold text-[#165a51] tabular-nums">
                  {formatINR(currentPrice)}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {tiers.map((tier) => {
                  const active = selectedTier === tier;
                  return (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setSelectedTier(tier)}
                      className={`py-2.5 px-3 rounded-[8px] border text-center transition-all cursor-pointer ${
                        active
                          ? 'bg-[#165a51] text-white border-[#165a51] shadow-sm'
                          : 'bg-[#f9f8f4] text-[#2d3b38] border-[#e2dfd7] hover:border-[#165a51]/50'
                      }`}
                    >
                      <span className="block text-sm font-bold">{tier} Hotels</span>
                      <span
                        className={`block text-xs tabular-nums mt-0.5 ${
                          active ? 'text-white/90' : 'text-[#61736f]'
                        }`}
                      >
                        {formatINR(pkg.tierPrices[tier])}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Day-by-Day Accordion Timeline */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-base font-bold text-[#0b2b26]">
                  Day-by-Day Itinerary
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setOpenDays(
                      openDays.length === pkg.itinerary.length
                        ? [1]
                        : pkg.itinerary.map((d) => d.day)
                    )
                  }
                  className="text-xs font-semibold text-[#165a51] hover:underline cursor-pointer no-print"
                >
                  {openDays.length === pkg.itinerary.length
                    ? 'Collapse All'
                    : 'Expand All'}
                </button>
              </div>

              <div className="space-y-2.5">
                {pkg.itinerary.map((item) => {
                  const isOpen = openDays.includes(item.day);
                  return (
                    <div
                      key={item.day}
                      className="bg-white border border-[#e2dfd7] rounded-[12px] overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => toggleDay(item.day)}
                        className="w-full flex items-center justify-between gap-3 p-4 text-left cursor-pointer hover:bg-[#f9f8f4]/60 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <span className="px-2.5 py-1 rounded-full bg-[#165a51]/10 text-[#165a51] text-xs font-bold tabular-nums shrink-0">
                            Day {item.day}
                          </span>
                          <span className="text-sm font-bold text-[#0b2b26]">
                            {item.title}
                          </span>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-[#61736f] shrink-0 transition-transform no-print ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="px-4 pb-4 pt-1 border-t border-[#e2dfd7]/60 text-sm text-[#2d3b38] space-y-2">
                          <p className="leading-relaxed">{item.description}</p>
                          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-[#61736f]">
                            <span className="inline-flex items-center gap-1 font-medium text-[#165a51]">
                              <Utensils className="w-3.5 h-3.5" />
                              Meals: {item.meals}
                            </span>
                            {item.stay && (
                              <span className="font-medium">
                                &bull; Stay: {item.stay}
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Inclusions vs Exclusions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white border border-[#e2dfd7] rounded-[12px] p-4">
                <h4 className="text-sm font-bold text-[#165a51] mb-3">
                  What&apos;s Included
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-[#2d3b38]">
                  {pkg.includedDetails.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#25d366] shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-[#e2dfd7] rounded-[12px] p-4">
                <h4 className="text-sm font-bold text-[#c85626] mb-3">
                  What&apos;s Excluded
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-[#61736f]">
                  {pkg.excludedDetails.map((exc) => (
                    <li key={exc} className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-[#e06d3b] shrink-0 mt-0.5" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Sticky Bottom Action Bar */}
          <div className="shrink-0 bg-white border-t border-[#e2dfd7] px-5 py-4 flex flex-wrap items-center justify-between gap-3 no-print">
            <div>
              <span className="text-xs text-[#61736f] block">
                {selectedTier} Hotel Tier
              </span>
              <div className="flex items-baseline gap-1">
                <span className="text-xl font-bold text-[#0b2b26] tabular-nums">
                  {formatINR(currentPrice)}
                </span>
                <span className="text-xs text-[#61736f]">/ person</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setShowReserve(true)}
                className="inline-flex items-center justify-center gap-1.5 border border-[#e06d3b] text-[#e06d3b] hover:bg-[#e06d3b] hover:text-white font-semibold text-xs sm:text-sm px-3.5 py-2.5 rounded-[8px] transition-colors cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Hold Dates (₹5,000)</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('whatsapp_quote_click', {
                    packageName: pkg.title,
                    hotelTier: selectedTier,
                  })
                }
                className="inline-flex items-center justify-center gap-2 bg-[#25d366] hover:bg-[#1fb858] text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-[8px] shadow-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Quote</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {showReserve && (
        <ReserveTripModal
          pkg={pkg}
          hotelTier={selectedTier}
          onClose={() => setShowReserve(false)}
        />
      )}
    </>
  );
};
