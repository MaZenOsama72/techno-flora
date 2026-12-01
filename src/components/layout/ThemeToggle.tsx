import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { useLanguage } from '../../hooks/useLanguage';

interface ThemeToggleProps {
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className = '' }) => {
  const { isDark, toggleTheme } = useTheme();
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? t('common.toggleThemeLight') : t('common.toggleThemeDark')}
      className={`inline-flex items-center justify-center w-9 h-9 min-[375px]:w-10 min-[375px]:h-10 rounded-xl border border-forest/20 dark:border-lightgreen/20 bg-white/70 dark:bg-navy-light/60 text-navy dark:text-solar hover:border-solar hover:bg-solar/15 transition-colors shrink-0 ${className}`}
    >
      {isDark ? (
        <Sun className="w-4 h-4" aria-hidden="true" />
      ) : (
        <Moon className="w-4 h-4" aria-hidden="true" />
      )}
    </button>
  );
};
