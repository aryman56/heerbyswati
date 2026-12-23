import { ChevronDown, Search } from 'lucide-react';
import { CATEGORIES } from '@/data/products';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name';

export interface ProductFiltersProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortOption: SortOption;
  onSortChange: (option: SortOption) => void;
  resultCount: number;
}

const SORT_LABELS: Record<SortOption, string> = {
  featured: 'Featured',
  'price-asc': 'Price: Low to High',
  'price-desc': 'Price: High to Low',
  name: 'Name: A to Z',
};

export default function ProductFilters({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  sortOption,
  onSortChange,
  resultCount,
}: ProductFiltersProps) {
  const categories = ['All Products', ...CATEGORIES];

  return (
    <div className="flex w-full min-w-0 flex-col gap-5">
      <div className="flex w-full flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => onCategoryChange(category)}
            aria-pressed={activeCategory === category}
            className={`whitespace-nowrap border px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.14em] transition-colors duration-300 sm:text-[11px] ${
              activeCategory === category
                ? 'border-gold bg-gold text-white'
                : 'border-espresso/15 bg-transparent text-espresso hover:border-gold hover:text-gold'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="flex w-full min-w-0 flex-col gap-3 border-t border-espresso/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative w-full min-w-0 sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-warmgrey" />
          <span className="sr-only">Search products</span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search sarees, kurtis, lehengas…"
            className="h-10 w-full border border-espresso/15 bg-white pl-10 pr-3 text-sm text-espresso outline-none placeholder:text-warmgrey/70 focus:border-gold"
          />
        </label>

        <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-end">
          <p className="text-[11px] uppercase tracking-[0.16em] text-warmgrey">
            {resultCount} {resultCount === 1 ? 'piece' : 'pieces'}
          </p>
          <label className="relative">
            <span className="sr-only">Sort</span>
            <select
              value={sortOption}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="h-10 cursor-pointer appearance-none border border-espresso/15 bg-white pl-3 pr-8 text-[11px] uppercase tracking-[0.12em] text-espresso outline-none focus:border-gold"
            >
              {(Object.keys(SORT_LABELS) as SortOption[]).map((option) => (
                <option key={option} value={option}>
                  {SORT_LABELS[option]}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-warmgrey" />
          </label>
        </div>
      </div>
    </div>
  );
}
