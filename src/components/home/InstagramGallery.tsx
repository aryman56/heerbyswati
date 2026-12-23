import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';
import { cloudinaryImage } from '@/utils/cloudinary';
import { INSTAGRAM_URL } from '@/utils/whatsapp';

const GALLERY = [
  '2987879',
  '12903044',
  '37628608',
  '34058551',
  '19271174',
  '31081830',
].map((id) => cloudinaryImage(`heer/pexels-${id}`, 600));

export default function InstagramGallery() {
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
          <p className="eyebrow">Follow Along</p>
          <h2 className="mt-4 font-serif text-3xl leading-tight text-espresso sm:text-4xl">
            @heerstudio_by_swati
          </h2>
          <p className="mt-4 font-light text-warmgrey">
            A peek into our latest arrivals, styling moments and behind-the-scenes
            at the studio.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {GALLERY.map((src, i) => (
            <motion.a
              key={src}
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View our Instagram gallery"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '0px' }}
              transition={{ duration: 0.35 }}
              className="group relative aspect-square overflow-hidden"
            >
              <img
                src={src}
                alt={`HEER STUDIO BY SWATI Instagram moment ${i + 1}`}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-espresso/0 transition-colors duration-300 group-hover:bg-espresso/45">
                <Instagram className="h-6 w-6 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            <Instagram className="h-4 w-4" />
            Follow on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
