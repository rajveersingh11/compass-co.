import React from 'react';
import { Compass, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface FooterProps {
  onSelectDestination: (dest: string) => void;
  onOpenAdminLeads: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectDestination,
  onOpenAdminLeads,
}) => {
  return (
    <footer className="bg-[#0b2b26] text-[#f9f8f4] pt-14 pb-24 md:pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10">
          {/* Column 1: Brand Blurb & Socials */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-9 h-9 rounded-[8px] bg-[#165a51] text-[#f9f8f4] flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </span>
              <span className="font-bold text-lg font-['Plus_Jakarta_Sans']">
                {siteConfig.brandName}
              </span>
            </div>
            <p className="text-sm text-[#f9f8f4]/75 leading-relaxed mb-5">
              Curated domestic and international holidays designed around your pace—with verified stays, transparent pricing, and 24/7 WhatsApp trip captains.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-[8px] bg-white/10 hover:bg-[#25d366] flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label="Email"
                className="w-9 h-9 rounded-[8px] bg-white/10 hover:bg-[#165a51] flex items-center justify-center transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="#custom-inquiry"
                aria-label="Instagram"
                className="w-9 h-9 rounded-[8px] bg-white/10 hover:bg-[#e06d3b] flex items-center justify-center transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Top Domestic Tours */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#f9f8f4] mb-4">
              Top Domestic Tours
            </h3>
            <ul className="space-y-2.5 text-sm text-[#f9f8f4]/75">
              {siteConfig.domesticDestinations.map((dest) => (
                <li key={dest}>
                  <button
                    type="button"
                    onClick={() => onSelectDestination(dest)}
                    className="hover:text-[#e06d3b] transition-colors cursor-pointer"
                  >
                    {dest} Holiday Packages
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Top International Tours */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#f9f8f4] mb-4">
              Top International Tours
            </h3>
            <ul className="space-y-2.5 text-sm text-[#f9f8f4]/75">
              {siteConfig.internationalDestinations.map((dest) => (
                <li key={dest}>
                  <button
                    type="button"
                    onClick={() => onSelectDestination(dest)}
                    className="hover:text-[#e06d3b] transition-colors cursor-pointer"
                  >
                    {dest} Tour Packages
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Office & 24/7 Support */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#f9f8f4] mb-4">
              24/7 Support &amp; Office
            </h3>
            <ul className="space-y-3 text-sm text-[#f9f8f4]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#e06d3b] shrink-0 mt-0.5" />
                <span>{siteConfig.officeAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#e06d3b] shrink-0" />
                <a
                  href={`tel:+${siteConfig.phoneRaw}`}
                  className="hover:text-white tabular-nums font-medium"
                >
                  {siteConfig.phoneDisplay} (24/7 Emergency)
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25d366] hover:bg-[#1fb858] text-white text-xs font-semibold px-4 py-2.5 rounded-[8px] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Trip Desk</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#f9f8f4]/60">
          <p>&copy; {new Date().getFullYear()} {siteConfig.brandName} All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Handcrafted Domestic &amp; International Holidays</span>
            <button
              type="button"
              onClick={onOpenAdminLeads}
              className="text-[#f9f8f4]/50 hover:text-[#e06d3b] underline cursor-pointer"
            >
              Team Leads Desk
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
