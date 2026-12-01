import React from 'react';
import {
  Building2,
  GraduationCap,
  Home,
  Hotel,
  MapPinOff,
  School,
  Trees,
  Zap,
} from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { Card } from '../ui/Card';
import { SectionHeading } from '../ui/SectionHeading';

const APPLICATION_ICONS = [
  Home,
  School,
  GraduationCap,
  Hotel,
  Trees,
  Zap,
  Building2,
  MapPinOff,
];

export const Applications: React.FC = () => {
  const { t } = useLanguage();
  const items = t('applications.items', { returnObjects: true }) as Array<{
    title: string;
    description: string;
  }>;

  return (
    <section
      id="applications"
      className="py-16 sm:py-20 lg:py-28 bg-lightgreen/35 dark:bg-navy border-y border-forest/10 dark:border-lightgreen/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t('applications.eyebrow')}
          title={t('applications.title')}
          subtitle={t('applications.subtitle')}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item, idx) => {
            const Icon = APPLICATION_ICONS[idx % APPLICATION_ICONS.length];
            return (
              <Card key={item.title} delay={idx * 0.04} className="p-6 flex flex-col">
                <div className="w-11 h-11 rounded-xl bg-solar/20 dark:bg-solar/15 text-forest dark:text-solar flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-navy dark:text-softwhite mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-navy/80 dark:text-lightgreen/85 leading-relaxed">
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
