import { useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

import { useLanguage } from '../../i18n/useLanguage';
import { servicesData } from '@/data/servicesData';
import SectionHeader from './SectionHeader';
import ServiceCard from './ServiceCard';

const OVERLAY_CLASS_MAP = {
  'bg-app-icon-blue-soft': 'bg-blue-300/30',
  'bg-app-icon-orange-soft': 'bg-orange-300/30',
  'bg-app-icon-green-soft': 'bg-green-300/30',
  'bg-app-icon-purple-soft': 'bg-purple-300/30',
  'bg-app-icon-rose-soft': 'bg-rose-300/30',
};

export default function ServicesSlider() {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  const swiperRef = useRef(null);
  const [, setActiveIndex] = useState(0);

  const translatedServices = useMemo(() => {
    return servicesData.map((service) => ({
      ...service,
      title: t(`services.items.${service.key}.title`),
      description: t(`services.items.${service.key}.description`),
    }));
  }, [t]);

  if (!translatedServices.length) return null;

  const getOverlayClass = (iconColor) =>
    OVERLAY_CLASS_MAP[iconColor] || 'bg-black/20';

  return (
    <div className="w-full" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="mb-12 flex flex-col justify-center gap-6 md:flex-row md:items-end lg:justify-between">
        <SectionHeader
          subtitle={t('services.subtitle')}
          title={t('services.title')}
          align="left"
          variant="primary"
        />

        <div className="hidden gap-4 lg:flex">
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label={t('services.prevSlide')}
            className="group border-app-border-soft bg-app-surface-white hover:bg-app-surface-hover flex h-12.5 w-12.5 cursor-pointer items-center justify-center rounded-full border p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md active:scale-95"
          >
            {isRTL ? (
              <ChevronRight className="text-app-text-muted h-5 w-5 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:scale-110" />
            ) : (
              <ChevronLeft className="text-app-text-muted h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:scale-110" />
            )}
          </button>

          <button
            onClick={() => swiperRef.current?.slideNext()}
            aria-label={t('services.nextSlide')}
            className="group bg-app-cta-blue hover:bg-app-cta-blue-hover flex h-12.5 w-12.5 cursor-pointer items-center justify-center rounded-full p-4 text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl active:scale-95"
          >
            {isRTL ? (
              <ChevronLeft className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:scale-110" />
            ) : (
              <ChevronRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:scale-110" />
            )}
          </button>
        </div>
      </div>

      <div className="relative w-full overflow-hidden">
        <Swiper
          key={isRTL ? 'rtl' : 'ltr'}
          modules={[Pagination, A11y, Autoplay]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={(swiper) => {
            setActiveIndex(swiper.realIndex);
          }}
          loop
          speed={700}
          dir={isRTL ? 'rtl' : 'ltr'}
          slidesPerView={1}
          spaceBetween={16}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 16,
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 24,
            },
            1280: {
              slidesPerView: 3,
              spaceBetween: 28,
            },
          }}
          pagination={{
            clickable: true,
            el: '.services-swiper-pagination',
            bulletClass:
              'services-swiper-bullet inline-block h-3 w-3 cursor-pointer rounded-full bg-app-surface-peach transition-all duration-300 hover:bg-app-surface-peach-soft',
            bulletActiveClass:
              '!w-10 !rounded-full !bg-brand-orange services-swiper-bullet-active',
          }}
          className="services-swiper overflow-visible!"
        >
          {translatedServices.map((service, index) => (
            <SwiperSlide key={service.key} className="h-auto! py-2">
              <div className="service-slide-inner h-full">
                <ServiceCard
                  service={service}
                  index={index}
                  visibleCards={3}
                  isRTL={isRTL}
                  overlayClass={getOverlayClass(service.iconColor)}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="services-swiper-pagination mt-8 flex justify-center gap-3" />
    </div>
  );
}
