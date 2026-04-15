import { motion } from 'framer-motion';
import { useLanguage } from '@/i18n/useLanguage';
import { Link } from 'react-router-dom';

export function FooterLogo() {
  const { t, language } = useLanguage();

  const logoSrc =
    language === 'ar'
      ? '/assets/images/logos/logo-ar.png'
      : '/assets/images/logos/logo-en.png';

  return (
    <div className="space-y-6">
      <Link to="/">
        <motion.div
          whileHover={{ y: -2 }}
          transition={{ duration: 0.2 }}
          className="flex cursor-pointer items-center"
        >
          <figure className="w-35 pb-4">
            <img
              src={logoSrc}
              alt="logo"
              width="140"
              height="54"
              loading="lazy"
              decoding="async"
              className="w-full object-contain"
            />
          </figure>
        </motion.div>
      </Link>

      <p className="text-app-text-muted max-w-sm text-[15px] leading-7">
        {t('footer.description')}
      </p>
    </div>
  );
}
