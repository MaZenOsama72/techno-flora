import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Logo } from '../../assets/Logo';
import { SITE_CONFIG } from '../../config/site';
import { useLanguage } from '../../hooks/useLanguage';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';
import { Button } from '../ui/Button';

export const Navbar: React.FC = () => {
  const { t, isRtl } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const slideOffset = isRtl ? '-100%' : '100%';

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-surface border-b border-forest/10 dark:border-lightgreen/10 shadow-soft dark:shadow-soft-dark'
          : 'bg-softwhite/85 dark:bg-navy-deep/85 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:start-4 focus:z-50 px-4 py-2 rounded-xl bg-solar text-navy font-semibold"
      >
        {t('common.skipToContent')}
      </a>

      <nav
        aria-label="Primary"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3"
      >
        <a
          href="#home"
          className="shrink-0 flex items-center rounded-xl focus-visible:outline-solar"
          aria-label={t('common.brandName')}
        >
          <Logo variant="auto" className="h-9 sm:h-10 w-auto" />
        </a>

        {/* Desktop navigation */}
        <ul className="hidden xl:flex items-center gap-1 2xl:gap-2">
          {SITE_CONFIG.navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="px-2.5 py-2 rounded-lg text-sm font-medium text-navy/85 hover:text-forest hover:bg-lightgreen/60 dark:text-softwhite/85 dark:hover:text-solar dark:hover:bg-navy-light/50 transition-colors whitespace-nowrap"
              >
                {t(item.labelKey)}
              </a>
            </li>
          ))}
        </ul>

        {/* Right controls */}
        <div className="flex items-center gap-2 shrink-0">
          <LanguageSwitcher />
          <ThemeToggle />
          <Button
            href="#contact"
            size="sm"
            variant="primary"
            className="hidden sm:inline-flex whitespace-nowrap"
          >
            <span>{t('common.getQuote')}</span>
            <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
          </Button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t('common.closeMenu') : t('common.openMenu')}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-forest/20 dark:border-lightgreen/20 bg-white/75 dark:bg-navy-light/60 text-navy dark:text-softwhite hover:border-solar transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile slide-in menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-navy-deep/60 backdrop-blur-sm xl:hidden"
              aria-hidden="true"
            />
            <motion.div
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label={t('common.openMenu')}
              initial={prefersReducedMotion ? { opacity: 0 } : { x: slideOffset }}
              animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { x: slideOffset }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 bottom-0 end-0 z-50 w-[85vw] max-w-sm bg-softwhite dark:bg-navy-deep border-s border-forest/15 dark:border-lightgreen/15 shadow-2xl flex flex-col justify-between p-6 xl:hidden overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-forest/10 dark:border-lightgreen/10">
                  <Logo variant="auto" className="h-9 w-auto" />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label={t('common.closeMenu')}
                    className="w-10 h-10 inline-flex items-center justify-center rounded-xl border border-forest/20 dark:border-lightgreen/20 text-navy dark:text-softwhite"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <ul className="mt-6 space-y-1.5">
                  {SITE_CONFIG.navItems.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={handleLinkClick}
                        className="flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium text-navy dark:text-softwhite hover:bg-lightgreen/70 dark:hover:bg-navy-light/70 transition-colors"
                      >
                        <span>{t(item.labelKey)}</span>
                        <ArrowUpRight className="w-4 h-4 opacity-50 rtl:-scale-x-100" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-forest/10 dark:border-lightgreen/10 space-y-3 safe-bottom">
                <Button
                  href="#contact"
                  onClick={handleLinkClick}
                  variant="primary"
                  size="lg"
                  className="w-full"
                >
                  <span>{t('common.getQuote')}</span>
                  <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
                </Button>
                <p className="text-xs text-center text-navy/65 dark:text-lightgreen/70">
                  {t('common.brandLine')}
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};
