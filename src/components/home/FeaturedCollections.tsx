import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { COLLECTIONS } from '@/data/products';

export default function FeaturedCollections() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-boutique">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '0px' }}
          transition={{ duration: 0.35 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="eyebrow">Our Collections</p>
          <h2 className="mt-4 font-serif text-3xl leading-tight text-espresso sm:text-4xl lg:text-[2.75rem]">
            Curated for Every Occasion
          </h2>
          <p className="mt-4 font-light text-warmgrey">
            Three signature edits, each telling its own story of craft, colour
            and grace.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {COLLECTIONS.map((collection) => (
            <motion.article
              key={collection.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '0px' }}
              transition={{ duration: 0.35 }}
              className="group relative overflow-hidden bg-espresso shadow-soft"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={collection.image}
                  alt={`${collection.name} collection`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/95 via-espresso/30 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-7">
                <h3 className="font-serif text-2xl text-cream">{collection.name}</h3>
                <p className="mt-2 text-sm leading-relaxed font-light text-cream/80">
                  {collection.description}
                </p>
                <Link
                  to={`/shop?category=${encodeURIComponent(collection.categoryFilter)}`}
                  className="mt-5 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-champagne transition-colors duration-300 hover:text-white"
                >
                  Explore Collection
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
