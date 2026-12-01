import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Expand, Film, ImageOff } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategoryKey,
  type ProductImageAsset,
} from '../../config/images';
import { useLanguage } from '../../hooks/useLanguage';
import { Lightbox, type LightboxSlide } from '../ui/Lightbox';
import { SectionHeading } from '../ui/SectionHeading';

export const Gallery: React.FC = () => {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategoryKey>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number>(-1);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const lightboxSlides: LightboxSlide[] = useMemo(() => {
    return filteredItems
      .filter((item): item is ProductImageAsset & { src: string } => Boolean(item.src && item.mediaType === 'image'))
      .map((item) => ({
        src: item.src,
        alt: t(item.altKey),
        title: t(item.captionKey),
      }));
  }, [filteredItems, t]);

  const openImageInLightbox = (item: ProductImageAsset) => {
    if (!item.src) return;
    const idx = lightboxSlides.findIndex((slide) => slide.title === t(item.captionKey));
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  return (
    <section
      id="gallery"
      className="py-16 sm:py-20 lg:py-28 bg-softwhite dark:bg-navy-deep"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t('gallery.eyebrow')}
          title={t('gallery.title')}
          subtitle={t('gallery.subtitle')}
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={t('gallery.title')}
          className="flex flex-nowrap overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:flex-wrap items-center justify-start sm:justify-center gap-2 mb-8 sm:mb-10"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 whitespace-nowrap min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all border ${
                  isSelected
                    ? 'bg-forest text-softwhite border-forest dark:bg-solar dark:text-navy dark:border-solar shadow-sm'
                    : 'bg-white dark:bg-navy text-navy/80 dark:text-lightgreen/85 border-forest/15 dark:border-lightgreen/20 hover:border-solar'
                }`}
              >
                {t(`gallery.categories.${category}`)}
              </button>
            );
          })}
        </div>

        {/* Responsive Media Grid */}
        {filteredItems.length === 0 ? (
          <p className="text-center text-navy/70 dark:text-lightgreen/80 py-10">
            {t('gallery.emptyCategory')}
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <motion.article
                key={item.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.35 }}
                className="group rounded-2xl overflow-hidden border border-forest/15 dark:border-lightgreen/20 bg-white dark:bg-navy shadow-soft dark:shadow-soft-dark flex flex-col"
              >
                <div className="relative aspect-[16/10] bg-lightgreen/30 dark:bg-navy-deep flex items-center justify-center overflow-hidden">
                  {item.mediaType === 'image' && item.src ? (
                    <>
                      <img
                        src={item.src}
                        width={item.width}
                        height={item.height}
                        alt={t(item.altKey)}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      <button
                        type="button"
                        onClick={() => openImageInLightbox(item)}
                        aria-label={`${t('gallery.openLightbox')}: ${t(item.captionKey)}`}
                        className="absolute bottom-3 end-3 inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl bg-navy/85 text-softwhite hover:bg-solar hover:text-navy text-xs font-semibold backdrop-blur-sm transition-colors"
                      >
                        <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t('gallery.openLightbox')}</span>
                      </button>
                    </>
                  ) : item.mediaType === 'video' && item.videoSrc ? (
                    <video
                      src={item.videoSrc}
                      controls
                      preload="metadata"
                      className="w-full h-full object-contain bg-black"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-center p-6 space-y-2.5">
                      <div className="w-12 h-12 rounded-2xl bg-forest/10 dark:bg-solar/15 text-forest dark:text-solar flex items-center justify-center">
                        {item.category === 'videos' ? (
                          <Film className="w-6 h-6" aria-hidden="true" />
                        ) : (
                          <ImageOff className="w-6 h-6" aria-hidden="true" />
                        )}
                      </div>
                      <span className="text-sm font-bold text-navy dark:text-softwhite">
                        {item.category === 'videos'
                          ? t('common.videoComingSoon')
                          : t('common.imageComingSoon')}
                      </span>
                      <span className="text-xs text-navy/65 dark:text-lightgreen/70">
                        {t(`gallery.categories.${item.category}`)}
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-2 border-t border-forest/10 dark:border-lightgreen/10">
                  <span className="text-xs font-semibold uppercase tracking-wider text-forest dark:text-solar">
                    {t(`gallery.categories.${item.category}`)}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-navy dark:text-softwhite">
                    {t(item.captionKey)}
                  </h3>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        <Lightbox
          open={lightboxIndex >= 0}
          index={lightboxIndex}
          slides={lightboxSlides}
          onClose={() => setLightboxIndex(-1)}
        />
      </div>
    </section>
  );
};
