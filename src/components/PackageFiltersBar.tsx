import React from 'react';
import { ArrowUpDown, Search, SlidersHorizontal, X } from 'lucide-react';

export type DurationFilter = 'all' | 'short' | 'long';
export type BudgetFilter = 'all' | 'under25' | 'under40';
export type SortOption = 'recommended' | 'price_asc' | 'price_desc';

interface PackageFiltersBarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  durationFilter: DurationFilter;
  onDurationChange: (d: DurationFilter) => void;
  budgetFilter: BudgetFilter;
  onBudgetChange: (b: BudgetFilter) => void;
  sortBy: SortOption;
  onSortChange: (s: SortOption) => void;
  hasActiveFilters: boolean;
  onResetAll: () => void;
}

export const PackageFiltersBar: React.FC<PackageFiltersBarProps> = ({
  searchQuery,
  onSearchChange,
  durationFilter,
  onDurationChange,
  budgetFilter,
  onBudgetChange,
  sortBy,
  onSortChange,
  hasActiveFilters,
  onResetAll,
}) => {
  return (
    <div className="bg-white border border-[#e2dfd7] rounded-[12px] p-3.5 sm:p-4 mb-7 space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        {/* Search */}
        <div className="md:col-span-5 relative">
          <Search className="w-4 h-4 text-[#61736f] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search destination, city, or highlight (e.g. Gulmarg, Ubud)..."
            className="w-full bg-[#f9f8f4] border border-[#e2dfd7] rounded-[8px] pl-10 pr-8 py-2 text-sm text-[#2d3b38] focus:outline-none focus:border-[#165a51]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#61736f] hover:text-[#0b2b26] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Duration Pills */}
        <div className="md:col-span-4 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#61736f] mr-1 shrink-0">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Duration:
          </span>
          {(
            [
              { id: 'all', label: 'Any' },
              { id: 'short', label: '4–5N' },
              { id: 'long', label: '6N+' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onDurationChange(opt.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer tabular-nums ${
                durationFilter === opt.id
                  ? 'bg-[#165a51] text-white'
                  : 'bg-[#f9f8f4] text-[#2d3b38] border border-[#e2dfd7] hover:border-[#165a51]/50'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Sort */}
        <div className="md:col-span-3 flex items-center gap-2">
          <ArrowUpDown className="w-4 h-4 text-[#61736f] shrink-0" />
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            aria-label="Sort packages"
            className="w-full bg-[#f9f8f4] border border-[#e2dfd7] rounded-[8px] px-3 py-2 text-xs sm:text-sm font-medium text-[#2d3b38] focus:outline-none focus:border-[#165a51]"
          >
            <option value="recommended">Sort: Recommended</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Budget Pills + Clear */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#e2dfd7]/60">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-xs font-semibold text-[#61736f] mr-1">
            Max Budget:
          </span>
          {(
            [
              { id: 'all', label: 'All Budgets' },
              { id: 'under25', label: 'Under ₹25,000' },
              { id: 'under40', label: 'Under ₹40,000' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onBudgetChange(opt.id)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer tabular-nums ${
                budgetFilter === opt.id
                  ? 'bg-[#e06d3b] text-white'
                  : 'bg-[#f9f8f4] text-[#2d3b38] border border-[#e2dfd7] hover:border-[#e06d3b]/50'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetAll}
            className="text-xs font-semibold text-[#165a51] hover:underline cursor-pointer"
          >
            Reset all filters
          </button>
        )}
      </div>
    </div>
  );
};
