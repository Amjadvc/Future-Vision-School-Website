import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/i18n/useLanguage';
import { IoArrowBack, IoArrowForward } from 'react-icons/io5';

function Privacy() {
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
        <span>{t('privacy.back')}</span>
      </button>

      <h1 className="mb-4 text-3xl font-bold">{t('privacy.title')}</h1>

      <p className="text-app-text-muted mb-6 text-sm">
        {t('privacy.lastUpdated')} {lastUpdated}
      </p>

      <p className="mb-4">{t('privacy.intro')}</p>

      <h2 className="mt-6 mb-2 text-xl font-semibold">
        {t('privacy.sections.collect.title')}
      </h2>
      <p className="mb-2">{t('privacy.sections.collect.desc')}</p>
      <ul className="list-disc space-y-1 pl-6">
        <li>{t('privacy.sections.collect.items.student')}</li>
        <li>{t('privacy.sections.collect.items.parent')}</li>
        <li>{t('privacy.sections.collect.items.documents')}</li>
        <li>{t('privacy.sections.collect.items.forms')}</li>
      </ul>

      <h2 className="mt-6 mb-2 text-xl font-semibold">
        {t('privacy.sections.use.title')}
      </h2>
      <p className="mb-2">{t('privacy.sections.use.desc')}</p>
      <ul className="list-disc space-y-1 pl-6">
        <li>{t('privacy.sections.use.items.registration')}</li>
        <li>{t('privacy.sections.use.items.communication')}</li>
        <li>{t('privacy.sections.use.items.tracking')}</li>
        <li>{t('privacy.sections.use.items.improvement')}</li>
      </ul>

      <h2 className="mt-6 mb-2 text-xl font-semibold">
        {t('privacy.sections.protection.title')}
      </h2>
      <p>{t('privacy.sections.protection.desc')}</p>

      <h2 className="mt-6 mb-2 text-xl font-semibold">
        {t('privacy.sections.sharing.title')}
      </h2>
      <p>{t('privacy.sections.sharing.desc')}</p>

      <h2 className="mt-6 mb-2 text-xl font-semibold">
        {t('privacy.sections.cookies.title')}
      </h2>
      <p>{t('privacy.sections.cookies.desc')}</p>

      <h2 className="mt-6 mb-2 text-xl font-semibold">
        {t('privacy.sections.rights.title')}
      </h2>
      <p className="mb-2">{t('privacy.sections.rights.desc')}</p>
      <ul className="list-disc space-y-1 pl-6">
        <li>{t('privacy.sections.rights.items.access')}</li>
        <li>{t('privacy.sections.rights.items.delete')}</li>
      </ul>

      <h2 className="mt-6 mb-2 text-xl font-semibold">
        {t('privacy.sections.contact.title')}
      </h2>
      <p>{t('privacy.sections.contact.desc')}</p>

      <p className="mt-6 font-semibold">{t('privacy.footer')}</p>
    </div>
  );
}

export default Privacy;
