import { SearchX } from 'lucide-react';
import ProductCard from '@/components/products/ProductCard';
import type { Product } from '@/types/product';

interface ProductGridProps {
  products: Product[];
  onClearFilters: () => void;
}

export default function ProductGrid({ products, onClearFilters }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center py-24 text-center">
        <SearchX className="h-10 w-10 text-gold" strokeWidth={1.25} />
        <h3 className="mt-6 font-serif text-2xl text-espresso">
          No pieces found
        </h3>
        <p className="mt-3 max-w-sm text-sm font-light text-warmgrey">
          Try a different search or category — or message us on WhatsApp and we
          will help you find exactly what you are looking for.
        </p>
        <button
          type="button"
          onClick={onClearFilters}
          className="btn-outline mt-8"
        >
          Clear Filters
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-8">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
