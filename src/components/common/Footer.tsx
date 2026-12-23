import { Link } from 'react-router-dom';
import { Heart, Mail, Phone } from 'lucide-react';
import { Instagram } from 'lucide-react';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';
import { useDeveloperPromo } from '@/context/DeveloperPromoContext';
import {
  DISPLAY_PHONE,
  EMAIL,
  INSTAGRAM_URL,
  generalEnquiryUrl,
} from '@/utils/whatsapp';

const SHOP_LINKS = [
  { label: 'All Products', to: '/shop' },
  { label: 'Indian Ethnic Wear', to: '/shop?category=Ethnic%20Wear' },
  { label: 'Festive Wear', to: '/shop?category=Festive%20Wear' },
  { label: 'Party Wear', to: '/shop?category=Party%20Wear' },
  { label: 'Designer Collection', to: '/shop?category=Designer%20Collection' },
];

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Collections', to: '/collections' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Footer() {
  const { openPromo } = useDeveloperPromo();

  return (
    <footer className="bg-espresso text-cream/80">
      <div className="container-boutique grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:py-20">
        {/* Brand */}
        <div>
          <p className="font-accent text-2xl tracking-[0.12em] text-cream">
            HEER <span className="text-gold">STUDIO</span>
          </p>
          <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.42em] text-cream/60">
            by Swati
          </p>
          <p className="mt-5 flex items-center gap-2 font-accent text-lg italic text-champagne">
            Fashion Made With Love <Heart className="h-3.5 w-3.5 fill-gold text-gold" />
          </p>
          <p className="mt-4 text-sm leading-relaxed font-light text-cream/60">
            Beautiful Indian ethnic wear, festive & party wear, and elegant styles
            for every occasion.
          </p>
        </div>

        {/* Navigate */}
        <div>
          <h3 className="text-[11px] font-medium uppercase tracking-[0.3em] text-gold">
            Navigate
          </h3>
          <ul className="mt-5 space-y-3">
            {NAV_LINKS.map(({ label, to }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="text-sm font-light transition-colors duration-300 hover:text-champagne"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Collections */}
        <div>
          <h3 className="text-[11px] font-medium uppercase tracking-[0.3em] text-gold">
            Collections
          </h3>
          <ul className="mt-5 space-y-3">
            {SHOP_LINKS.map(({ label, to }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="text-sm font-light transition-colors duration-300 hover:text-champagne"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-[11px] font-medium uppercase tracking-[0.3em] text-gold">
            Get in Touch
          </h3>
          <ul className="mt-5 space-y-4 text-sm font-light">
            <li>
              <a
                href={generalEnquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors duration-300 hover:text-champagne"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-whatsapp" />
                WhatsApp: {DISPLAY_PHONE}
              </a>
            </li>
            <li>
              <a
                href={`tel:+91${DISPLAY_PHONE}`}
                className="flex items-center gap-3 transition-colors duration-300 hover:text-champagne"
              >
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                Call: {DISPLAY_PHONE}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-3 break-all transition-colors duration-300 hover:text-champagne"
              >
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                {EMAIL}
              </a>
            </li>
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors duration-300 hover:text-champagne"
              >
                <Instagram className="h-4 w-4 shrink-0 text-gold" />
                Follow us on Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-boutique flex flex-col items-center gap-3 py-6 text-center">
          <p className="text-xs font-light tracking-wide text-cream/50">
            © {new Date().getFullYear()} HEER STUDIO BY SWATI. All rights reserved.
          </p>
          <div className="text-[11px] font-light leading-relaxed tracking-wide text-cream/45">
            <p>
              Designed & Developed by{' '}
              <button
                type="button"
                onClick={openPromo}
                className="text-cream/70 underline-offset-4 transition-colors duration-300 hover:text-gold hover:underline"
              >
                Aryman Gupta
              </button>
            </p>
            <p className="mt-1">
              Need a website or custom software?{' '}
              <button
                type="button"
                onClick={openPromo}
                className="text-cream/70 underline-offset-4 transition-colors duration-300 hover:text-gold hover:underline"
              >
                Let’s Connect →
              </button>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
