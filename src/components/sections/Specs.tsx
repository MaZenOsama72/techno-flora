import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Info } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { SectionHeading } from '../ui/SectionHeading';

export const Specs: React.FC = () => {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const rows = t('specs.rows', { returnObjects: true }) as Array<{
    label: string;
    value: string;
  }>;

  return (
    <section
      id="specs"
      className="py-16 sm:py-20 lg:py-28 bg-softwhite dark:bg-navy-deep"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t('specs.eyebrow')}
          title={t('specs.title')}
          subtitle={t('specs.subtitle')}
        />

        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.5 }}
          className="rounded-3xl overflow-hidden border border-forest/15 dark:border-lightgreen/20 bg-white dark:bg-navy shadow-soft dark:shadow-soft-dark"
        >
          <div className="px-4 sm:px-6 py-4 bg-forest text-softwhite dark:bg-navy-light flex items-center justify-between gap-4">
            <span className="text-sm sm:text-base font-bold tracking-wide">
              {t('specs.columns.parameter')}
            </span>
            <span className="text-sm sm:text-base font-bold text-solar">
              {t('specs.columns.value')}
            </span>
          </div>

          <dl className="divide-y divide-forest/10 dark:divide-lightgreen/10">
            {rows.map((row, idx) => (
              <div
                key={row.label}
                className={`px-4 sm:px-6 py-3.5 sm:py-4 grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-4 items-center ${
                  idx % 2 === 1 ? 'bg-lightgreen/20 dark:bg-navy-deep/40' : ''
                }`}
              >
                <dt className="text-sm sm:text-base font-semibold text-navy/80 dark:text-lightgreen/90 flex items-center gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-forest dark:text-solar shrink-0"
                    aria-hidden="true"
                  />
                  <span>{row.label}</span>
                </dt>
                <dd className="text-sm sm:text-base font-bold text-navy dark:text-softwhite sm:text-end ps-6 sm:ps-0">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="px-4 sm:px-6 py-4 bg-lightgreen/40 dark:bg-navy-deep/70 border-t border-forest/10 dark:border-lightgreen/15 flex items-start gap-2.5 text-xs sm:text-sm text-navy/75 dark:text-lightgreen/80">
            <Info className="w-4 h-4 text-forest dark:text-solar shrink-0 mt-0.5" aria-hidden="true" />
            <p>{t('specs.note')}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
