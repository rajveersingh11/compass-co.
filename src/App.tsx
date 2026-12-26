import { useEffect, useState } from 'react';
import { AdminLeadsModal } from './components/AdminLeadsModal';
import { CompareDrawer } from './components/CompareDrawer';
import { CustomInquiryBanner } from './components/CustomInquiryBanner';
import { DestinationsMasonry } from './components/DestinationsMasonry';
import { FaqSection } from './components/FaqSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HowItWorks } from './components/HowItWorks';
import { ItineraryDrawer } from './components/ItineraryDrawer';
import { MobileBottomBar } from './components/MobileBottomBar';
import { Navbar } from './components/Navbar';
import { PackagesGrid } from './components/PackagesGrid';
import { TopTrustStrip } from './components/TopTrustStrip';
import { TravelerReviews } from './components/TravelerReviews';
import { VibeStrip } from './components/VibeStrip';
import { WhyTravelWithUs } from './components/WhyTravelWithUs';
import { tourPackages } from './data/packages';
import type { PackageCategory, TourPackage, TravelVibeId } from './types/travel';

export function App() {
  const [activeCategory, setActiveCategory] = useState<PackageCategory | 'all'>('all');
  const [selectedVibe, setSelectedVibe] = useState<TravelVibeId>('all');
  const [activePackage, setActivePackage] = useState<TourPackage | null>(null);
  const [comparedIds, setComparedIds] = useState<string[]>([]);
  const [adminOpen, setAdminOpen] = useState(false);
  const [prefilledDest, setPrefilledDest] = useState<string>('');
  const [prefilledMonth, setPrefilledMonth] = useState<string>('');

  // Open package drawer if URL has ?package=<id> or admin if ?admin=1
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const pkgId = params.get('package');
    if (pkgId) {
      const found = tourPackages.find((p) => p.id === pkgId);
      if (found) setActivePackage(found);
    }
    if (params.get('admin') === '1') {
      setAdminOpen(true);
    }
  }, []);

  const handleOpenPackage = (pkg: TourPackage) => {
    setActivePackage(pkg);
    const url = new URL(window.location.href);
    url.searchParams.set('package', pkg.id);
    window.history.replaceState({}, '', url.toString());
  };

  const handleClosePackage = () => {
    setActivePackage(null);
    const url = new URL(window.location.href);
    url.searchParams.delete('package');
    window.history.replaceState({}, '', url.toString());
  };

  const handleToggleCompare = (pkg: TourPackage) => {
    setComparedIds((prev) => {
      if (prev.includes(pkg.id)) {
        return prev.filter((id) => id !== pkg.id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), pkg.id];
      }
      return [...prev, pkg.id];
    });
  };

  const comparedPackages = tourPackages.filter((p) =>
    comparedIds.includes(p.id)
  );

  const handleSelectVibe = (vibe: TravelVibeId) => {
    setSelectedVibe(vibe);
    const el = document.getElementById('packages');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDestinationInquiry = (destinationName: string) => {
    setPrefilledDest(destinationName);
    const el = document.getElementById('custom-inquiry');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleHeroPrefill = (destination: string, month: string) => {
    setPrefilledDest(destination);
    setPrefilledMonth(month);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f9f8f4] text-[#2d3b38]">
      <div className="no-print">
        <TopTrustStrip />
        <Navbar
          onSelectCategory={(cat) => setActiveCategory(cat)}
          onSelectVibe={(vibe) => setSelectedVibe(vibe)}
        />

        <main className="flex-1">
          <HeroSection onPrefillInquiry={handleHeroPrefill} />

          <VibeStrip
            selectedVibe={selectedVibe}
            onSelectVibe={handleSelectVibe}
          />

          <PackagesGrid
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            selectedVibe={selectedVibe}
            onResetFilters={() => {
              setActiveCategory('all');
              setSelectedVibe('all');
            }}
            onViewItinerary={handleOpenPackage}
            comparedIds={comparedIds}
            onToggleCompare={handleToggleCompare}
          />

          <DestinationsMasonry onSelectDestination={handleDestinationInquiry} />

          <HowItWorks />

          <WhyTravelWithUs />

          <TravelerReviews />

          <FaqSection />

          <CustomInquiryBanner
            prefilledDestination={prefilledDest}
            prefilledMonth={prefilledMonth}
          />
        </main>

        <Footer
          onSelectDestination={handleDestinationInquiry}
          onOpenAdminLeads={() => setAdminOpen(true)}
        />
      </div>

      <ItineraryDrawer
        pkg={activePackage}
        onClose={handleClosePackage}
      />

      <CompareDrawer
        selectedPackages={comparedPackages}
        onRemovePackage={(id) =>
          setComparedIds((prev) => prev.filter((item) => item !== id))
        }
        onClearAll={() => setComparedIds([])}
        onOpenItinerary={handleOpenPackage}
      />

      <AdminLeadsModal
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
      />

      <div className="no-print">
        <FloatingWhatsApp />
        <MobileBottomBar />
      </div>
    </div>
  );
}

export default App;
