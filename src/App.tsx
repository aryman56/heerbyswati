import { useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import AnnouncementBar from '@/components/common/AnnouncementBar';
import Navbar from '@/components/common/Navbar';
import Footer from '@/components/common/Footer';
import WhatsAppButton from '@/components/common/WhatsAppButton';
import DeveloperContactModal from '@/components/common/DeveloperContactModal';
import PageMetadata from '@/components/common/PageMetadata';
import { DeveloperPromoProvider } from '@/context/DeveloperPromoContext';
import Home from '@/pages/Home';
import Shop from '@/pages/Shop';
import Collections from '@/pages/Collections';
import ProductDetailsPage from '@/pages/ProductDetailsPage';
import About from '@/pages/About';
import Contact from '@/pages/Contact';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <DeveloperPromoProvider>
        <ScrollToTop />
        <PageMetadata />
        <div className="flex min-h-screen flex-col">
          <AnnouncementBar />
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/collections" element={<Collections />} />
              <Route path="/product/:slug" element={<ProductDetailsPage />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
          <Footer />
        </div>
        <WhatsAppButton />
        <DeveloperContactModal />
      </DeveloperPromoProvider>
    </BrowserRouter>
  );
}
