import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import ProductFilters, { type SortOption } from '@/components/products/ProductFilters';
import ProductGrid from '@/components/products/ProductGrid';
import CollectionComingSoon from '@/components/products/CollectionComingSoon';
import { PRODUCTS, CATEGORIES } from '@/data/products';
import type { Product } from '@/types/product';

function isCategory(value: string): value is (typeof CATEGORIES)[number] {
  return (CATEGORIES as string[]).includes(value);
}

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('featured');

  const categoryParam = searchParams.get('category') ?? 'All Products';
  const activeCategory = isCategory(categoryParam) ? categoryParam : 'All Products';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [categoryParam]);

  const handleCategoryChange = (category: string) => {
    setSearchParams(category === 'All Products' ? {} : { category });
  };

  const filteredProducts = useMemo<Product[]>(() => {
    let list = [...PRODUCTS];

    if (activeCategory !== 'All Products') {
      list = list.filter((p) => p.category === activeCategory);
    }

    const query = searchQuery.trim().toLowerCase();
    if (query) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.colors.some((c) => c.toLowerCase().includes(query)),
      );
    }

    switch (sortOption) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'featured':
        list.sort((a, b) => Number(b.featured) - Number(a.featured));
        break;
    }

    return list;
  }, [activeCategory, searchQuery, sortOption]);

  const clearFilters = () => {
    setSearchParams({});
    setSearchQuery('');
    setSortOption('featured');
  };

  return (
    <>
      {/* Page header */}
      <section className="bg-beige py-16 text-center lg:py-20">
        <div className="container-boutique">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35 }}
          >
            <p className="eyebrow">The Boutique</p>
            <h1 className="mt-4 font-serif text-4xl text-espresso sm:text-5xl">
              Shop Our Collection
            </h1>
            <p className="mx-auto mt-4 max-w-xl font-light text-warmgrey">
              Beautiful ethnic, festive and party wear — handpicked piece by
              piece. Found something you love? Enquire directly on WhatsApp.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Listing */}
      <section className="py-12 lg:py-16">
        <div className="container-boutique">
          {PRODUCTS.length === 0 ? (
            <CollectionComingSoon />
          ) : (
            <>
              <ProductFilters
                activeCategory={activeCategory}
                onCategoryChange={handleCategoryChange}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                sortOption={sortOption}
                onSortChange={setSortOption}
                resultCount={filteredProducts.length}
              />

              <div className="mt-12">
                <ProductGrid products={filteredProducts} onClearFilters={clearFilters} />
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
