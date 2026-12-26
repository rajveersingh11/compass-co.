import React, { useEffect, useState } from 'react';
import { CheckCircle2, Lock, MessageCircle, QrCode, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { submitLead } from '../services/leadsService';
import type { HotelTier, TourPackage } from '../types/travel';
import { buildWhatsAppUrl, formatINR } from '../utils/whatsapp';

interface ReserveTripModalProps {
  pkg: TourPackage | null;
  hotelTier: HotelTier;
  onClose: () => void;
}

export const ReserveTripModal: React.FC<ReserveTripModalProps> = ({
  pkg,
  hotelTier,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [month, setMonth] = useState(siteConfig.travelMonths[2]);
  const [travelers, setTravelers] = useState(2);
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  useEffect(() => {
    if (!pkg) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [pkg, onClose]);

  if (!pkg) return null;

  const holdAmount = 5000;
  const totalEstimate = pkg.tierPrices[hotelTier] * travelers;

  const handleConfirmHold = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    const ref = `CC-${Math.floor(1000 + Math.random() * 9000)}`;
    submitLead({
      name,
      phone,
      destination: pkg.destination,
      month,
      source: 'Token Hold Request',
      notes: `${pkg.title} • ${hotelTier} • ${travelers} Travelers • Hold Ref ${ref}`,
    });
    setBookingRef(ref);
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[#0b2b26]/75 backdrop-blur-xs no-print"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#e2dfd7] rounded-[16px] shadow-2xl w-full max-w-md overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#0b2b26] text-[#f9f8f4] px-6 py-4 flex items-center justify-between">
          <div>
            <span className="text-[11px] uppercase tracking-wider font-semibold text-[#e06d3b] block">
              100% Refundable Hold
            </span>
            <h3 className="text-lg font-bold">Hold Dates for {pkg.destination}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {bookingRef ? (
            <div className="text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#25d366]/15 text-[#165a51] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#61736f]">
                  Hold Reference
                </p>
                <p className="text-2xl font-bold text-[#0b2b26] tabular-nums">
                  {bookingRef}
                </p>
              </div>
              <div className="bg-[#f9f8f4] border border-[#e2dfd7] rounded-[12px] p-4 flex flex-col items-center gap-2">
                <QrCode className="w-20 h-20 text-[#0b2b26]" />
                <p className="text-xs text-[#2d3b38] font-medium">
                  Scan or pay <strong className="tabular-nums">{formatINR(holdAmount)}</strong> via UPI to <strong className="text-[#165a51]">compassandco@upi</strong>
                </p>
                <p className="text-[11px] text-[#61736f]">
                  Your request is logged. Share your reference on WhatsApp to lock hotel availability.
                </p>
              </div>
              <a
                href={buildWhatsAppUrl({
                  customMessage: `Hi Compass & Co.! I've generated Hold Ref ${bookingRef} for ${pkg.title} (${hotelTier}, ${travelers} travelers in ${month}). Sharing my ${formatINR(holdAmount)} token hold details!`,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#25d366] hover:bg-[#1fb858] text-white font-semibold text-sm py-3 rounded-[8px] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Confirm Hold on WhatsApp</span>
              </a>
            </div>
          ) : (
            <form onSubmit={handleConfirmHold} className="space-y-4">
              <div className="bg-[#f9f8f4] border border-[#e2dfd7] rounded-[10px] p-3.5 text-xs space-y-1">
                <p className="font-bold text-[#0b2b26]">{pkg.title}</p>
                <p className="text-[#61736f] tabular-nums">
                  {pkg.duration} &bull; {hotelTier} Hotels &bull; Est. Total ({travelers} pax):{' '}
                  <strong className="text-[#0b2b26]">{formatINR(totalEstimate)}</strong>
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2d3b38] mb-1">
                  Lead Traveler Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full bg-[#f9f8f4] border border-[#e2dfd7] rounded-[8px] px-3 py-2 text-sm focus:outline-none focus:border-[#165a51]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2d3b38] mb-1">
                  WhatsApp Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full bg-[#f9f8f4] border border-[#e2dfd7] rounded-[8px] px-3 py-2 text-sm tabular-nums focus:outline-none focus:border-[#165a51]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#2d3b38] mb-1">
                    Travel Month
                  </label>
                  <select
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    className="w-full bg-[#f9f8f4] border border-[#e2dfd7] rounded-[8px] px-2.5 py-2 text-sm focus:outline-none focus:border-[#165a51]"
                  >
                    {siteConfig.travelMonths.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2d3b38] mb-1">
                    Travelers
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={travelers}
                    onChange={(e) =>
                      setTravelers(Math.max(1, parseInt(e.target.value || '1', 10)))
                    }
                    className="w-full bg-[#f9f8f4] border border-[#e2dfd7] rounded-[8px] px-3 py-2 text-sm tabular-nums focus:outline-none focus:border-[#165a51]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#e06d3b] hover:bg-[#c85626] text-white font-semibold text-sm py-3 rounded-[8px] transition-colors cursor-pointer"
              >
                <Lock className="w-4 h-4" />
                <span>Generate {formatINR(holdAmount)} UPI Hold Ref</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
