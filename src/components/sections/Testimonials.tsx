import React from 'react';
import { useReducedMotion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { useLanguage } from '../../hooks/useLanguage';
import { SectionHeading } from '../ui/SectionHeading';

export const Testimonials: React.FC = () => {
  const { t, language, isRtl } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const items = t('testimonials.items', { returnObjects: true }) as Array<{
    quote: string;
    author: string;
    role: string;
  }>;

  return (
    <section
      id="testimonials"
      className="py-20 lg:py-28 bg-lightgreen/35 dark:bg-navy border-y border-forest/10 dark:border-lightgreen/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t('testimonials.eyebrow')}
          title={t('testimonials.title')}
          subtitle={t('testimonials.subtitle')}
        />

        <Swiper
          key={language}
          dir={isRtl ? 'rtl' : 'ltr'}
          modules={[Pagination, Autoplay]}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          pagination={{ clickable: true }}
          autoplay={
            prefersReducedMotion
              ? false
              : {
                  delay: 5500,
                  disableOnInteraction: true,
                }
          }
          className="pb-12"
        >
          {items.map((item) => (
            <SwiperSlide key={item.role} className="h-auto">
              <article className="h-full rounded-2xl border border-forest/15 dark:border-lightgreen/20 bg-white dark:bg-navy-light/55 p-6 sm:p-7 shadow-soft dark:shadow-soft-dark flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-solar/20 text-forest dark:text-solar flex items-center justify-center">
                      <Quote className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-lightgreen/80 dark:bg-forest text-forest dark:text-solar">
                      {t('testimonials.placeholderBadge')}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-navy/85 dark:text-softwhite/90 leading-relaxed italic">
                    “{item.quote}”
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-forest/10 dark:border-lightgreen/15">
                  <p className="text-sm font-bold text-navy dark:text-softwhite">
                    {item.author}
                  </p>
                  <p className="text-xs text-navy/65 dark:text-lightgreen/75 mt-0.5">
                    {item.role}
                  </p>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};
