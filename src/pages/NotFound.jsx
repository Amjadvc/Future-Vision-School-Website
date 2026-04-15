import { Link } from 'react-router-dom';
import { useLanguage } from '@/i18n/useLanguage';

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      <img
        src="/assets/images/logos/logo.png"
        alt={t('notFound.logoAlt')}
        className="mb-8 h-20 w-auto object-contain"
      />

      <h1 className="bg-linear-to-r from-orange-500 to-blue-600 bg-clip-text text-[30px] leading-none font-extrabold text-transparent sm:text-[35px]">
        404
      </h1>

      <h2 className="text-brand-navy mt-4 text-2xl font-semibold sm:text-3xl">
        {t('notFound.title')}
      </h2>

      <p className="mt-3 max-w-md text-sm text-gray-500 sm:text-base">
        {t('notFound.description')}
      </p>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <Link
          to="/"
          className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
        >
          {t('notFound.homeButton')}
        </Link>

        <Link
          to="/contact"
          className="rounded-lg border border-gray-300 px-6 py-3 font-medium text-gray-700 transition hover:border-blue-600 hover:text-blue-600"
        >
          {t('notFound.contactButton')}
        </Link>
      </div>

      <p className="text-app-text-dark-soft mt-10 text-xs">
        {t('notFound.schoolName')}
      </p>
    </div>
  );
}
