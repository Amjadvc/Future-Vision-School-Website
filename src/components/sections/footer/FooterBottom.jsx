import { useLanguage } from '@/i18n/useLanguage';
import { Link } from 'react-router-dom';

export function FooterBottom() {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';
  const currentYear = new Date().getFullYear();

  const bottomLinks = [
    { id: 'privacyPolicy', href: '/privacy' },
    { id: 'termsOfService', href: '/terms' },
  ];

  return (
    <div className="border-app-border-soft mt-8 border-t pt-8">
      <div
        className={`flex flex-col items-center justify-between gap-4 text-center md:flex-row ${
          isRTL ? 'md:text-right' : 'md:text-left'
        }`}
      >
        <p className="text-app-text-subtle text-[14px]">
          {t('footer.copyright', { year: currentYear })}
        </p>

        <div className="text-app-text-subtle flex flex-wrap items-center justify-center gap-5 text-[14px] md:justify-end">
          {bottomLinks.map((link) => (
            <Link
              key={link.id}
              to={link.href}
              className="hover:text-app-text-link-strong transition-colors duration-300"
            >
              {t(`footer.bottomLinks.${link.id}`)}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
