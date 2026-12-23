import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import ProductCard from '@/components/products/ProductCard';
import CollectionComingSoon from '@/components/products/CollectionComingSoon';
import { getFeaturedProducts } from '@/data/products';

export default function FeaturedProducts() {
  const featured = getFeaturedProducts().slice(0, 6);

  return (
    <section className="bg-beige py-20 lg:py-28">
      <div className="container-boutique">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '0px' }}
          transition={{ duration: 0.35 }}
          className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end"
        >
          <div className="max-w-xl">
            <p className="eyebrow">Handpicked For You</p>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-espresso sm:text-4xl lg:text-[2.75rem]">
              Featured Pieces
            </h2>
            <p className="mt-4 font-light text-warmgrey">
              A glimpse of our most-loved styles — each one available to order
              directly on WhatsApp.
            </p>
          </div>
          <Link
            to="/shop"
            className="group inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-gold transition-colors duration-300 hover:text-espresso"
          >
            View All Products
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {featured.length === 0 ? (
          <div className="mt-12">
            <CollectionComingSoon />
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-8">
            {featured.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: '0px' }}
                transition={{ duration: 0.35 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
