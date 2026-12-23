import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';
import type { Product } from '@/types/product';
import { formatPrice, productEnquiryUrl } from '@/utils/whatsapp';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [primaryImage] = product.images;
  const primaryVideo = product.videos?.[0];
  const hoverImage =
    product.images.length > 1 ? product.images[1] : primaryImage;

  return (
    <article className="group flex flex-col">
      <div className="relative overflow-hidden bg-beige">
        <Link
          to={`/product/${product.slug}`}
          aria-label={`View details of ${product.name}`}
          className="block aspect-[3/4] overflow-hidden"
        >
          {primaryImage ? (
            <img
              src={primaryImage}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-0"
            />
          ) : primaryVideo ? (
            <video
              src={`${primaryVideo}#t=0.1`}
              muted
              playsInline
              preload="metadata"
              aria-label={product.name}
              className="h-full w-full object-cover object-top transition-all duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-beige">
              <Play className="h-8 w-8 text-gold" strokeWidth={1.25} />
            </div>
          )}
          {hoverImage && (
            <img
              src={hoverImage}
              alt=""
              aria-hidden
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-top opacity-0 transition-opacity duration-700 ease-out group-hover:opacity-100"
            />
          )}
        </Link>

        {/* Enquiry overlay button */}
        <a
          href={productEnquiryUrl({
            name: product.name,
            price: product.price,
            slug: product.slug,
            image: primaryImage ?? primaryVideo ?? null,
          })}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-x-3 bottom-3 flex translate-y-3 items-center justify-center gap-2 bg-espresso/95 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-cream opacity-0 backdrop-blur-sm transition-all duration-300 hover:bg-whatsapp hover:text-white group-hover:translate-y-0 group-hover:opacity-100 max-sm:translate-y-0 max-sm:opacity-100"
          aria-label={`Enquire about ${product.name} on WhatsApp`}
        >
          <WhatsAppIcon className="h-4 w-4" />
          Enquire
        </a>
      </div>

      <div className="flex flex-1 flex-col pt-3.5 sm:pt-4">
        {(product.isNewArrival || product.featured || !product.available) && (
          <div className="mb-2 flex flex-wrap gap-1.5">
            {product.isNewArrival && (
              <span className="bg-gold px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.12em] text-white sm:px-2.5 sm:text-[10px]">
                New Arrival
              </span>
            )}
            {product.featured && (
              <span className="bg-espresso/90 px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.12em] text-champagne sm:px-2.5 sm:text-[10px]">
                Featured
              </span>
            )}
            {!product.available && (
              <span className="bg-espresso px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.12em] text-cream/80 sm:px-2.5 sm:text-[10px]">
                Sold Out
              </span>
            )}
          </div>
        )}
        <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold">
          {product.category}
        </p>
        <h3 className="mt-1.5 font-serif text-base leading-snug text-espresso sm:text-lg">
          <Link to={`/product/${product.slug}`} className="transition-colors duration-300 hover:text-gold">
            {product.name}
          </Link>
        </h3>
        <div className="mt-2 flex items-center justify-between gap-3">
          <p className="font-accent text-lg font-medium tracking-wide text-espresso">
            {formatPrice(product.price)}
          </p>
          <p
            className={`text-[10px] uppercase tracking-[0.16em] ${
              product.available ? 'text-warmgrey' : 'text-red-700'
            }`}
          >
            {product.available ? 'In Stock' : 'Sold Out'}
          </p>
        </div>
      </div>
    </article>
  );
}
