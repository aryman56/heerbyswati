import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const TITLES: Record<string, string> = {
  '/': 'HEER STUDIO BY SWATI | Premium Indian Ethnic Wear',
  '/shop': 'Shop the Collection | HEER STUDIO BY SWATI',
  '/collections': 'Collections | HEER STUDIO BY SWATI',
  '/about': 'About Us | HEER STUDIO BY SWATI',
  '/contact': 'Contact Us | HEER STUDIO BY SWATI',
};

/** Keeps the document title in sync with the current route. */
export default function PageMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = TITLES[pathname] ?? 'HEER STUDIO BY SWATI | Premium Indian Ethnic Wear';
  }, [pathname]);

  return null;
}
