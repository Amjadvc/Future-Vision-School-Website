import { Link } from 'react-router-dom';
import { useLanguage } from '@/i18n/useLanguage';

export function FooterQuickLinks() {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  const quickLinks = [
    { id: 'home', to: '/' },
    { id: 'about', to: '/about' },
    { id: 'academicPrograms', to: '/academic-programs' },
    { id: 'gallery', to: '/gallery' },
    { id: 'contact', to: '/contact' },
  ];

  return (
    <div>
      <h3 className="text-app-text-link-strong mb-4 text-[18px] font-bold tracking-[0.18em] uppercase">
        {t('footer.quickLinksTitle')}
      </h3>

      <ul className="space-y-3">
        {quickLinks.map((link) => (
          <li key={link.id}>
            <Link
              to={link.to}
              className="group hover:text-brand-amber text-app-text-muted inline-flex items-center text-[15px] transition-colors duration-300"
            >
              <span
                className={`bg-brand-amber h-px w-0 transition-all duration-300 group-hover:w-4 ${
                  isRTL ? 'ml-0 group-hover:ml-2' : 'mr-0 group-hover:mr-2'
                }`}
              />
              {t(`footer.quickLinks.${link.id}`)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
