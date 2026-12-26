import React, { useMemo, useState } from 'react';
import { tourPackages } from '../data/packages';
import type { PackageCategory, TourPackage, TravelVibeId } from '../types/travel';
import { PackageCard } from './PackageCard';
import {
  PackageFiltersBar,
  type BudgetFilter,
  type DurationFilter,
  type SortOption,
} from './PackageFiltersBar';

interface PackagesGridProps {
  activeCategory: PackageCategory | 'all';
  onCategoryChange: (category: PackageCategory | 'all') => void;
  selectedVibe: TravelVibeId;
  onResetFilters: () => void;
  onViewItinerary: (pkg: TourPackage) => void;
  comparedIds: string[];
  onToggleCompare: (pkg: TourPackage) => void;
}

function getNightsCount(duration: string): number {
  const match = duration.match(/(\d+)\s*N/i);
  return match ? parseInt(match[1], 10) : 5;
}

export const PackagesGrid: React.FC<PackagesGridProps> = ({
  activeCategory,
  onCategoryChange,
  selectedVibe,
  onResetFilters,
  onViewItinerary,
  comparedIds,
  onToggleCompare,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [durationFilter, setDurationFilter] = useState<DurationFilter>('all');
  const [budgetFilter, setBudgetFilter] = useState<BudgetFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('recommended');

  const hasActiveFilters =
    activeCategory !== 'all' ||
    selectedVibe !== 'all' ||
    searchQuery.trim() !== '' ||
    durationFilter !== 'all' ||
    budgetFilter !== 'all' ||
    sortBy !== 'recommended';

  const handleResetAll = () => {
    setSearchQuery('');
    setDurationFilter('all');
    setBudgetFilter('all');
    setSortBy('recommended');
    onResetFilters();
  };

  const filteredPackages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = tourPackages.filter((pkg) => {
      const matchesCategory =
        activeCategory === 'all' || pkg.category === activeCategory;
      const matchesVibe =
        selectedVibe === 'all' || pkg.vibes.includes(selectedVibe);
      const matchesSearch =
        !q ||
        pkg.title.toLowerCase().includes(q) ||
        pkg.destination.toLowerCase().includes(q) ||
        pkg.highlight.toLowerCase().includes(q);

      const nights = getNightsCount(pkg.duration);
      const matchesDuration =
        durationFilter === 'all' ||
        (durationFilter === 'short' && nights <= 5) ||
        (durationFilter === 'long' && nights >= 6);

      const matchesBudget =
        budgetFilter === 'all' ||
        (budgetFilter === 'under25' && pkg.startingPrice <= 25000) ||
        (budgetFilter === 'under40' && pkg.startingPrice <= 40000);

      return (
        matchesCategory &&
        matchesVibe &&
        matchesSearch &&
        matchesDuration &&
        matchesBudget
      );
    });

    if (sortBy === 'price_asc') {
      return [...list].sort((a, b) => a.startingPrice - b.startingPrice);
    }
    if (sortBy === 'price_desc') {
      return [...list].sort((a, b) => b.startingPrice - a.startingPrice);
    }
    return list;
  }, [
    activeCategory,
    selectedVibe,
    searchQuery,
    durationFilter,
    budgetFilter,
    sortBy,
  ]);

  return (
    <section id="packages" className="py-14 lg:py-20 bg-[#f9f8f4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Domestic / International Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#165a51] block mb-2">
              Curated For 2027
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#0b2b26]">
              Trending Tour Packages
            </h2>
          </div>

          <div className="inline-flex p-1 bg-white border border-[#e2dfd7] rounded-[8px] self-start">
            <button
              type="button"
              onClick={() => onCategoryChange('all')}
              className={`px-4 py-2 rounded-[6px] text-sm font-semibold transition-colors cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-[#165a51] text-white'
                  : 'text-[#2d3b38] hover:text-[#165a51]'
              }`}
            >
              All ({tourPackages.length})
            </button>
            <button
              type="button"
              onClick={() => onCategoryChange('domestic')}
              className={`px-4 py-2 rounded-[6px] text-sm font-semibold transition-colors cursor-pointer ${
                activeCategory === 'domestic'
                  ? 'bg-[#165a51] text-white'
                  : 'text-[#2d3b38] hover:text-[#165a51]'
              }`}
            >
              Domestic (India)
            </button>
            <button
              type="button"
              onClick={() => onCategoryChange('international')}
              className={`px-4 py-2 rounded-[6px] text-sm font-semibold transition-colors cursor-pointer ${
                activeCategory === 'international'
                  ? 'bg-[#165a51] text-white'
                  : 'text-[#2d3b38] hover:text-[#165a51]'
              }`}
            >
              International
            </button>
          </div>
        </div>

        {/* Phase 2 Smart Discovery Filter Bar */}
        <PackageFiltersBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          durationFilter={durationFilter}
          onDurationChange={setDurationFilter}
          budgetFilter={budgetFilter}
          onBudgetChange={setBudgetFilter}
          sortBy={sortBy}
          onSortChange={setSortBy}
          hasActiveFilters={hasActiveFilters}
          onResetAll={handleResetAll}
        />

        {/* Grid on Desktop / Horizontal Scroll on Mobile */}
        {filteredPackages.length > 0 ? (
          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-2">
            {filteredPackages.map((pkg) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                onViewItinerary={onViewItinerary}
                isCompared={comparedIds.includes(pkg.id)}
                onToggleCompare={onToggleCompare}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white border border-[#e2dfd7] rounded-[12px] p-10 text-center">
            <p className="text-base font-medium text-[#2d3b38] mb-3">
              No packages match your current search or budget filters.
            </p>
            <button
              type="button"
              onClick={handleResetAll}
              className="px-5 py-2.5 rounded-[8px] bg-[#165a51] text-white text-sm font-semibold hover:bg-[#0b2b26] transition-colors cursor-pointer"
            >
              Show All Packages
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
