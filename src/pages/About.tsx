import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';
import { cloudinaryImage } from '@/utils/cloudinary';
import { generalEnquiryUrl } from '@/utils/whatsapp';

const PAGE_IMAGE = cloudinaryImage('heer/pexels-7816838', 1200);
const SECOND_IMAGE = cloudinaryImage('heer/pexels-40124295', 900);

export default function About() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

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
            <p className="eyebrow">About Us</p>
            <h1 className="mx-auto mt-4 max-w-3xl font-serif text-4xl leading-tight text-espresso sm:text-5xl">
              The Story Behind HEER STUDIO BY SWATI
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="overflow-hidden py-16 lg:py-24">
        <div className="container-boutique grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '0px' }}
            transition={{ duration: 0.35 }}
            className="order-2 lg:order-1"
          >
            <p className="eyebrow">Our Philosophy</p>
            <div className="mt-6 space-y-6 text-[15px] leading-[1.9] font-light text-warmgrey sm:text-base">
              <p>
                HEER STUDIO BY SWATI is a celebration of Indian ethnic fashion,
                timeless elegance and individual style.
              </p>
              <p>
                With a love for beautiful designs and carefully curated
                collections, we bring together outfits that make every moment
                special.
              </p>
              <p>
                From festive celebrations to parties and everyday elegance,
                discover styles that reflect your personality.
              </p>
              <p>
                Because every woman deserves to feel beautiful, confident and
                special.
              </p>
            </div>

            <p className="mt-8 flex items-center gap-3 font-accent text-2xl italic text-espresso">
              HEER STUDIO BY SWATI — Fashion Made With Love
              <Heart className="h-5 w-5 shrink-0 fill-gold text-gold" />
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link to="/shop" className="btn-gold">
                Explore the Collection
              </Link>
              <a
                href={generalEnquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Say Hello on WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '0px' }}
            transition={{ duration: 0.35 }}
            className="relative order-1 lg:order-2"
          >
            <div className="aspect-[4/5] overflow-hidden shadow-soft">
              <img
                src={PAGE_IMAGE}
                alt="Elegant editorial portrait in a traditional Indian setting"
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="absolute -bottom-8 -left-4 hidden w-48 overflow-hidden border-8 border-cream shadow-soft sm:block lg:-left-10 lg:w-60">
              <img
                src={SECOND_IMAGE}
                alt="Woman in a graceful saree posing indoors"
                loading="lazy"
                className="aspect-[3/4] h-full w-full object-cover object-top"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values strip */}
      <section className="bg-espresso py-16 lg:py-20">
        <div className="container-boutique grid gap-10 text-center sm:grid-cols-3">
          {[
            {
              title: 'Curated With Care',
              text: 'A handpicked edit — never overwhelming, always beautiful.',
            },
            {
              title: 'Craft & Quality',
              text: 'Rich fabrics, honest embroidery and finishing that lasts.',
            },
            {
              title: 'Made Personal',
              text: 'Every enquiry is answered personally, on WhatsApp.',
            },
          ].map(({ title, text }) => (
            <motion.div
              key={title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '0px' }}
              transition={{ duration: 0.35 }}
            >
              <h3 className="font-serif text-2xl text-champagne">{title}</h3>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed font-light text-cream/70">
                {text}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
