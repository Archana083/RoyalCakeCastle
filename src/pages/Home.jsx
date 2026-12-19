import Seo from '../components/Seo';
import Hero from '../components/home/Hero';
import FeaturedCakes from '../components/home/FeaturedCakes';
import Features from '../components/home/Features';
import BestSellers from '../components/home/BestSellers';
import AboutPreview from '../components/home/AboutPreview';
import WhyChooseUs from '../components/home/WhyChooseUs';
import GalleryPreview from '../components/home/GalleryPreview';
import Testimonials from '../components/home/Testimonials';
import CTASection from '../components/CTASection';

export default function Home() {
  return (
    <>
      <Seo description="Royal Cake Castle crafts luxury handcrafted cakes with the finest ingredients — signature chocolate truffle, red velvet, designer birthday and wedding cakes. Order easily on WhatsApp." />
      <Hero />
      <FeaturedCakes />
      <Features />
      <BestSellers />
      <AboutPreview />
      <WhyChooseUs />
      <GalleryPreview />
      <Testimonials />
      <CTASection />
    </>
  );
}
