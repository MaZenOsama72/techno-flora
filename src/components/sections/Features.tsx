import React from 'react';
import {
  Compass,
  Cpu,
  Flower2,
  Move,
  SunMedium,
  Wind,
} from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { Card } from '../ui/Card';
import { SectionHeading } from '../ui/SectionHeading';

const FEATURE_ICONS = [SunMedium, Compass, Cpu, Wind, Move, Flower2];

export const Features: React.FC = () => {
  const { t } = useLanguage();
  const items = t('features.items', { returnObjects: true }) as Array<{
    title: string;
    description: string;
  }>;

  return (
    <section
      id="features"
      className="py-16 sm:py-20 lg:py-28 bg-lightgreen/35 dark:bg-navy border-y border-forest/10 dark:border-lightgreen/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t('features.eyebrow')}
          title={t('features.title')}
          subtitle={t('features.subtitle')}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, idx) => {
            const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
            return (
              <Card key={item.title} delay={idx * 0.05} className="p-6 sm:p-7 flex flex-col">
                <div className="w-12 h-12 rounded-2xl bg-forest text-solar dark:bg-solar/15 dark:text-solar flex items-center justify-center mb-5 border border-forest/10 dark:border-solar/30">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-navy dark:text-softwhite mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-navy/80 dark:text-lightgreen/85 leading-relaxed">
                  {item.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
