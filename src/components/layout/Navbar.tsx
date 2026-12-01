import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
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
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  // Lock background page scroll (including Lenis) while drawer is open
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    if (mobileOpen) {
      html.style.overflow = 'hidden';
      body.style.overflow = 'hidden';
      window.dispatchEvent(new CustomEvent('techno-flora:drawer-toggle', { detail: { open: true } }));
      const focusTimer = window.setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 40);
      return () => {
        window.clearTimeout(focusTimer);
        html.style.overflow = '';
        body.style.overflow = '';
        window.dispatchEvent(
          new CustomEvent('techno-flora:drawer-toggle', { detail: { open: false } }),
        );
      };
    }

    html.style.overflow = '';
    body.style.overflow = '';
    window.dispatchEvent(new CustomEvent('techno-flora:drawer-toggle', { detail: { open: false } }));
    return undefined;
  }, [mobileOpen]);

  // Auto-close mobile drawer if viewport crosses desktop breakpoint
  useEffect(() => {
    const media = window.matchMedia('(min-width: 1280px)');
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileOpen(false);
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const closeDrawer = () => {
    setMobileOpen(false);
  };

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const slideOffset = isRtl ? '-100%' : '100%';

  const drawerContent = (
    <AnimatePresence>
      {mobileOpen && (
        <>
          {/* Full-viewport backdrop overlay */}
          <motion.div
            key="mobile-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
            onClick={closeDrawer}
            className="fixed inset-0 z-[90] bg-navy-deep/70 backdrop-blur-sm xl:hidden"
            aria-hidden="true"
          />

          {/* Slide-in navigation drawer rendered at document.body level */}
          <motion.aside
            key="mobile-drawer-panel"
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={t('common.openMenu')}
            dir={isRtl ? 'rtl' : 'ltr'}
            initial={prefersReducedMotion ? { opacity: 0 } : { x: slideOffset }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: slideOffset }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed inset-y-0 z-[100] w-[min(86vw,22rem)] h-[100dvh] bg-softwhite dark:bg-navy-deep shadow-2xl flex flex-col justify-between p-5 sm:p-6 xl:hidden overflow-y-auto overscroll-contain ${
              isRtl
                ? 'left-0 border-r border-forest/15 dark:border-lightgreen/15'
                : 'right-0 border-l border-forest/15 dark:border-lightgreen/15'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-forest/10 dark:border-lightgreen/10">
                <a
                  href="#home"
                  onClick={handleLinkClick}
                  className="shrink-0 flex items-center rounded-lg"
                  aria-label={t('common.brandName')}
                >
                  <Logo variant="auto" className="h-8 w-auto" />
                </a>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => {
                    closeDrawer();
                    menuButtonRef.current?.focus();
                  }}
                  aria-label={t('common.closeMenu')}
                  className="w-11 h-11 inline-flex items-center justify-center rounded-xl border border-forest/20 dark:border-lightgreen/20 bg-white/80 dark:bg-navy-light/60 text-navy dark:text-softwhite hover:border-solar transition-colors shrink-0"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile Navigation" className="mt-5">
                <ul className="space-y-1">
                  {SITE_CONFIG.navItems.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={handleLinkClick}
                        className="flex items-center justify-between min-h-[46px] px-4 py-2.5 rounded-xl text-base font-medium text-navy dark:text-softwhite hover:bg-lightgreen/70 dark:hover:bg-navy-light/70 transition-colors"
                      >
                        <span>{t(item.labelKey)}</span>
                        <ArrowUpRight
                          className="w-4 h-4 opacity-55 rtl:-scale-x-100 shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="pt-5 mt-5 border-t border-forest/10 dark:border-lightgreen/10 space-y-3 safe-bottom">
              <div className="flex items-center justify-between gap-2 sm:hidden">
                <LanguageSwitcher className="flex-1" />
                <ThemeToggle />
              </div>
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
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'glass-surface border-b border-forest/10 dark:border-lightgreen/10 shadow-soft dark:shadow-soft-dark'
            : 'bg-softwhite/90 dark:bg-navy-deep/90 backdrop-blur-md border-b border-transparent'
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
          className="max-w-7xl mx-auto px-3 min-[375px]:px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-3"
        >
          <a
            href="#home"
            className="shrink-0 flex items-center rounded-xl focus-visible:outline-solar min-w-0"
            aria-label={t('common.brandName')}
          >
            <Logo variant="auto" className="h-7 min-[375px]:h-8 sm:h-10 w-auto" />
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
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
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
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? t('common.closeMenu') : t('common.openMenu')}
              className="xl:hidden inline-flex items-center justify-center w-9 h-9 min-[375px]:w-10 min-[375px]:h-10 rounded-xl border border-forest/20 dark:border-lightgreen/20 bg-white/75 dark:bg-navy-light/60 text-navy dark:text-softwhite hover:border-solar transition-colors"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {typeof document !== 'undefined' ? createPortal(drawerContent, document.body) : null}
    </>
  );
};
