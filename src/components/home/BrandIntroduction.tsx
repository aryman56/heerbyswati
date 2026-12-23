import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cloudinaryImage } from '@/utils/cloudinary';

const SIDE_IMAGE = cloudinaryImage('heer/pexels-36947945', 1200);

export default function BrandIntroduction() {
  return (
    <section className="overflow-hidden py-20 lg:py-28">
      <div className="container-boutique grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Image side */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '0px' }}
          transition={{ duration: 0.35 }}
          className="relative"
        >
          <div className="aspect-[4/5] overflow-hidden shadow-soft">
            <img
              src={SIDE_IMAGE}
              alt="Woman in an elegant saree, blending traditional and modern style"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 hidden h-40 w-40 border-2 border-gold/40 sm:block lg:-right-8" />
          <div className="absolute -left-4 -top-4 hidden h-24 w-24 bg-beige lg:block" />
        </motion.div>

        {/* Text side */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '0px' }}
          transition={{ duration: 0.35 }}
        >
          <p className="eyebrow">Our Story</p>
          <h2 className="mt-4 font-serif text-3xl leading-tight text-espresso sm:text-4xl lg:text-[2.75rem]">
            Fashion Made With Love
            <Heart className="ml-3 inline h-6 w-6 fill-gold text-gold" />
          </h2>
          <p className="mt-6 text-base leading-[1.8] font-light text-warmgrey">
            At HEER STUDIO BY SWATI, we believe every outfit tells a story. Our
            collections celebrate the beauty of Indian ethnic fashion with
            elegant designs, timeless styles and a touch of modern
            sophistication.
          </p>
          <p className="mt-4 font-accent text-xl italic leading-relaxed text-espresso/80">
            “Every woman deserves to feel beautiful, confident and special.”
          </p>
          <div className="mt-9">
            <Link to="/about" className="btn-espresso">
              Discover Our Story
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
