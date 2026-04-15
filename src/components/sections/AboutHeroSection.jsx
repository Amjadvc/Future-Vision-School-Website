import { motion } from 'framer-motion';
import PageTitle from '../ui/PageTitle';
import PageDescrption from '../ui/PageDescrption';
import StatsCardsUI from '../ui/StatsCardsUI';
import Badge from '../ui/Badge';
import { useLanguage } from '@/i18n/useLanguage';

const contentContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const contentItem = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

function AboutHeroSection() {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  return (
    <motion.section
      className="bg-app-surface-white relative overflow-hidden px-4 pt-10 pb-15 lg:px-10 lg:pt-20 lg:pb-20"
      variants={contentContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="relative z-10 container mx-auto flex flex-col items-center justify-center gap-4 lg:gap-8">
        <motion.div variants={contentItem}>
          <Badge
            text={t('aboutHero.badge')}
            icon="/assets/images/icons/badge-check.svg"
            iconLable={t('aboutHero.badgeIconLabel')}
            className="bg-app-icon-blue-soft text-app-text-link-blue border border-[rgba(43,140,238,0.2)] px-3 py-1.5 text-[14px]"
          />
        </motion.div>

        <motion.div
          variants={contentItem}
          className="flex flex-col items-center justify-center gap-1.25 lg:gap-6"
        >
          <PageTitle
            title={t('aboutHero.title')}
            highlight={t('aboutHero.highlight')}
            className={`text-center text-[36px] md:text-[36px] lg:text-[60px] ${
              isRTL ? 'leading-[1.4]' : ''
            }`}
          />

          <PageDescrption
            text={t('aboutHero.description')}
            className="max-w-175 text-center"
          />
        </motion.div>

        <motion.div variants={contentItem}>
          <StatsCardsUI />
        </motion.div>
      </div>

      <div className="bg-brand-sky/5 absolute -top-75 left-1/2 z-0 h-150 w-250 -translate-x-1/2 rounded-[9999px] blur-[32px]" />
      <div className="bg-brand-orange/5 absolute -bottom-33.25 -left-2 z-0 h-100 w-100 rounded-[9999px] blur-[32px]" />
    </motion.section>
  );
}

export default AboutHeroSection;
