import { useLanguage } from '../../i18n/useLanguage';

function LanguageToggle() {
  const { language, changeLanguage, t } = useLanguage();

  return (
    <div className="border-app-border-soft bg-app-surface-strong flex items-center rounded-full border p-1">
      <button
        onClick={() => changeLanguage('en')}
        className={`font-jakarta flex cursor-pointer items-center justify-center rounded-full px-3 py-1 text-[12px] font-bold uppercase transition ${
          language === 'en'
            ? 'text-app-text-link-active bg-app-surface-white'
            : 'text-app-text-toggle-muted'
        }`}
      >
        {t('header.english')}
      </button>

      <button
        onClick={() => changeLanguage('ar')}
        className={`font-jakarta flex cursor-pointer items-center justify-center rounded-full px-3 py-1 text-[12px] font-bold uppercase transition ${
          language === 'ar'
            ? 'text-app-text-link-active bg-app-surface-white'
            : 'text-app-text-toggle-muted'
        }`}
      >
        {t('header.arabic')}
      </button>
    </div>
  );
}

export default LanguageToggle;
