import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  BatteryCharging,
  Leaf,
  PlugZap,
  Sparkles,
  Sun,
  TrendingUp,
} from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { AnimatedCounter } from '../ui/AnimatedCounter';
import { Card } from '../ui/Card';
import { SectionHeading } from '../ui/SectionHeading';

const BENEFIT_ICONS = [Leaf, PlugZap, BatteryCharging, Sparkles];

export const Performance: React.FC = () => {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const benefits = t('performance.benefits', { returnObjects: true }) as Array<{
    title: string;
    description: string;
  }>;

  return (
    <section
      id="performance"
      className="py-16 sm:py-20 lg:py-28 bg-lightgreen/35 dark:bg-navy border-y border-forest/10 dark:border-lightgreen/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t('performance.eyebrow')}
          title={t('performance.title')}
          subtitle={t('performance.subtitle')}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-10">
          {/* Animated 2.5 kW Rated Capacity Indicator */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.5 }}
            className="lg:col-span-5 rounded-3xl bg-forest text-softwhite dark:bg-navy-deep border border-lightgreen/20 p-6 sm:p-8 lg:p-9 flex flex-col justify-between shadow-soft dark:shadow-soft-dark"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-solar/20 text-solar text-xs font-semibold mb-6">
                <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('performance.powerCard.label')}</span>
              </div>

              <div className="flex items-baseline gap-2.5 my-2">
                <span className="text-5xl sm:text-6xl font-extrabold text-solar tracking-tight" dir="ltr">
                  <AnimatedCounter end={2.5} decimals={1} duration={1.5} />
                </span>
                <span className="text-2xl font-bold text-lightgreen">
                  {t('performance.powerCard.unit')}
                </span>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-softwhite/15">
              {/* Visual capacity bar */}
              <div className="w-full h-2.5 rounded-full bg-softwhite/15 overflow-hidden mb-4">
                <motion.div
                  initial={prefersReducedMotion ? { width: '78%' } : { width: '0%' }}
                  whileInView={{ width: '78%' }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 1.2, ease: 'easeOut' }}
                  className="h-full rounded-full bg-gradient-to-r rtl:bg-gradient-to-l from-solar to-orange-warm"
                />
              </div>
              <p className="text-sm text-lightgreen/90 leading-relaxed">
                {t('performance.powerCard.caption')}
              </p>
            </div>
          </motion.div>

          {/* Qualified 40% Target / Reference Claim */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.5, delay: prefersReducedMotion ? 0 : 0.08 }}
            className="lg:col-span-7 rounded-3xl bg-white dark:bg-navy-light/55 border border-forest/15 dark:border-lightgreen/20 p-7 sm:p-9 flex flex-col justify-between shadow-soft dark:shadow-soft-dark"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-warm/15 text-orange-warm text-xs font-bold">
                  <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
                  {t('performance.referenceClaim.badge')}
                </span>
                <span className="text-2xl sm:text-3xl font-extrabold text-forest dark:text-solar">
                  {t('performance.referenceClaim.value')}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-navy dark:text-softwhite mb-3">
                {t('performance.referenceClaim.title')}
              </h3>
            </div>

            <div className="mt-4 p-4 rounded-2xl bg-lightgreen/45 dark:bg-navy-deep/70 border border-forest/15 dark:border-solar/25">
              <p className="text-sm font-medium text-navy/85 dark:text-lightgreen/90 leading-relaxed">
                {t('performance.referenceClaim.disclaimer')}
              </p>
            </div>
          </motion.div>
        </div>

        {/* 4 Qualitative Clean-Energy Benefit Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {benefits.map((benefit, idx) => {
            const Icon = BENEFIT_ICONS[idx % BENEFIT_ICONS.length];
            return (
              <Card key={benefit.title} delay={idx * 0.05} className="p-6">
                <div className="w-10 h-10 rounded-xl bg-lightgreen dark:bg-forest text-forest dark:text-solar flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-navy dark:text-softwhite mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-navy/80 dark:text-lightgreen/85 leading-relaxed">
                  {benefit.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
