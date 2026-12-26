import React, { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { submitLead } from '../services/leadsService';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface CustomInquiryBannerProps {
  prefilledDestination?: string;
  prefilledMonth?: string;
}

export const CustomInquiryBanner: React.FC<CustomInquiryBannerProps> = ({
  prefilledDestination,
  prefilledMonth,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [destination, setDestination] = useState(prefilledDestination || '');
  const [month, setMonth] = useState(prefilledMonth || siteConfig.travelMonths[2]);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (prefilledDestination) {
      setDestination(prefilledDestination);
    }
  }, [prefilledDestination]);

  useEffect(() => {
    if (prefilledMonth) {
      setMonth(prefilledMonth);
    }
  }, [prefilledMonth]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !destination.trim()) {
      setError('Please fill in your name, WhatsApp/phone number, and destination.');
      return;
    }
    setError('');
    submitLead({
      name,
      phone,
      destination,
      month,
      source: 'Custom Inquiry Form',
    });
    setSubmitted(true);
  };

  const directWhatsAppUrl = buildWhatsAppUrl({
    customMessage: name
      ? `Hi Compass & Co.! I'm ${name} (${phone}). I'd like a custom itinerary for ${destination || 'an upcoming trip'} in ${month}.`
      : `Hi Compass & Co.! I want to build a custom trip itinerary from scratch.`,
  });

  return (
    <section id="custom-inquiry" className="py-16 lg:py-20 bg-[#f9f8f4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0b2b26] rounded-[16px] overflow-hidden shadow-xl border border-[#165a51]/40 grid grid-cols-1 lg:grid-cols-2">
          {/* Left 50% */}
          <div className="p-8 sm:p-12 flex flex-col justify-center text-[#f9f8f4]">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#e06d3b] mb-3">
              Bespoke Trip Planning
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold leading-tight mb-4">
              Don&apos;t See Your Exact Route? We&apos;ll Build It From Scratch.
            </h2>
            <p className="text-sm sm:text-base text-[#f9f8f4]/80 leading-relaxed mb-8 max-w-md">
              Tell us where you want to go and when. Our destination specialists will send a custom day-by-day itinerary with transparent pricing within 2 hours.
            </p>
            <div>
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#25d366] hover:bg-[#1fb858] text-white font-semibold text-sm px-6 py-3.5 rounded-[8px] shadow-md transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Chat Directly on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right 50% — Clean 4-field form ONLY */}
          <div className="bg-white p-8 sm:p-12">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-8">
                <div className="w-14 h-14 rounded-full bg-[#165a51]/10 text-[#165a51] flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-[#0b2b26] mb-2">
                  Request Received, {name}!
                </h3>
                <p className="text-sm text-[#61736f] max-w-sm mb-6">
                  Our specialist is crafting your <strong className="text-[#2d3b38]">{destination}</strong> itinerary for <strong className="text-[#2d3b38]">{month}</strong> and will reach out on <strong className="text-[#2d3b38] tabular-nums">{phone}</strong> within 2 hours.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#25d366] hover:bg-[#1fb858] text-white text-sm font-semibold px-5 py-2.5 rounded-[8px] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send on WhatsApp Now</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setPhone('');
                    }}
                    className="text-sm font-medium text-[#165a51] hover:underline px-3 py-2 cursor-pointer"
                  >
                    Submit another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-xl font-bold text-[#0b2b26] mb-1">
                  Get Your Free Custom Itinerary
                </h3>
                <p className="text-xs text-[#61736f] mb-4">
                  Zero spam. Direct quote from a senior travel planner.
                </p>

                {error && (
                  <p className="text-xs font-medium text-[#c85626] bg-[#e06d3b]/10 border border-[#e06d3b]/30 rounded-[8px] px-3 py-2">
                    {error}
                  </p>
                )}

                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-semibold text-[#2d3b38] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    placeholder="e.g. Rohan Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#f9f8f4] border border-[#e2dfd7] rounded-[8px] px-3.5 py-2.5 text-sm text-[#2d3b38] focus:outline-none focus:border-[#165a51]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-phone"
                    className="block text-xs font-semibold text-[#2d3b38] mb-1.5"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="inquiry-phone"
                    type="tel"
                    required
                    placeholder="e.g. +91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#f9f8f4] border border-[#e2dfd7] rounded-[8px] px-3.5 py-2.5 text-sm text-[#2d3b38] tabular-nums focus:outline-none focus:border-[#165a51]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-destination"
                    className="block text-xs font-semibold text-[#2d3b38] mb-1.5"
                  >
                    Destination
                  </label>
                  <input
                    id="inquiry-destination"
                    type="text"
                    required
                    placeholder="e.g. Kashmir, Bali, Vietnam, Kerala..."
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full bg-[#f9f8f4] border border-[#e2dfd7] rounded-[8px] px-3.5 py-2.5 text-sm text-[#2d3b38] focus:outline-none focus:border-[#165a51]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-month"
                    className="block text-xs font-semibold text-[#2d3b38] mb-1.5"
                  >
                    Travel Month
                  </label>
                  <select
                    id="inquiry-month"
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    className="w-full bg-[#f9f8f4] border border-[#e2dfd7] rounded-[8px] px-3.5 py-2.5 text-sm text-[#2d3b38] focus:outline-none focus:border-[#165a51]"
                  >
                    {siteConfig.travelMonths.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#e06d3b] hover:bg-[#c85626] text-white font-semibold text-sm py-3 px-5 rounded-[8px] shadow-sm transition-colors cursor-pointer mt-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Request Custom Itinerary</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
