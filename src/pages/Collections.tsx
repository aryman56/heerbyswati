import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { COLLECTIONS } from '@/data/products';

export default function Collections() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <>
      <section className="bg-beige py-16 text-center lg:py-20">
        <div className="container-boutique">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35 }}
          >
            <p className="eyebrow">Collections</p>
            <h1 className="mt-4 font-serif text-4xl text-espresso sm:text-5xl">
              Three Edits, One Philosophy
            </h1>
            <p className="mx-auto mt-4 max-w-xl font-light text-warmgrey">
              Every collection at HEER STUDIO BY SWATI is built around a mood —
              find the one that matches your moment.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-boutique space-y-16 lg:space-y-24">
          {COLLECTIONS.map((collection, i) => (
            <motion.article
              key={collection.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '0px' }}
              transition={{ duration: 0.35 }}
              className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${
                i % 2 === 1 ? 'lg:[&>div:first-child]:order-2' : ''
              }`}
            >
              <div className="group overflow-hidden shadow-soft">
                <img
                  src={collection.image}
                  alt={`${collection.name} collection`}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className={i % 2 === 1 ? 'lg:pr-8' : 'lg:pl-8'}>
                <p className="eyebrow">
                  Collection {String(i + 1).padStart(2, '0')}
                </p>
                <h2 className="mt-4 font-serif text-3xl text-espresso sm:text-4xl">
                  {collection.name}
                </h2>
                <p className="mt-4 max-w-md leading-relaxed font-light text-warmgrey">
                  {collection.description}
                </p>
                <Link
                  to={`/shop?category=${encodeURIComponent(collection.categoryFilter)}`}
                  className="btn-gold group/btn mt-8"
                >
                  Explore Collection
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  );
}
