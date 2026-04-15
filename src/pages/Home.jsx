import HeroSection from '../components/sections/HeroSection';
import ServicesSection from '../components/sections/ServicesSection';
import CoreValuesSection from '../components/sections/CoreValuesSection';
import AppDownload from '../components/sections/AppDownload';

function Home() {
  return (
    <main className="bg-app-surface-white flex flex-col justify-center">
      <HeroSection />
      <ServicesSection />
      <CoreValuesSection />
      <AppDownload />
    </main>
  );
}

export default Home;
