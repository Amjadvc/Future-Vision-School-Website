import { useState } from 'react';
import { motion } from 'framer-motion';
import Badge from '../ui/Badge';
import PageTitle from '../ui/PageTitle';
import PageDescrption from '../ui/PageDescrption';
import ButtonGroup from '../layout/ButtonGroup';
import ButtonLink from '../ui/ButtonLink';
import TrustSection from './TrustSection';
import VideoModal from '../ui/VideoModal';
import { useLanguage } from '../../i18n/useLanguage';

const HeroSection = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const handleCampusTourClick = () => {
    setIsVideoOpen(true);
  };

  return (
    <>
      <section className="hero bg-app-page-background relative overflow-hidden px-4 py-15 lg:px-10 lg:py-20">
        <div className="container mx-auto flex flex-col items-center justify-between gap-10 lg:flex-row lg:gap-12">
          <HeroContent onCampusTourClick={handleCampusTourClick} />
          <HeroImage />
        </div>

        <BackgroundDecorations />
      </section>

      <VideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        videoSrc="/assets/video/tour.mp4"
      />
    </>
  );
};

const HeroContent = ({ onCampusTourClick }) => {
  const { t } = useLanguage();
  return (
    <div className="hero-content z-20 flex w-full flex-col items-center gap-4 md:gap-6 lg:w-1/2 lg:items-start lg:gap-8">
      <div>
        <Badge
          variant="primary"
          text={t('hero.badge')}
          className="text-brand-orange bg-brand-orange/10 border border-[rgba(255,140,0,0.2)] px-3 py-1 text-[14px]"
        >
          <motion.span
            className="bg-brand-orange block h-2 w-2 rounded-full"
            animate={{ scale: [1, 1.4, 1] }}
            transition={{
              duration: 1,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </Badge>
      </div>

      <div className="flex flex-col items-center justify-center gap-1.25 lg:items-start lg:gap-8">
        <PageTitle
          title={t('hero.title')}
          highlight={t('hero.highlight')}
          className="text-center text-[36px] md:text-[40px] lg:text-start lg:text-[55px] xl:text-[72px]"
        />
        <PageDescrption
          text={t('hero.description')}
          className="text-center lg:text-start"
        />
      </div>

      <div className="w-full">
        <HeroButtons onCampusTourClick={onCampusTourClick} />
      </div>

      <div className="hidden lg:block">
        <TrustSection />
      </div>
    </div>
  );
};

const HeroButtons = ({ onCampusTourClick }) => {
  const { t } = useLanguage();
  return (
    <ButtonGroup className="justify-center lg:justify-start">
      <ButtonLink
        to="/register-student"
        label={t('hero.applyNow')}
        variant="primary"
      />
      <ButtonLink
        label={t('hero.campusTour')}
        variant="secondary"
        icon="/assets/images/play.png"
        onClick={onCampusTourClick}
      />
    </ButtonGroup>
  );
};

const HeroImage = () => {
  return (
    <div className="hero-img flex w-full justify-center lg:w-1/2 lg:justify-end">
      <div className="relative flex w-full flex-col items-center justify-center">
        <HeroImageCard />
        <div className="block pt-8 lg:hidden">
          <TrustSection />
        </div>
        <FloatingShape />
      </div>
    </div>
  );
};

const HeroImageCard = () => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const { t, language } = useLanguage();

  const handlePlayClick = () => {
    setIsVideoPlaying(true);
  };

  const handleVideoEnd = () => {
    setIsVideoPlaying(false);
  };

  return (
    <div
      className={`bg-app-surface-soft border-app-border-soft relative z-10 aspect-16/10 w-full max-w-165 origin-center overflow-hidden rounded-4xl shadow-[0px_31px_19px_-22px_rgba(0,0,0,0.25)] transition-all duration-300 lg:scale-[0.98] ${
        language === 'ar' ? 'lg:-rotate-2' : 'lg:rotate-2'
      } lg:hover:scale-100 lg:hover:rotate-0`}
    >
      {!isVideoPlaying ? (
        <>
          <img
            src="/assets/images/home-hero.webp"
            alt={t('hero.heroImageAlt')}
            width="1280"
            height="786"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(rgba(123, 75, 22, 0.15), rgba(249, 115, 22, 0.08), rgba(30, 64, 175, 0.05))',
            }}
          />
          <PlayButton onClick={handlePlayClick} />
        </>
      ) : (
        <video
          src="/assets/video/hero.webm"
          autoPlay
          controls
          preload="metadata"
          poster="/assets/images/home-hero.webp"
          onEnded={handleVideoEnd}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  );
};

const PlayButton = ({ onClick }) => {
  const { t } = useLanguage();
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={t('hero.openSchoolVideo')}
      className="bg-app-overlay-neutral/40 hover:bg-app-overlay-neutral/55 absolute top-1/2 left-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 backdrop-blur-md transition-all duration-300 outline-none hover:scale-110"
    >
      <img
        src="/assets/images/play-video.png"
        width="20"
        height="20"
        alt={t('hero.playVideo')}
      />
    </button>
  );
};

const FloatingShape = () => {
  const { language } = useLanguage();

  return (
    <div
      className={`floating-shape bg-brand-orange absolute -top-4.5 left-1/2 hidden h-24 w-24 -translate-x-1/2 rounded-4xl opacity-80 lg:block lg:translate-x-0 ${
        language === 'ar'
          ? 'lg:-top-12.25 lg:-right-11.75 lg:left-auto lg:-rotate-12'
          : 'lg:-top-12.25 lg:-left-11.75 lg:rotate-12'
      }`}
    ></div>
  );
};

const BackgroundDecorations = () => {
  const { language } = useLanguage();

  return (
    <>
      <div
        className={`bg-brand-orange/5 absolute top-[54%] z-10 h-150 w-150 rounded-[9999px] blur-[32px] ${
          language === 'ar' ? 'left-[66%]' : 'right-[66%]'
        }`}
      ></div>

      <div
        className={`bg-brand-sky/5 absolute -top-100 z-0 h-150 w-150 rounded-[9999px] blur-[32px] ${
          language === 'ar' ? '-left-16.75' : '-right-16.75'
        }`}
      ></div>
    </>
  );
};

export default HeroSection;
