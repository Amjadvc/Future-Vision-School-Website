import { useMemo, useState } from 'react';
import SectionHeader from '../ui/SectionHeader';
import { useLanguage } from '@/i18n/useLanguage';

const eventImages = [
  {
    id: 1,
    src: '/assets/images/gallery/event-3.webp',
    category: 'academics',
    titleKey: 'event3',
  },
  {
    id: 2,
    src: '/assets/images/gallery/event-11.webp',
    category: 'sports',
    titleKey: 'event11',
  },
  {
    id: 3,
    src: '/assets/images/gallery/event-6.webp',
    category: 'academics',
    titleKey: 'event6',
  },
  {
    id: 4,
    src: '/assets/images/gallery/event-14.webp',
    category: 'events',
    titleKey: 'event14',
  },
  {
    id: 5,
    src: '/assets/images/gallery/event-1.webp',
    category: 'academics',
    titleKey: 'event1',
  },
  {
    id: 6,
    src: '/assets/images/gallery/event-12.webp',
    category: 'sports',
    titleKey: 'event12',
  },
  {
    id: 7,
    src: '/assets/images/gallery/event-8.webp',
    category: 'academics',
    titleKey: 'event8',
  },
  {
    id: 8,
    src: '/assets/images/gallery/event-16.webp',
    category: 'events',
    titleKey: 'event16',
  },
  {
    id: 9,
    src: '/assets/images/gallery/event-4.webp',
    category: 'academics',
    titleKey: 'event4',
  },
  {
    id: 10,
    src: '/assets/images/gallery/event-10.webp',
    category: 'sports',
    titleKey: 'event10',
  },
  {
    id: 11,
    src: '/assets/images/gallery/event-2.webp',
    category: 'academics',
    titleKey: 'event2',
  },
  {
    id: 12,
    src: '/assets/images/gallery/event-15.webp',
    category: 'events',
    titleKey: 'event15',
  },
  {
    id: 13,
    src: '/assets/images/gallery/event-7.webp',
    category: 'academics',
    titleKey: 'event7',
  },
  {
    id: 14,
    src: '/assets/images/gallery/event-13.webp',
    category: 'sports',
    titleKey: 'event13',
  },
  {
    id: 15,
    src: '/assets/images/gallery/event-5.webp',
    category: 'academics',
    titleKey: 'event5',
  },
  {
    id: 16,
    src: '/assets/images/gallery/event-17.webp',
    category: 'events',
    titleKey: 'event17',
  },
  {
    id: 17,
    src: '/assets/images/gallery/event-9.webp',
    category: 'academics',
    titleKey: 'event9',
  },
];
const filters = ['all', 'academics', 'sports', 'events'];
const INITIAL_ITEMS = 6;
const LOAD_MORE_STEP = 6;

function GalleryImgesSection() {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  const [activeFilter, setActiveFilter] = useState('all');
  const [openedCard, setOpenedCard] = useState(null);
  const [loadMoreCount, setLoadMoreCount] = useState(0);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const filteredImages = useMemo(() => {
    if (activeFilter === 'all') return eventImages;
    return eventImages.filter((img) => img.category === activeFilter);
  }, [activeFilter]);

  const visibleCount = Math.min(
    INITIAL_ITEMS + loadMoreCount * LOAD_MORE_STEP,
    filteredImages.length,
  );

  const visibleImages = useMemo(() => {
    return filteredImages.slice(0, visibleCount);
  }, [filteredImages, visibleCount]);

  const hasMoreImages = visibleCount < filteredImages.length;

  const getCardHeight = (id) => {
    const heights = [
      'h-[260px]',
      'h-[320px]',
      'h-[280px]',
      'h-[360px]',
      'h-[300px]',
      'h-[250px]',
    ];
    return heights[id % heights.length];
  };

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    setOpenedCard(null);
    setIsLoadingMore(false);
    setLoadMoreCount(0);
  };

  const handleToggleCard = (id) => {
    setOpenedCard((prev) => (prev === id ? null : id));
  };

  const handleLoadMore = () => {
    if (isLoadingMore || !hasMoreImages) return;

    setIsLoadingMore(true);

    setTimeout(() => {
      setLoadMoreCount((prev) => prev + 1);
      setIsLoadingMore(false);
    }, 800);
  };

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

          <div className="sm:border-app-border-muted mx-auto flex w-fit items-center justify-center gap-1 rounded-full sm:flex-wrap sm:gap-3 sm:border sm:bg-white/80 sm:p-2 sm:shadow-[0_10px_30px_rgba(31,71,136,0.08)] sm:backdrop-blur-md lg:mx-0">
            {filters.map((filter) => {
              const isActive = activeFilter === filter;

              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => handleFilterChange(filter)}
                  className={`flex cursor-pointer items-center rounded-full px-5 py-2.5 text-[13px] font-semibold transition-all duration-300 sm:text-sm ${
                    isActive
                      ? 'bg-app-cta-blue text-white shadow-[0_6px_15px_rgba(47,128,237,0.35)]'
                      : 'text-brand-slate hover:text-app-cta-blue hover:bg-app-page-background bg-transparent'
                  }`}
                >
                  {t(`galleryImages.filters.${filter}`)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visibleImages.map((image) => {
            const isOpened = openedCard === image.id;

            return (
              <div
                key={image.id}
                className={`group relative overflow-hidden rounded-[28px] border border-white/50 bg-white shadow-[0_12px_40px_rgba(16,24,40,0.10)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(16,24,40,0.16)] ${getCardHeight(image.id)}`}
              >
                <img
                  src={image.src}
                  alt={t(`galleryImages.titles.${image.titleKey}`)}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 md:group-hover:scale-110"
                />

                <div
                  className={`from-app-overlay-dark/85 via-app-overlay-dark/30 absolute inset-0 bg-linear-to-t to-transparent transition-all duration-300 ${
                    isOpened ? 'opacity-100' : 'opacity-90'
                  }`}
                />

                <div
                  className={`absolute top-4 ${isRTL ? 'right-4' : 'left-4'}`}
                >
                  <span className="bg-app-overlay-neutral/15 rounded-full border border-white/20 px-3 py-1 text-xs font-semibold tracking-wide text-white backdrop-blur-md">
                    {t(`galleryImages.categories.${image.category}`)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleToggleCard(image.id)}
                  className={`bg-app-overlay-neutral/30 absolute top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white backdrop-blur-md transition-all duration-300 md:hidden ${
                    isRTL ? 'left-4' : 'right-4'
                  }`}
                  aria-label={
                    isOpened
                      ? t('galleryImages.toggleHide')
                      : t('galleryImages.toggleShow')
                  }
                >
                  <span className="text-sm font-bold">
                    {isOpened ? '−' : '+'}
                  </span>
                </button>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div
                    className={`transition-all duration-500 ${
                      isOpened
                        ? 'translate-y-0'
                        : 'translate-y-4 md:translate-y-4'
                    } md:group-hover:translate-y-0`}
                  >
                    <p className="mb-1 text-lg font-semibold text-white">
                      {t(`galleryImages.titles.${image.titleKey}`)}
                    </p>

                    <p
                      className={`max-w-[90%] text-sm text-white/75 transition-all duration-500 ${
                        isOpened ? 'max-h-24 opacity-100' : 'max-h-0 opacity-0'
                      } md:max-h-24 md:opacity-0 md:group-hover:opacity-100`}
                    >
                      {t(`galleryImages.descriptions.${image.titleKey}`)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredImages.length === 0 && (
          <div className="border-app-border-gallery mt-10 rounded-[24px] border border-dashed bg-white/70 px-6 py-12 text-center shadow-sm">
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
              disabled={isLoadingMore}
              className="bg-app-cta-blue hover:bg-app-cta-blue-hover inline-flex min-w-55 cursor-pointer items-center justify-center gap-3 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(47,128,237,0.30)] transition-all duration-300 hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-80"
            >
              {isLoadingMore ? (
                <>
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  {t('galleryImages.loading')}
                </>
              ) : (
                t('galleryImages.loadMore')
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default GalleryImgesSection;
