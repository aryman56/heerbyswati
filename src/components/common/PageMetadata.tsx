import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const TITLES: Record<string, string> = {
  '/': 'HeerStudio BY SWATI | Premium Indian Ethnic Wear',
  '/shop': 'Shop the Collection | HeerStudio BY SWATI',
  '/collections': 'Collections | HeerStudio BY SWATI',
  '/about': 'About Us | HeerStudio BY SWATI',
  '/contact': 'Contact Us | HeerStudio BY SWATI',
};

/** Keeps the document title in sync with the current route. */
export default function PageMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = TITLES[pathname] ?? 'HeerStudio BY SWATI | Premium Indian Ethnic Wear';
  }, [pathname]);

  return null;
}
