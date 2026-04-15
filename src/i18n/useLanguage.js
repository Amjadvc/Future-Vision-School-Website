import { useState, useEffect, useCallback, useMemo } from 'react';
import i18n from './index';
import { useTranslation } from 'react-i18next';

export function useLanguage() {
  const { t } = useTranslation();
  const [language, setLanguage] = useState(i18n.language);

  const changeLanguage = useCallback((lng) => {
    i18n.changeLanguage(lng);
  }, []);

  useEffect(() => {
    const handleLanguageChanged = (lng) => setLanguage(lng);

    i18n.on('languageChanged', handleLanguageChanged);

    return () => {
      i18n.off('languageChanged', handleLanguageChanged);
    };
  }, []);

  useEffect(() => {
    const isArabic = language === 'ar';

    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    document.documentElement.lang = isArabic ? 'ar' : 'en';

    document.title = isArabic ? 'مدرسة رؤية المستقبل' : 'Future Vision School';
  }, [language]);

  return useMemo(
    () => ({
      t,
      language,
      changeLanguage,
    }),
    [t, language, changeLanguage],
  );
}
