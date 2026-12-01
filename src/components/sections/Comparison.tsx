import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Scale } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { SectionHeading } from '../ui/SectionHeading';

export const Comparison: React.FC = () => {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const rows = t('comparison.rows', { returnObjects: true }) as Array<{
    criterion: string;
    smartFlower: string;
    traditional: string;
  }>;

  return (
    <section
      id="comparison"
      className="py-16 sm:py-20 lg:py-28 bg-softwhite dark:bg-navy-deep"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t('comparison.eyebrow')}
          title={t('comparison.title')}
          subtitle={t('comparison.subtitle')}
        />

        {/* Desktop / Tablet Table */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.5 }}
          className="hidden md:block rounded-3xl overflow-hidden border border-forest/15 dark:border-lightgreen/20 bg-white dark:bg-navy shadow-soft dark:shadow-soft-dark"
        >
          <table className="w-full text-start border-collapse">
            <thead>
              <tr className="bg-forest text-softwhite dark:bg-navy-light">
                <th scope="col" className="px-6 py-4 text-sm font-bold text-start w-1/4">
                  {t('comparison.columns.criterion')}
                </th>
                <th scope="col" className="px-6 py-4 text-sm font-bold text-start text-solar w-[37.5%]">
                  {t('comparison.columns.smartFlower')}
                </th>
                <th scope="col" className="px-6 py-4 text-sm font-bold text-start text-lightgreen w-[37.5%]">
                  {t('comparison.columns.traditional')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-forest/10 dark:divide-lightgreen/10">
              {rows.map((row, idx) => (
                <tr
                  key={row.criterion}
                  className={idx % 2 === 1 ? 'bg-lightgreen/20 dark:bg-navy-deep/40' : ''}
                >
                  <th
                    scope="row"
                    className="px-6 py-4 text-sm font-bold text-navy dark:text-softwhite align-top text-start"
                  >
                    {row.criterion}
                  </th>
                  <td className="px-6 py-4 text-sm text-navy/85 dark:text-softwhite/90 align-top leading-relaxed">
                    {row.smartFlower}
                  </td>
                  <td className="px-6 py-4 text-sm text-navy/75 dark:text-lightgreen/80 align-top leading-relaxed">
                    {row.traditional}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Mobile Stacked Cards (zero horizontal overflow on 320px screens) */}
        <div className="md:hidden space-y-4">
          {rows.map((row) => (
            <div
              key={row.criterion}
              className="rounded-2xl border border-forest/15 dark:border-lightgreen/20 bg-white dark:bg-navy p-5 shadow-sm space-y-3"
            >
              <div className="flex items-center gap-2 text-forest dark:text-solar font-bold text-base">
                <Scale className="w-4 h-4 shrink-0" aria-hidden="true" />
                <h3>{row.criterion}</h3>
              </div>
              <div className="space-y-2.5 text-sm">
                <div className="p-3 rounded-xl bg-lightgreen/40 dark:bg-forest/35">
                  <p className="text-xs font-bold text-forest dark:text-solar mb-1">
                    {t('comparison.columns.smartFlower')}
                  </p>
                  <p className="text-navy/90 dark:text-softwhite/90 leading-relaxed">
                    {row.smartFlower}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-softwhite dark:bg-navy-deep/60 border border-forest/10 dark:border-lightgreen/10">
                  <p className="text-xs font-bold text-navy/70 dark:text-lightgreen/80 mb-1">
                    {t('comparison.columns.traditional')}
                  </p>
                  <p className="text-navy/80 dark:text-lightgreen/80 leading-relaxed">
                    {row.traditional}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
