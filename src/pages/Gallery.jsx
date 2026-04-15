import GalleryHeroSection from '@/components/sections/GalleryHeroSection';
import SectionHeader from '@/components/ui/SectionHeader';
import GalleryImagesSection from '@/features/gallery/components/GalleryImagesSection';
import NewsletterForm from '@/features/newsletter/components/NewsletterForm';
import { useLanguage } from '@/i18n/useLanguage';

function Gallery() {
  const { t } = useLanguage();

  return (
    <main className="bg-app-surface-white flex flex-col">
      <GalleryHeroSection />
      <GalleryImagesSection />

      <section className="bg-brand-sky relative overflow-hidden px-4 pt-15 pb-15 lg:px-10 lg:pt-20 lg:pb-20 dark:bg-[#1a2d44]">
        <div className="relative z-10 container mx-auto flex flex-col items-center justify-center gap-4 lg:gap-10">
          <SectionHeader
            title={t('gallery.newsletter.title')}
            description={t('gallery.newsletter.description')}
            descriptionStyle="text-[16px] lg:text-[20px] max-w-[750px]"
            className="items-center"
            align="center"
            variant="tertiary"
          />
          <NewsletterForm />
        </div>
        <div className="shape bg-brand-orange/30 dark:bg-brand-orange/10 absolute -bottom-41.5 -left-41.5 z-0 h-125 w-125 rounded-full blur-[32px]"></div>
      </section>
    </main>
  );
}

export default Gallery;
