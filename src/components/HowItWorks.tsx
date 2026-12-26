import React from 'react';
import { FileText, MessageSquareText, PlaneTakeoff } from 'lucide-react';

const steps = [
  {
    step: '01',
    title: 'Tell Us Your Vibe',
    description:
      'Share your destination, tentative dates, and group size in a 30-second inquiry or a quick WhatsApp text.',
    icon: <MessageSquareText className="w-6 h-6 text-[#e06d3b]" />,
  },
  {
    step: '02',
    title: 'Get a Custom Itinerary in 2 Hours',
    description:
      'Receive a curated day-by-day PDF with verified 3★/4★/5★ hotel options and transparent per-person pricing.',
    icon: <FileText className="w-6 h-6 text-[#e06d3b]" />,
  },
  {
    step: '03',
    title: 'Travel Stress-Free',
    description:
      'Hit the road with a dedicated trip captain, vetted local drivers, and 24/7 on-ground WhatsApp support.',
    icon: <PlaneTakeoff className="w-6 h-6 text-[#e06d3b]" />,
  },
];

export const HowItWorks: React.FC = () => {
  return (
    <section className="py-16 lg:py-20 bg-[#0b2b26] text-[#f9f8f4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#e06d3b] block mb-2">
            Simple &amp; Human
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#f9f8f4]">
            How Compass &amp; Co. Works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((item) => (
            <div
              key={item.step}
              className="rounded-[12px] bg-[#165a51]/35 border border-white/10 p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-[10px] bg-[#0b2b26] border border-white/10 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className="text-3xl font-bold text-white/20 tabular-nums font-['Plus_Jakarta_Sans']">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#f9f8f4] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#f9f8f4]/80 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
