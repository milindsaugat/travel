import PageTransition from '../components/common/PageTransition';
import AboutHero from '../components/about/AboutHero';
import OurStory from '../components/about/OurStory';
import MissionValues from '../components/about/MissionValues';
import TeamSection from '../components/about/TeamSection';
import ImpactNumbers from '../components/about/ImpactNumbers';
import PressSection from '../components/about/PressSection';
import AboutCTA from '../components/about/AboutCTA';

import '../components/about/about.css';

export default function AboutPage() {
  return (
    <PageTransition>
      <AboutHero />
      <OurStory />
      <MissionValues />
      <TeamSection />
      <ImpactNumbers />
      <PressSection />
      <AboutCTA />
    </PageTransition>
  );
}
