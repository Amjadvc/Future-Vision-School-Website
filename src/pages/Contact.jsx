import ContactHeroSection from '@/components/sections/ContactHeroSection';
import ContactInfoSection from '@/components/sections/ContactInfoSection';
import FaqSection from '@/components/sections/FaqSection';

function Contact() {
  return (
    <main className="bg-app-surface-white flex flex-col justify-center">
      <ContactHeroSection />
      <ContactInfoSection />
      <FaqSection />
    </main>
  );
}

export default Contact;
