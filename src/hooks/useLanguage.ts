import { useCallback, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { applyDocumentLanguage, LANGUAGE_STORAGE_KEY } from '../lib/i18n';
import type { SupportedLanguage } from '../config/site';

export function useLanguage() {
  const { i18n, t } = useTranslation();
  const language: SupportedLanguage = i18n.language === 'ar' ? 'ar' : 'en';
  const isRtl = language === 'ar';

  useEffect(() => {
    applyDocumentLanguage(language, t('seo.title'), t('seo.description'));
  }, [language, t]);

  const setLanguage = useCallback(
    (nextLang: SupportedLanguage) => {
      if (nextLang === language) return;
      try {
        window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLang);
      } catch {
        // Ignore storage write errors
      }
      void i18n.changeLanguage(nextLang);
    },
    [i18n, language],
  );

  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  }, [language, setLanguage]);

  return {
    language,
    isRtl,
    setLanguage,
    toggleLanguage,
    t,
  };
}
