import { motion } from 'framer-motion';
import { useLanguage } from '../../i18n/useLanguage';

const DownloadButton = ({
  icon: Icon,
  storeText,
  platformText,
  className = '',
}) => {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  return (
    <motion.button
      whileHover={{ scale: 1.01, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className={`dark:bg-app-overlay-neutral dark:hover:bg-app-overlay-neutral/90 bg-brand-navy hover:bg-brand-navy/95 flex w-fit cursor-pointer items-center justify-between gap-3 rounded-xl px-6 py-4 text-white shadow-lg ring-1 ring-white/30 backdrop-blur-md transition-all duration-100 sm:w-fit dark:ring-white/10 ${isRTL ? 'flex-row-reverse' : ''} ${className}`}
    >
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 backdrop-blur-sm dark:bg-white/15">
        <Icon className="h-5 w-5 text-white" />
      </div>

      <div
        className={`flex items-center gap-2.5 sm:block ${
          isRTL ? 'text-right' : 'text-left'
        }`}
      >
        <p className="dark:text-app-text-on-dark-soft text-xs text-white/80">
          {storeText}
        </p>
        <p className="text-lg font-semibold text-white">{platformText}</p>
      </div>
    </motion.button>
  );
};

export default DownloadButton;
