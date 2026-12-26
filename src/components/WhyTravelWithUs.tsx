import React from 'react';
import { CalendarCheck2, IndianRupee, ShieldCheck, SlidersHorizontal } from 'lucide-react';

const pillars = [
  {
    title: '100% Customizable Plans',
    description:
      'Swap hotels, add rest days, or tweak sightseeing—every itinerary is built around your pace.',
    icon: <SlidersHorizontal className="w-5 h-5 text-[#165a51]" />,
  },
  {
    title: 'Transparent Pricing (No Hidden Fees)',
    description:
      'Itemized quotes upfront covering stays, transfers, tolls, and taxes with zero last-minute surprises.',
    icon: <IndianRupee className="w-5 h-5 text-[#165a51]" />,
  },
  {
    title: 'Verified Local Partners',
    description:
      'Personally audited boutique hotels, houseboats, and seasoned mountain/island chauffeurs.',
    icon: <ShieldCheck className="w-5 h-5 text-[#165a51]" />,
  },
  {
    title: 'Easy Rescheduling & Support',
    description:
      'Flexible date changes and real human assistance on WhatsApp whenever plans shift.',
    icon: <CalendarCheck2 className="w-5 h-5 text-[#165a51]" />,
  },
];

export const WhyTravelWithUs: React.FC = () => {
  return (
    <section className="py-14 lg:py-20 bg-[#f9f8f4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#165a51] block mb-2">
            The Compass &amp; Co. Promise
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#0b2b26]">
            Why Travel With Us
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="bg-white border border-[#e2dfd7] rounded-[12px] p-6"
            >
              <div className="w-11 h-11 rounded-[8px] bg-[#165a51]/10 flex items-center justify-center mb-4">
                {pillar.icon}
              </div>
              <h3 className="text-base font-bold text-[#0b2b26] mb-2">
                {pillar.title}
              </h3>
              <p className="text-sm text-[#61736f] leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
