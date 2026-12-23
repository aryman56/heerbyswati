import { useState } from 'react';
import { Check, Phone, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import ProductGallery from '@/components/products/ProductGallery';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';
import type { Product } from '@/types/product';
import {
  DISPLAY_PHONE,
  formatPrice,
  productEnquiryUrl,
} from '@/utils/whatsapp';

interface ProductDetailsProps {
  product: Product;
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(
    product.sizes.length === 1 ? product.sizes[0] : null,
  );
  const [selectedColor, setSelectedColor] = useState<string | null>(
    product.colors.length === 1 ? product.colors[0] : null,
  );

  const activeMedia =
    (selectedColor && product.colorImages?.[selectedColor]) ||
    product.images[0] ||
    product.videos?.[0] ||
    null;

  const enquiryHref = productEnquiryUrl({
    name: product.name,
    price: product.price,
    slug: product.slug,
    image: activeMedia,
    size: selectedSize,
    color: selectedColor,
  });

  return (
    <div className="py-10 lg:py-16">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Gallery */}
        <div className="min-w-0">
          <ProductGallery
            images={product.images}
            videos={product.videos}
            activeImageSrc={
              selectedColor ? product.colorImages?.[selectedColor] : undefined
            }
            productName={product.name}
          />
        </div>

        {/* Info */}
        <div className="flex min-w-0 flex-col">
          <p className="eyebrow">{product.category}</p>
          <h1 className="mt-3 font-serif text-3xl leading-tight text-espresso sm:text-4xl lg:text-[2.6rem]">
            {product.name}
          </h1>

          <div className="mt-4 flex items-center gap-4">
            <p className="font-accent text-3xl font-medium tracking-wide text-espresso">
              {formatPrice(product.price)}
            </p>
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] ${
                product.available
                  ? 'bg-gold/15 text-gold'
                  : 'bg-red-50 text-red-700'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  product.available ? 'bg-gold' : 'bg-red-600'
                }`}
              />
              {product.available ? 'In Stock' : 'Sold Out'}
            </span>
          </div>

          <p className="mt-6 text-[15px] leading-[1.8] font-light text-warmgrey">
            {product.description}
          </p>

          {/* Sizes */}
          <div className="mt-8">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-espresso">
              Available Sizes
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((size) => {
                const selected = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(selected ? null : size)}
                    aria-pressed={selected}
                    className={`min-w-11 border px-4 py-2.5 text-xs font-medium tracking-wide transition-all duration-300 ${
                      selected
                        ? 'border-espresso bg-espresso text-cream'
                        : 'border-espresso/20 text-espresso hover:border-gold hover:text-gold'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Colors */}
          <div className="mt-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-espresso">
              Available Colours
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.colors.map((color) => {
                const selected = selectedColor === color;
                return (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(selected ? null : color)}
                    aria-pressed={selected}
                    className={`inline-flex items-center gap-2 border px-4 py-2.5 text-xs font-medium tracking-wide transition-all duration-300 ${
                      selected
                        ? 'border-espresso bg-espresso text-cream'
                        : 'border-espresso/20 text-espresso hover:border-gold hover:text-gold'
                    }`}
                  >
                    {selected && <Check className="h-3.5 w-3.5" />}
                    {color}
                  </button>
                );
              })}
            </div>
            {(product.sizes.length > 1 || product.colors.length > 1) && (
              <p className="mt-3 text-xs font-light italic text-warmgrey">
                Selected options are included in your WhatsApp enquiry.
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={enquiryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold flex-1"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Enquire on WhatsApp
            </a>
            <a href={`tel:+91${DISPLAY_PHONE}`} className="btn-espresso flex-1">
              <Phone className="h-4 w-4" />
              Call Now
            </a>
          </div>

          {/* Assurances */}
          <div className="mt-10 grid gap-4 border-t border-espresso/10 pt-8 sm:grid-cols-3">
            {[
              { icon: Sparkles, label: 'Quality Fabrics' },
              { icon: Truck, label: 'Safe Delivery' },
              { icon: ShieldCheck, label: 'Trusted Service' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3">
                <Icon className="h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} />
                <span className="text-xs font-medium uppercase tracking-[0.14em] text-espresso">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
