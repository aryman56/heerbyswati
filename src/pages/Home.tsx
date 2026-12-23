import HeroSection from '@/components/home/HeroSection';
import FeaturedCollections from '@/components/home/FeaturedCollections';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import BrandIntroduction from '@/components/home/BrandIntroduction';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import InstagramGallery from '@/components/home/InstagramGallery';

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedCollections />
      <FeaturedProducts />
      <BrandIntroduction />
      <WhyChooseUs />
      <InstagramGallery />
    </>
  );
}
