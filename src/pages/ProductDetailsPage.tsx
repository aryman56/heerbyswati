import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import ProductDetails from '@/components/products/ProductDetails';
import ProductCard from '@/components/products/ProductCard';
import { getProductBySlug, PRODUCTS } from '@/data/products';

export default function ProductDetailsPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  useEffect(() => {
    if (product) {
      document.title = `${product.name} | HEER STUDIO BY SWATI`;
    }
    return () => {
      document.title = 'HEER STUDIO BY SWATI | Premium Indian Ethnic Wear';
    };
  }, [product]);

  if (!product) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 font-serif text-3xl text-espresso sm:text-4xl">
          This piece could not be found
        </h1>
        <p className="mt-4 max-w-md font-light text-warmgrey">
          The product you are looking for may have been moved or is no longer
          part of our collection.
        </p>
        <Link to="/shop" className="btn-gold mt-8">
          Back to Shop
        </Link>
      </div>
    );
  }

  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category,
  ).slice(0, 3);

  return (
    <>
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="container-boutique pt-8">
        <ol className="flex flex-wrap items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-warmgrey">
          <li>
            <Link to="/" className="transition-colors hover:text-gold">
              Home
            </Link>
          </li>
          <li aria-hidden>
            <ChevronRight className="h-3 w-3" />
          </li>
          <li>
            <Link to="/shop" className="transition-colors hover:text-gold">
              Shop
            </Link>
          </li>
          <li aria-hidden>
            <ChevronRight className="h-3 w-3" />
          </li>
          <li className="text-gold" aria-current="page">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="container-boutique">
        <motion.div
          key={product.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35 }}
        >
          <ProductDetails product={product} />
        </motion.div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section className="bg-beige py-16 lg:py-20">
          <div className="container-boutique">
            <div className="text-center">
              <p className="eyebrow">You May Also Love</p>
              <h2 className="mt-4 font-serif text-3xl text-espresso">
                More from {product.category}
              </h2>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-8">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
