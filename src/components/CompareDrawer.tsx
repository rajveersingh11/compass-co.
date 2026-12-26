import React, { useState } from 'react';
import { Check, GitCompareArrows, MessageCircle, X } from 'lucide-react';
import type { TourPackage } from '../types/travel';
import { buildWhatsAppUrl, formatINR } from '../utils/whatsapp';

interface CompareDrawerProps {
  selectedPackages: TourPackage[];
  onRemovePackage: (id: string) => void;
  onClearAll: () => void;
  onOpenItinerary: (pkg: TourPackage) => void;
}

export const CompareDrawer: React.FC<CompareDrawerProps> = ({
  selectedPackages,
  onRemovePackage,
  onClearAll,
  onOpenItinerary,
}) => {
  const [modalOpen, setModalOpen] = useState(false);

  if (selectedPackages.length === 0) return null;

  return (
    <>
      {/* Floating Shortlist Bar */}
      <div className="fixed bottom-16 md:bottom-6 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-xl bg-[#0b2b26] text-[#f9f8f4] rounded-[12px] shadow-2xl border border-[#165a51] px-4 py-3 flex items-center justify-between gap-3 no-print">
        <div className="flex items-center gap-2.5 min-w-0">
          <GitCompareArrows className="w-5 h-5 text-[#e06d3b] shrink-0" />
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-bold truncate tabular-nums">
              Compare Shortlist ({selectedPackages.length}/3)
            </p>
            <p className="text-[11px] text-[#f9f8f4]/75 truncate">
              {selectedPackages.map((p) => p.destination).join(' vs ')}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onClearAll}
            className="text-xs text-[#f9f8f4]/75 hover:text-white px-2 py-1.5 cursor-pointer"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            disabled={selectedPackages.length < 2}
            className="px-3.5 py-2 rounded-[8px] bg-[#e06d3b] hover:bg-[#c85626] disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            {selectedPackages.length < 2 ? 'Add 1 more' : 'Compare Now'}
          </button>
        </div>
      </div>

      {/* Side-by-Side Comparison Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0b2b26]/70 backdrop-blur-xs no-print"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-[#f9f8f4] border border-[#e2dfd7] rounded-[16px] shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-white border-b border-[#e2dfd7] px-6 py-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-[#0b2b26]">
                  Side-by-Side Package Comparison
                </h3>
                <p className="text-xs text-[#61736f]">
                  Compare durations, hotel tiers, and inclusions before requesting a quote
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#f9f8f4] hover:bg-[#e2dfd7]/60 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4 text-[#0b2b26]" />
              </button>
            </div>

            <div className="flex-1 overflow-auto p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {selectedPackages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="bg-white border border-[#e2dfd7] rounded-[12px] overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-36">
                        <img
                          src={pkg.image}
                          alt={pkg.title}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            onRemovePackage(pkg.id);
                            if (selectedPackages.length <= 2) setModalOpen(false);
                          }}
                          aria-label={`Remove ${pkg.title}`}
                          className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 text-[#0b2b26] flex items-center justify-center shadow cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="p-4 space-y-3">
                        <div>
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#165a51] tabular-nums">
                            {pkg.duration} &bull; {pkg.category}
                          </span>
                          <h4 className="text-base font-bold text-[#0b2b26] mt-0.5">
                            {pkg.title}
                          </h4>
                          <p className="text-xs text-[#61736f] mt-1">{pkg.highlight}</p>
                        </div>

                        <div className="bg-[#f9f8f4] rounded-[8px] p-3 space-y-1.5 text-xs">
                          <div className="flex justify-between">
                            <span className="text-[#61736f]">3★ Tier</span>
                            <span className="font-bold text-[#0b2b26] tabular-nums">
                              {formatINR(pkg.tierPrices['3★'])}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#61736f]">4★ Tier</span>
                            <span className="font-bold text-[#0b2b26] tabular-nums">
                              {formatINR(pkg.tierPrices['4★'])}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#61736f]">5★ Tier</span>
                            <span className="font-bold text-[#0b2b26] tabular-nums">
                              {formatINR(pkg.tierPrices['5★'])}
                            </span>
                          </div>
                        </div>

                        <ul className="space-y-1.5 text-xs text-[#2d3b38]">
                          {pkg.includedDetails.slice(0, 3).map((inc) => (
                            <li key={inc} className="flex items-start gap-1.5">
                              <Check className="w-3.5 h-3.5 text-[#25d366] shrink-0 mt-0.5" />
                              <span>{inc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="p-4 pt-0 space-y-2">
                      <button
                        type="button"
                        onClick={() => {
                          setModalOpen(false);
                          onOpenItinerary(pkg);
                        }}
                        className="w-full py-2 rounded-[8px] border border-[#165a51] text-[#165a51] hover:bg-[#165a51] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                      >
                        View Full Itinerary
                      </button>
                      <a
                        href={buildWhatsAppUrl({
                          packageName: pkg.title,
                          duration: pkg.duration,
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-[8px] bg-[#25d366] hover:bg-[#1fb858] text-white text-xs font-semibold transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp Quote</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
