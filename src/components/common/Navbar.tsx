import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';
import { generalEnquiryUrl, DISPLAY_PHONE } from '@/utils/whatsapp';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Collections', to: '/collections' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-cream shadow-[0_1px_0_rgba(41,35,31,0.08)]'
          : 'bg-cream'
      }`}
    >
      <div className="container-boutique flex h-16 items-center justify-between gap-4 lg:h-20">
        {/* Brand */}
        <Link to="/" className="flex flex-col leading-tight" aria-label="HEER STUDIO BY SWATI — Home">
          <span className="font-accent text-xl tracking-[0.12em] text-espresso sm:text-2xl">
            HEER <span className="text-gold">STUDIO</span>
          </span>
          <span className="text-[9px] font-medium uppercase tracking-[0.42em] text-warmgrey sm:text-[10px]">
            by Swati
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV_LINKS.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `relative text-[12px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 after:absolute after:-bottom-1.5 after:left-1/2 after:h-px after:w-0 after:-translate-x-1/2 after:bg-gold after:transition-all after:duration-300 hover:text-gold ${
                  isActive ? 'text-gold after:w-full' : 'text-espresso after:w-0'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={`tel:+91${DISPLAY_PHONE}`}
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-espresso/15 text-espresso transition-colors duration-300 hover:border-gold hover:text-gold md:flex"
            aria-label={`Call us on ${DISPLAY_PHONE}`}
          >
            <Phone className="h-4 w-4" />
          </a>
          <a
            href={generalEnquiryUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 bg-espresso px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-cream transition-colors duration-300 hover:bg-whatsapp hover:text-white sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center text-espresso lg:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-espresso/10 bg-cream lg:hidden"
            aria-label="Mobile"
          >
            <div className="container-boutique flex flex-col gap-1 py-4">
              {NAV_LINKS.map(({ label, to }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    `py-3 text-sm font-medium uppercase tracking-[0.2em] ${
                      isActive ? 'text-gold' : 'text-espresso'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
              <a
                href={generalEnquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center justify-center gap-2 bg-espresso px-5 py-3.5 text-[11px] font-medium uppercase tracking-[0.16em] text-cream"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Enquire on WhatsApp
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
