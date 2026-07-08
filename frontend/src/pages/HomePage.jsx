import PageTransition from '../components/common/PageTransition';
import HeroSection from '../components/home/HeroSection';
import TickerSection from '../components/home/TickerSection';
import ManifestoSection from '../components/home/ManifestoSection';
import MapSection from '../components/home/MapSection';
import DestinationsSection from '../components/home/DestinationsSection';
import LocalLifeGallery from '../components/home/LocalLifeGallery';
import WhyLocalSection from '../components/home/WhyLocalSection';
import GuidesSection from '../components/home/GuidesSection';
import StoriesSection from '../components/home/StoriesSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import CTASection from '../components/home/CTASection';

import '../components/home/hero.css';
import '../components/home/home.css';

export default function HomePage() {
  return (
    <PageTransition>
      <HeroSection />
      <TickerSection />
      <ManifestoSection />
      <MapSection />
      <DestinationsSection />
      <LocalLifeGallery />
      <WhyLocalSection />
      <GuidesSection />
      <StoriesSection />
      <TestimonialsSection />
      <CTASection />
    </PageTransition>
  );
}
