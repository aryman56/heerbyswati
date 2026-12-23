import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Heart, Mail, MapPin, Phone } from 'lucide-react';
import { Instagram } from 'lucide-react';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';
import {
  DISPLAY_PHONE,
  EMAIL,
  INSTAGRAM_URL,
  generalEnquiryUrl,
} from '@/utils/whatsapp';

export default function Contact() {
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
            <p className="eyebrow">Contact</p>
            <h1 className="mt-4 font-serif text-4xl text-espresso sm:text-5xl">
              We&rsquo;d Love to Hear From You
            </h1>
            <p className="mx-auto mt-4 max-w-xl font-light text-warmgrey">
              Questions about a piece, your size, or an order? Message us — we
              reply personally and quickly.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact cards */}
      <section className="py-16 lg:py-24">
        <div className="container-boutique">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {/* WhatsApp */}
            <motion.a
              href={generalEnquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '0px' }}
              transition={{ duration: 0.35 }}
              className="group flex flex-col items-center border border-espresso/10 bg-white p-9 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp/10 text-whatsapp transition-colors duration-300 group-hover:bg-whatsapp group-hover:text-white">
                <WhatsAppIcon className="h-6 w-6" />
              </span>
              <h2 className="mt-5 font-serif text-xl text-espresso">WhatsApp</h2>
              <p className="mt-2 text-sm font-light text-warmgrey">
                Fastest way to reach us — enquiries, orders and styling help.
              </p>
              <span className="mt-4 text-sm font-medium tracking-wide text-espresso">
                {DISPLAY_PHONE}
              </span>
            </motion.a>

            {/* Call */}
            <motion.a
              href={`tel:+91${DISPLAY_PHONE}`}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '0px' }}
              transition={{ duration: 0.35 }}
              className="group flex flex-col items-center border border-espresso/10 bg-white p-9 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold/10 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-white">
                <Phone className="h-6 w-6" strokeWidth={1.5} />
              </span>
              <h2 className="mt-5 font-serif text-xl text-espresso">Call Us</h2>
              <p className="mt-2 text-sm font-light text-warmgrey">
                Prefer to talk? We are happy to help over a quick call.
              </p>
              <span className="mt-4 text-sm font-medium tracking-wide text-espresso">
                +91 {DISPLAY_PHONE}
              </span>
            </motion.a>

            {/* Email */}
            <motion.a
              href={`mailto:${EMAIL}`}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '0px' }}
              transition={{ duration: 0.35 }}
              className="group flex flex-col items-center border border-espresso/10 bg-white p-9 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold/10 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-white">
                <Mail className="h-6 w-6" strokeWidth={1.5} />
              </span>
              <h2 className="mt-5 font-serif text-xl text-espresso">Email</h2>
              <p className="mt-2 text-sm font-light text-warmgrey">
                For collaborations and bulk enquiries, write to us anytime.
              </p>
              <span className="mt-4 break-all text-sm font-medium tracking-wide text-espresso">
                {EMAIL}
              </span>
            </motion.a>

            {/* Instagram */}
            <motion.a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '0px' }}
              transition={{ duration: 0.35 }}
              className="group flex flex-col items-center border border-espresso/10 bg-white p-9 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold/10 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-white">
                <Instagram className="h-6 w-6" strokeWidth={1.5} />
              </span>
              <h2 className="mt-5 font-serif text-xl text-espresso">Instagram</h2>
              <p className="mt-2 text-sm font-light text-warmgrey">
                Follow @heerstudio_by_swati for new arrivals and styling ideas.
              </p>
              <span className="mt-4 text-sm font-medium tracking-wide text-espresso">
                @heerstudio_by_swati
              </span>
            </motion.a>
          </div>

          {/* Visit / hours */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '0px' }}
            transition={{ duration: 0.35 }}
            className="mt-14 flex flex-col items-center justify-between gap-8 bg-espresso p-10 text-cream sm:p-12 lg:flex-row lg:text-left"
          >
            <div className="max-w-xl text-center lg:text-left">
              <h2 className="font-serif text-2xl text-champagne sm:text-3xl">
                Ready to find your perfect outfit?
              </h2>
              <p className="mt-3 text-sm leading-relaxed font-light text-cream/75">
                Browse the collection, pick your favourites and send us a
                message — we will guide you through sizes, availability and
                delivery personally.
              </p>
            </div>
            <div className="flex flex-col items-center gap-4 sm:flex-row lg:flex-col lg:items-end">
              <a
                href={generalEnquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-whatsapp px-8 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-white transition-opacity duration-300 hover:opacity-90"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Chat on WhatsApp
              </a>
              <a href={`tel:+91${DISPLAY_PHONE}`} className="btn-outline-light">
                <Phone className="h-4 w-4" />
                Call Now
              </a>
            </div>
          </motion.div>

          {/* Details strip */}
          <div className="mt-14 grid gap-8 text-center sm:grid-cols-3">
            {[
              {
                icon: MapPin,
                title: 'Based in India',
                text: 'Serving customers across India with safe, careful delivery.',
              },
              {
                icon: Clock,
                title: 'Quick Replies',
                text: 'We typically respond on WhatsApp within a few hours, 10am – 8pm.',
              },
              {
                icon: Heart,
                title: 'Personal Service',
                text: 'Every message is answered by us — never a bot, never automated.',
              },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <Icon className="mx-auto h-5 w-5 text-gold" strokeWidth={1.5} />
                <h3 className="mt-3 font-serif text-lg text-espresso">{title}</h3>
                <p className="mt-2 text-sm font-light text-warmgrey">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
