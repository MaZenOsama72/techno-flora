import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Compass,
  Flower2,
  Gauge,
  Move,
  Sunrise,
  Wind,
} from 'lucide-react';
import { PRODUCT_IMAGES } from '../../config/images';
import { useLanguage } from '../../hooks/useLanguage';
import { SectionHeading } from '../ui/SectionHeading';

const POINT_ICONS = [Flower2, Compass, Sunrise, Wind, Gauge, Move];

export const About: React.FC = () => {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const points = t('about.points', { returnObjects: true }) as Array<{
    title: string;
    description: string;
  }>;

  return (
    <section
      id="about"
      className="py-16 sm:py-20 lg:py-28 bg-lightgreen/40 dark:bg-navy border-y border-forest/10 dark:border-lightgreen/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t('about.eyebrow')}
          title={t('about.title')}
          subtitle={t('about.subtitle')}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Real side-view product photography */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.55 }}
            className="lg:col-span-6 space-y-5"
          >
            <div className="rounded-3xl overflow-hidden border border-forest/15 dark:border-lightgreen/20 bg-white dark:bg-navy-deep shadow-soft dark:shadow-soft-dark">
              <img
                src={PRODUCT_IMAGES.sideView.src}
                width={PRODUCT_IMAGES.sideView.width}
                height={PRODUCT_IMAGES.sideView.height}
                alt={t(PRODUCT_IMAGES.sideView.altKey)}
                loading="lazy"
                decoding="async"
                className="w-full h-auto aspect-[1377/742] object-contain bg-softwhite dark:bg-navy-deep"
              />
              <div className="px-4 sm:px-5 py-3 bg-white/95 dark:bg-navy-light/70 border-t border-forest/10 dark:border-lightgreen/15 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                <span className="font-semibold text-forest dark:text-solar">
                  {t('about.captionTag')}
                </span>
                <span className="text-navy/70 dark:text-lightgreen/80">
                  {t('common.productName')}
                </span>
              </div>
            </div>

            <p className="text-sm sm:text-base text-navy/85 dark:text-lightgreen/90 leading-relaxed bg-white/80 dark:bg-navy-light/40 p-5 rounded-2xl border border-forest/10 dark:border-lightgreen/15">
              {t('about.storyParagraph')}
            </p>
          </motion.div>

          {/* 6 architectural capability items */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {points.map((point, index) => {
              const Icon = POINT_ICONS[index % POINT_ICONS.length];
              return (
                <motion.div
                  key={point.title}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.45,
                    delay: prefersReducedMotion ? 0 : index * 0.06,
                  }}
                  className="p-5 rounded-2xl bg-white/90 dark:bg-navy-light/55 border border-forest/10 dark:border-lightgreen/15 shadow-sm hover:border-solar/50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-lightgreen dark:bg-forest flex items-center justify-center text-forest dark:text-solar mb-3.5">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-navy dark:text-softwhite mb-1.5">
                    {point.title}
                  </h3>
                  <p className="text-sm text-navy/75 dark:text-lightgreen/85 leading-relaxed">
                    {point.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
