import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

interface LanguageSwitcherProps {
  className?: string;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ className = '' }) => {
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={language === 'en' ? t('common.switchToArabic') : t('common.switchToEnglish')}
      className={`inline-flex items-center justify-center gap-1.5 min-h-[36px] min-[375px]:min-h-[40px] px-2.5 min-[375px]:px-3 py-1.5 rounded-xl border border-forest/20 dark:border-lightgreen/20 bg-white/70 dark:bg-navy-light/60 text-navy dark:text-softwhite hover:border-solar hover:bg-solar/15 text-xs sm:text-sm font-semibold transition-colors ${className}`}
    >
      <Globe className="w-4 h-4 text-forest dark:text-solar shrink-0" aria-hidden="true" />
      <span>{language === 'en' ? t('common.switchToArabic') : t('common.switchToEnglish')}</span>
    </button>
  );
};
