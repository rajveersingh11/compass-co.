import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'Are flights included in the package prices shown?',
    a: 'Displayed starting prices cover hotels, daily meals as listed, private cab transfers, and sightseeing—so you can compare land packages transparently without fluctuating airfare. We gladly add flights from your departure city (Delhi, Mumbai, Bengaluru, etc.) in your custom quote.',
  },
  {
    q: 'Can I customize the hotel tier or add extra nights?',
    a: 'Yes, 100%. You can preview 3★, 4★, and 5★ hotel pricing inside any itinerary drawer, and our trip planners can swap resorts, add rest days, or combine destinations before you confirm.',
  },
  {
    q: 'Do you handle visas for Bali, Dubai, Vietnam, and Thailand?',
    a: 'Yes. UAE Tourist Visas are included in our Dubai packages, Vietnam E-Visa assistance is handled end-to-end, and we guide you on Bali Visa-on-Arrival and Thailand entry requirements.',
  },
  {
    q: 'What is your cancellation and rescheduling policy?',
    a: 'Most land packages offer free date rescheduling up to 21 days before departure (subject to hotel/airline partner terms). Your ₹5,000 date-hold token is 100% refundable if your preferred hotel tier is unavailable.',
  },
];

export const FaqSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-14 lg:py-18 bg-white border-t border-[#e2dfd7]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#165a51] block mb-2">
            Common Questions
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0b2b26]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="bg-[#f9f8f4] border border-[#e2dfd7] rounded-[12px] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-[#0b2b26]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#165a51] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-sm text-[#2d3b38] leading-relaxed border-t border-[#e2dfd7]/60 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
