import { motion } from 'framer-motion';
import DownloadButton from '../ui/DownloadButton';
import { Apple, Play } from 'lucide-react';
import { useLanguage } from '../../i18n/useLanguage';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const AppDownloadContent = () => {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  const stats = [
    { value: '50K+', label: t('appDownload.stats.downloads') },
    { value: '4.9', label: t('appDownload.stats.rating') },
    { value: '24/7', label: t('appDownload.stats.support') },
  ];

  return (
    <motion.div
      className={`flex w-full max-w-xl flex-col text-center lg:w-1/2 ${
        isRTL ? 'lg:text-right' : 'lg:text-left'
      }`}
      variants={staggerContainer}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <motion.h2
        variants={fadeInUp}
        className="mb-6 text-[35px] leading-tight font-bold text-white md:text-[36px] lg:text-[45px]"
      >
        {t('appDownload.title')}
      </motion.h2>

      <motion.p
        variants={fadeInUp}
        className="mb-10 text-lg leading-relaxed text-blue-50 md:text-xl"
      >
        {t('appDownload.description')}
      </motion.p>

      <motion.div
        variants={fadeInUp}
        className="flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start"
      >
        <DownloadButton
          icon={Apple}
          storeText={t('appDownload.appStoreText')}
          platformText={t('appDownload.appStorePlatform')}
        />
        <DownloadButton
          icon={Play}
          storeText={t('appDownload.googlePlayText')}
          platformText={t('appDownload.googlePlayPlatform')}
          iconClassName="fill-current"
        />
      </motion.div>

      <motion.div
        variants={fadeInUp}
        className="mt-12 flex items-center justify-center gap-8 lg:justify-start"
      >
        {stats.map((stat, i) => (
          <div key={i} className="text-center">
            <p className="text-2xl font-bold text-white">{stat.value}</p>
            <p className="text-sm text-blue-100">{stat.label}</p>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default AppDownloadContent;
