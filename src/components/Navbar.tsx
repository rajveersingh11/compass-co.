import React, { useState } from 'react';
import { Compass, Menu, Phone, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import type { PackageCategory, TravelVibeId } from '../types/travel';

interface NavbarProps {
  onSelectCategory: (cat: PackageCategory) => void;
  onSelectVibe: (vibe: TravelVibeId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onSelectCategory, onSelectVibe }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (
    targetId: string,
    opts?: { category?: PackageCategory; vibe?: TravelVibeId }
  ) => {
    if (opts?.category) onSelectCategory(opts.category);
    if (opts?.vibe) onSelectVibe(opts.vibe);
    setMobileOpen(false);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#f9f8f4]/95 backdrop-blur-md border-b border-[#e2dfd7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a
          href="#"
          className="flex items-center gap-2.5 text-[#0b2b26] shrink-0 group"
        >
          <span className="w-9 h-9 rounded-[8px] bg-[#165a51] text-[#f9f8f4] flex items-center justify-center shadow-sm group-hover:bg-[#0b2b26] transition-colors">
            <Compass className="w-5 h-5" />
          </span>
          <div className="leading-tight">
            <span className="font-bold text-lg tracking-tight block font-['Plus_Jakarta_Sans']">
              {siteConfig.brandName}
            </span>
            <span className="text-[10px] uppercase tracking-widest text-[#61736f] font-medium hidden sm:block">
              Handcrafted Holidays
            </span>
          </div>
        </a>

        {/* Center Nav Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#2d3b38]">
          <button
            type="button"
            onClick={() => handleNavClick('destinations')}
            className="hover:text-[#165a51] transition-colors cursor-pointer"
          >
            Destinations
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('packages', { category: 'domestic', vibe: 'all' })}
            className="hover:text-[#165a51] transition-colors cursor-pointer"
          >
            Domestic
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('packages', { category: 'international', vibe: 'all' })}
            className="hover:text-[#165a51] transition-colors cursor-pointer"
          >
            International
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('packages', { vibe: 'honeymoon' })}
            className="hover:text-[#165a51] transition-colors cursor-pointer"
          >
            Honeymoon
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('packages', { vibe: 'group' })}
            className="hover:text-[#165a51] transition-colors cursor-pointer"
          >
            Group Trips
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('reviews')}
            className="hover:text-[#165a51] transition-colors cursor-pointer"
          >
            Reviews
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <a
            href={`tel:+${siteConfig.phoneRaw}`}
            className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-[#2d3b38] hover:text-[#165a51] transition-colors px-2 py-1.5"
            aria-label={`Call ${siteConfig.phoneDisplay}`}
          >
            <Phone className="w-4 h-4 text-[#165a51]" />
            <span className="tabular-nums hidden md:inline">{siteConfig.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => handleNavClick('custom-inquiry')}
            className="bg-[#e06d3b] hover:bg-[#c85626] text-white text-sm font-semibold px-4 py-2.5 rounded-[8px] shadow-sm transition-colors cursor-pointer"
          >
            Plan My Trip
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-[8px] text-[#2d3b38] hover:bg-[#e2dfd7]/50 transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#f9f8f4] border-t border-[#e2dfd7] px-4 py-4 space-y-2">
          <button
            type="button"
            onClick={() => handleNavClick('destinations')}
            className="block w-full text-left px-3 py-2 rounded-[8px] text-sm font-medium hover:bg-white"
          >
            Destinations
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('packages', { category: 'domestic', vibe: 'all' })}
            className="block w-full text-left px-3 py-2 rounded-[8px] text-sm font-medium hover:bg-white"
          >
            Domestic
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('packages', { category: 'international', vibe: 'all' })}
            className="block w-full text-left px-3 py-2 rounded-[8px] text-sm font-medium hover:bg-white"
          >
            International
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('packages', { vibe: 'honeymoon' })}
            className="block w-full text-left px-3 py-2 rounded-[8px] text-sm font-medium hover:bg-white"
          >
            Honeymoon
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('packages', { vibe: 'group' })}
            className="block w-full text-left px-3 py-2 rounded-[8px] text-sm font-medium hover:bg-white"
          >
            Group Trips
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('reviews')}
            className="block w-full text-left px-3 py-2 rounded-[8px] text-sm font-medium hover:bg-white"
          >
            Reviews
          </button>
        </div>
      )}
    </header>
  );
};
