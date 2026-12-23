import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';
import { cloudinaryImage } from '@/utils/cloudinary';
import { generalEnquiryUrl } from '@/utils/whatsapp';

const HERO_IMAGE = cloudinaryImage('heer/pexels-8225812', 1600);

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-espresso">
      {/* Backdrop image */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="Editorial portrait of a woman in elegant traditional Indian attire"
          className="h-full w-full object-cover object-top opacity-70"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso/90 via-espresso/55 to-espresso/20" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-espresso to-transparent" />
      </div>

      <div className="container-boutique relative flex min-h-[86vh] items-center py-24 sm:min-h-[88vh]">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="eyebrow text-champagne"
          >
            Premium Indian Ethnic Wear
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-5 font-serif text-4xl leading-[1.15] text-cream sm:text-5xl lg:text-6xl"
          >
            Elegance Woven Into{' '}
            <span className="italic text-gold">Every Thread</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-6 max-w-xl text-base leading-relaxed font-light text-cream/85 sm:text-lg"
          >
            Discover beautiful Indian ethnic wear crafted to make every occasion
            special — from festive celebrations to quiet, elegant evenings.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Link to="/shop" className="btn-gold group">
              Explore Collection
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <a
              href={generalEnquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-light"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Enquire on WhatsApp
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade strip */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-gold via-champagne to-gold opacity-70" />
    </section>
  );
}
