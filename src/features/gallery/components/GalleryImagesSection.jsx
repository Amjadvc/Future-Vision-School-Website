import SectionHeader from '@/components/ui/SectionHeader';
import { useLanguage } from '@/i18n/useLanguage';
import GalleryFilterBar from './GalleryFilterBar';
import GalleryImageCard from './GalleryImageCard';
import { useGalleryEventsQuery } from '../hooks/useGalleryEventsQuery';
import { useGalleryImages } from '../hooks/useGalleryImages';

function GalleryImagesSection() {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  const { galleryEvents, isLoadingGalleryEvents, galleryEventsError } =
    useGalleryEventsQuery();

  const {
    filters,
    activeFilter,
    openedCard,
    filteredImages,
    visibleImages,
    hasMoreImages,
    handleFilterChange,
    handleToggleCard,
    handleLoadMore,
  } = useGalleryImages(galleryEvents);

  return (
    <section className="bg-app-page-gradient relative overflow-hidden px-4 py-16 lg:px-10 lg:py-24">
      <div className="container mx-auto">
        <div className="mb-10 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            subtitle={t('galleryImages.sectionHeader.subtitle')}
            title={t('galleryImages.sectionHeader.title')}
            align="left"
            variant="primary"
          />

          <GalleryFilterBar
            filters={filters}
            activeFilter={activeFilter}
            onFilterChange={handleFilterChange}
            t={t}
          />
        </div>

        {isLoadingGalleryEvents && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="bg-app-surface-white h-70 animate-pulse rounded-[28px] shadow-[0_12px_40px_rgba(16,24,40,0.06)]"
              />
            ))}
          </div>
        )}

        {!isLoadingGalleryEvents && galleryEventsError && (
          <div className="bg-app-surface-white/80 rounded-[24px] border border-dashed border-red-200 px-6 py-12 text-center shadow-sm">
            <p className="text-app-text-main text-lg font-semibold">
              {t('galleryImages.fetchErrorTitle')}
            </p>
            <p className="text-app-text-soft mt-2 text-sm">
              {t('galleryImages.fetchErrorDescription')}
            </p>
          </div>
        )}

        {!isLoadingGalleryEvents && !galleryEventsError && (
          <>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {visibleImages.map((image) => {
                const isOpened = openedCard === image.id;

                return (
                  <GalleryImageCard
                    key={image.id}
                    image={image}
                    isOpened={isOpened}
                    onToggle={handleToggleCard}
                    isRTL={isRTL}
                    t={t}
                  />
                );
              })}
            </div>

            {filteredImages.length === 0 && (
              <div className="border-app-border-gallery bg-app-surface-white/70 mt-10 rounded-[24px] border border-dashed px-6 py-12 text-center shadow-sm">
                <p className="text-app-text-main text-lg font-semibold">
                  {t('galleryImages.emptyTitle')}
                </p>
                <p className="text-app-text-soft mt-2 text-sm">
                  {t('galleryImages.emptyDescription')}
                </p>
              </div>
            )}

            {filteredImages.length > 0 && hasMoreImages && (
              <div className="mt-12 flex justify-center">
                <button
                  type="button"
                  onClick={handleLoadMore}
                  className="bg-app-cta-blue hover:bg-app-cta-blue-hover inline-flex min-w-55 cursor-pointer items-center justify-center gap-3 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(47,128,237,0.30)] transition-all duration-300 hover:-translate-y-1"
                >
                  {t('galleryImages.loadMore')}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

export default GalleryImagesSection;
