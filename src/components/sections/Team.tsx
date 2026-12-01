import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Compass, Eye, ImageOff, Target } from 'lucide-react';
import { PRODUCT_IMAGES } from '../../config/images';
import { useLanguage } from '../../hooks/useLanguage';
import { SectionHeading } from '../ui/SectionHeading';

export const Team: React.FC = () => {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="team"
      className="py-16 sm:py-20 lg:py-28 bg-lightgreen/35 dark:bg-navy border-y border-forest/10 dark:border-lightgreen/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t('team.eyebrow')}
          title={t('team.title')}
          subtitle={t('team.subtitle')}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Mission & Vision Cards */}
          <div className="lg:col-span-6 flex flex-col gap-5 justify-between">
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
              className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-navy-light/55 border border-forest/15 dark:border-lightgreen/20 shadow-soft dark:shadow-soft-dark"
            >
              <div className="inline-flex items-center gap-2 text-forest dark:text-solar font-bold text-sm mb-3">
                <Target className="w-5 h-5" aria-hidden="true" />
                <span>{t('team.missionLabel')}</span>
              </div>
              <p className="text-base sm:text-lg text-navy/90 dark:text-softwhite/95 leading-relaxed">
                {t('team.missionText')}
              </p>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.45, delay: prefersReducedMotion ? 0 : 0.08 }}
              className="p-6 sm:p-8 rounded-3xl bg-forest text-softwhite dark:bg-navy-deep border border-lightgreen/20 shadow-soft dark:shadow-soft-dark"
            >
              <div className="inline-flex items-center gap-2 text-solar font-bold text-sm mb-3">
                <Eye className="w-5 h-5" aria-hidden="true" />
                <span>{t('team.visionLabel')}</span>
              </div>
              <p className="text-base sm:text-lg text-lightgreen/95 leading-relaxed">
                {t('team.visionText')}
              </p>
            </motion.div>
          </div>

          {/* Team Photo or Branded Placeholder */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.5 }}
            className="lg:col-span-6 rounded-3xl overflow-hidden border border-forest/15 dark:border-lightgreen/20 bg-white dark:bg-navy-deep shadow-soft dark:shadow-soft-dark flex flex-col"
          >
            {PRODUCT_IMAGES.teamPhoto.src ? (
              <img
                src={PRODUCT_IMAGES.teamPhoto.src}
                width={PRODUCT_IMAGES.teamPhoto.width}
                height={PRODUCT_IMAGES.teamPhoto.height}
                alt={t(PRODUCT_IMAGES.teamPhoto.altKey)}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex-1 min-h-[280px] sm:min-h-[340px] flex flex-col items-center justify-center text-center p-8 bg-gradient-to-br from-lightgreen/50 to-softwhite dark:from-navy-deep dark:to-forest/30">
                <div className="w-16 h-16 rounded-2xl bg-forest/10 dark:bg-solar/15 text-forest dark:text-solar flex items-center justify-center mb-4">
                  <ImageOff className="w-7 h-7" aria-hidden="true" />
                </div>
                <p className="text-lg font-bold text-navy dark:text-softwhite">
                  {t('team.photoPlaceholder')}
                </p>
                <p className="text-sm text-navy/70 dark:text-lightgreen/80 mt-1.5 max-w-sm">
                  {t('common.imageComingSoon')}
                </p>
              </div>
            )}
            <div className="px-6 py-4 bg-white dark:bg-navy-light/60 border-t border-forest/10 dark:border-lightgreen/15 flex items-center justify-between text-xs sm:text-sm">
              <span className="font-bold text-forest dark:text-solar flex items-center gap-2">
                <Compass className="w-4 h-4" aria-hidden="true" />
                {t('team.photoLabel')}
              </span>
              <span className="text-navy/70 dark:text-lightgreen/80">
                {t('common.brandLine')}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
