import AboutHeroSection from '@/components/sections/AboutHeroSection';
import CommunitySection from '@/components/sections/CommunitySection';
import LegacySection from '@/components/sections/LegacySection';
import PrincipalsSection from '@/components/sections/PrincipalsSection';

function About() {
  return (
    <main className="bg-app-surface-white flex flex-col justify-center">
      <AboutHeroSection />
      <LegacySection />
      <PrincipalsSection />
      <CommunitySection />
    </main>
  );
}

export default About;
