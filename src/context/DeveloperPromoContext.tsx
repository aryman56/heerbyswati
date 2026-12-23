import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useLocation } from 'react-router-dom';

const STORAGE_KEY = 'heer-software-promo-opened';
const AUTO_DELAY_MS = 5_000;
const AUTO_PROMO_ENABLED = true;

interface DeveloperPromoContextValue {
  open: boolean;
  openPromo: () => void;
  closePromo: () => void;
}

const DeveloperPromoContext = createContext<DeveloperPromoContextValue | null>(
  null,
);

function markPromoOpened() {
  try {
    window.localStorage.setItem(STORAGE_KEY, '1');
  } catch {
    // Ignore storage access issues.
  }
}

function hasOpenedPromo() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function isImportantCustomerInteraction(pathname: string) {
  if (pathname.startsWith('/product/') || pathname === '/contact') {
    return true;
  }

  const active = document.activeElement;
  if (
    active instanceof HTMLElement &&
    (active.tagName === 'INPUT' ||
      active.tagName === 'TEXTAREA' ||
      active.tagName === 'SELECT' ||
      active.isContentEditable)
  ) {
    return true;
  }

  return document.hidden;
}

export function DeveloperPromoProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const pathnameRef = useRef(pathname);
  const [open, setOpen] = useState(false);

  pathnameRef.current = pathname;

  const closePromo = useCallback(() => {
    markPromoOpened();
    setOpen(false);
  }, []);

  const openPromo = useCallback(() => {
    markPromoOpened();
    setOpen(true);
  }, []);

  useEffect(() => {
    if (!AUTO_PROMO_ENABLED || hasOpenedPromo()) return;

    let cancelled = false;
    let timeoutId = 0;

    const tryOpen = () => {
      if (cancelled || hasOpenedPromo()) return;

      if (isImportantCustomerInteraction(pathnameRef.current)) {
        timeoutId = window.setTimeout(tryOpen, 4000);
        return;
      }

      markPromoOpened();
      setOpen(true);
    };

    timeoutId = window.setTimeout(tryOpen, AUTO_DELAY_MS);

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, []);

  const value = useMemo(
    () => ({ open, openPromo, closePromo }),
    [open, openPromo, closePromo],
  );

  return (
    <DeveloperPromoContext.Provider value={value}>
      {children}
    </DeveloperPromoContext.Provider>
  );
}

export function useDeveloperPromo() {
  const context = useContext(DeveloperPromoContext);
  if (!context) {
    throw new Error('useDeveloperPromo must be used within DeveloperPromoProvider');
  }
  return context;
}
