import React from 'react';
import { ArrowUpRight, Clock, MapPin } from 'lucide-react';
import { DISTRIBUTION_LOCATIONS } from '../../config/locations';
import { useLanguage } from '../../hooks/useLanguage';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { SectionHeading } from '../ui/SectionHeading';

export const Distribution: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="distribution"
      className="py-20 lg:py-28 bg-softwhite dark:bg-navy-deep"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t('distribution.eyebrow')}
          title={t('distribution.title')}
          subtitle={t('distribution.subtitle')}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DISTRIBUTION_LOCATIONS.map((location, idx) => (
            <Card key={location.id} delay={idx * 0.06} className="p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-forest dark:text-solar">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    {t(location.regionKey)}
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-solar/20 text-navy dark:text-solar border border-solar/30">
                    {t(location.statusKey)}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-navy dark:text-softwhite mb-2">
                  {t(location.governorateKey)}
                </h3>
                <p className="text-sm text-navy/75 dark:text-lightgreen/80 mb-4 leading-relaxed">
                  {t(location.addressKey)}
                </p>

                <div className="flex items-center gap-2 text-xs font-medium text-forest dark:text-lightgreen/90 bg-lightgreen/40 dark:bg-navy-deep/70 px-3.5 py-2.5 rounded-xl mb-5">
                  <Clock className="w-4 h-4 text-orange-warm shrink-0" aria-hidden="true" />
                  <span>{t(location.availabilityKey)}</span>
                </div>
              </div>

              <Button href="#contact" variant="outline" size="sm" className="w-full">
                <span>{t('distribution.inquireButton')}</span>
                <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
