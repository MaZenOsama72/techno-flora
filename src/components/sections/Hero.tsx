import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { PRODUCT_IMAGES } from '../../config/images';
import { useLanguage } from '../../hooks/useLanguage';
import { Button } from '../ui/Button';

export const Hero: React.FC = () => {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="home"
      className="relative min-h-[calc(100svh-4rem)] sm:min-h-[calc(100svh-5rem)] flex items-center overflow-hidden bg-softwhite dark:bg-navy-deep py-10 sm:py-16 lg:py-20"
    >
      {/* Subtle atmospheric sunlight backdrop */}
      <div
        className="pointer-events-none absolute -top-24 end-[-10%] w-[34rem] h-[34rem] rounded-full bg-solar/15 dark:bg-solar/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 start-[-8%] w-[28rem] h-[28rem] rounded-full bg-lightgreen/70 dark:bg-forest/35 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Copy column */}
          <div className="lg:col-span-6 space-y-6 text-start">
            <motion.div {...fadeUp(0)}>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-lightgreen text-forest dark:bg-forest/85 dark:text-solar border border-forest/15 dark:border-solar/25">
                <Sparkles className="w-3.5 h-3.5 text-orange-warm dark:text-solar" aria-hidden="true" />
                {t('hero.badge')}
              </span>
            </motion.div>

            <motion.div {...fadeUp(0.08)} className="space-y-3">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-forest dark:text-solar">
                {t('common.brandLine')}
              </p>
              <h1 className="text-[1.95rem] min-[375px]:text-4xl sm:text-5xl lg:text-[3.4rem] xl:text-6xl font-extrabold text-navy dark:text-softwhite leading-[1.14]">
                {t('hero.headline')}
              </h1>
            </motion.div>

            <motion.p
              {...fadeUp(0.16)}
              className="text-base sm:text-lg text-navy/80 dark:text-lightgreen/90 max-w-xl leading-relaxed"
            >
              {t('hero.subtext')}
            </motion.p>

            <motion.div {...fadeUp(0.24)} className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5 pt-1">
              <Button href="#contact" variant="primary" size="lg" className="w-full sm:w-auto">
                <span>{t('hero.primaryCta')}</span>
                <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
              </Button>
              <Button href="#about" variant="outline" size="lg" className="w-full sm:w-auto">
                <span>{t('hero.secondaryCta')}</span>
                <ArrowDownRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
              </Button>
            </motion.div>

            {/* Verified system metrics strip */}
            <motion.div
              {...fadeUp(0.32)}
              className="grid grid-cols-1 min-[360px]:grid-cols-3 gap-3 sm:gap-5 pt-6 border-t border-forest/15 dark:border-lightgreen/15 max-w-lg"
            >
              <div className="min-w-0">
                <p className="text-lg sm:text-2xl font-extrabold text-forest dark:text-solar">
                  {t('hero.highlights.petalsValue')}
                </p>
                <p className="text-xs sm:text-sm text-navy/75 dark:text-lightgreen/80">
                  {t('hero.highlights.petalsLabel')}
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-lg sm:text-2xl font-extrabold text-forest dark:text-solar">
                  {t('hero.highlights.trackingValue')}
                </p>
                <p className="text-xs sm:text-sm text-navy/75 dark:text-lightgreen/80">
                  {t('hero.highlights.trackingLabel')}
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-lg sm:text-2xl font-extrabold text-forest dark:text-solar">
                  {t('hero.highlights.capacityValue')}
                </p>
                <p className="text-xs sm:text-sm text-navy/75 dark:text-lightgreen/80">
                  {t('hero.highlights.capacityLabel')}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Product visual centerpiece */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl overflow-hidden border border-forest/15 dark:border-lightgreen/20 bg-white dark:bg-navy shadow-2xl">
              <img
                src={PRODUCT_IMAGES.heroOpen.src}
                width={PRODUCT_IMAGES.heroOpen.width}
                height={PRODUCT_IMAGES.heroOpen.height}
                alt={t(PRODUCT_IMAGES.heroOpen.altKey)}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="w-full h-auto aspect-[1015/747] object-contain bg-softwhite dark:bg-navy"
              />
              <div className="px-5 py-3.5 bg-forest/95 dark:bg-navy-deep/95 text-softwhite flex items-center justify-between gap-4 border-t border-lightgreen/15">
                <span className="text-xs sm:text-sm font-semibold tracking-wide text-solar">
                  {t('common.productName')}
                </span>
                <span className="text-xs text-lightgreen/90">
                  {t('common.brandName')}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
