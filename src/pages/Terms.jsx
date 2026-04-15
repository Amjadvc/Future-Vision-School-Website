import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/i18n/useLanguage';
import { IoArrowBack, IoArrowForward } from 'react-icons/io5';

function Terms() {
  const navigate = useNavigate();
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  const lastUpdated = new Date('2026-01-01').toLocaleDateString(
    language === 'ar' ? 'ar-EG' : 'en-US',
    {
      year: 'numeric',
      month: 'long',
    },
  );

  return (
    <div className="text-app-text-main mx-auto max-w-4xl p-6">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 flex cursor-pointer items-center gap-1 py-2"
      >
        {isRTL ? <IoArrowForward size={18} /> : <IoArrowBack size={18} />}
        <span>{t('terms.back')}</span>
      </button>
      <h1 className="mb-4 text-3xl font-bold">{t('terms.title')}</h1>

      <p className="text-app-text-muted mb-6 text-sm">
        {t('terms.lastUpdated')} {lastUpdated}
      </p>

      <p className="mb-4">{t('terms.intro')}</p>

      <h2 className="mt-6 mb-2 text-xl font-semibold">
        {t('terms.sections.use.title')}
      </h2>
      <p>{t('terms.sections.use.desc')}</p>

      <h2 className="mt-6 mb-2 text-xl font-semibold">
        {t('terms.sections.responsibilities.title')}
      </h2>
      <p className="mb-2">{t('terms.sections.responsibilities.desc')}</p>
      <ul className="list-disc space-y-1 pl-6">
        <li>{t('terms.sections.responsibilities.items.accurate')}</li>
        <li>{t('terms.sections.responsibilities.items.legal')}</li>
      </ul>

      <h2 className="mt-6 mb-2 text-xl font-semibold">
        {t('terms.sections.registration.title')}
      </h2>
      <p>{t('terms.sections.registration.desc')}</p>

      <h2 className="mt-6 mb-2 text-xl font-semibold">
        {t('terms.sections.ip.title')}
      </h2>
      <p>{t('terms.sections.ip.desc')}</p>

      <h2 className="mt-6 mb-2 text-xl font-semibold">
        {t('terms.sections.liability.title')}
      </h2>
      <p className="mb-2">{t('terms.sections.liability.desc')}</p>
      <ul className="list-disc space-y-1 pl-6">
        <li>{t('terms.sections.liability.items.errors')}</li>
        <li>{t('terms.sections.liability.items.downtime')}</li>
      </ul>

      <h2 className="mt-6 mb-2 text-xl font-semibold">
        {t('terms.sections.changes.title')}
      </h2>
      <p>{t('terms.sections.changes.desc')}</p>

      <h2 className="mt-6 mb-2 text-xl font-semibold">
        {t('terms.sections.contact.title')}
      </h2>
      <p>{t('terms.sections.contact.desc')}</p>

      <p className="mt-6 font-semibold">{t('terms.footer')}</p>
    </div>
  );
}

export default Terms;
