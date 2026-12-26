import React from 'react';
import { Compass, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const MobileBottomBar: React.FC = () => {
  const scrollToPackages = () => {
    const el = document.getElementById('packages');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#e2dfd7] shadow-[0_-4px_20px_rgba(11,43,38,0.08)] px-3 py-2 grid grid-cols-3 gap-2">
      <button
        type="button"
        onClick={scrollToPackages}
        className="flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-[8px] text-[#0b2b26] hover:bg-[#f9f8f4] text-xs font-semibold cursor-pointer"
      >
        <Compass className="w-4 h-4 text-[#165a51]" />
        <span>Explore</span>
      </button>

      <a
        href={`tel:+${siteConfig.phoneRaw}`}
        className="flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-[8px] text-[#0b2b26] hover:bg-[#f9f8f4] text-xs font-semibold"
      >
        <Phone className="w-4 h-4 text-[#e06d3b]" />
        <span>Call Us</span>
      </a>

      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-[8px] bg-[#25d366] text-white text-xs font-semibold"
      >
        <MessageCircle className="w-4 h-4" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
};
