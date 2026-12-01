export type GalleryCategoryKey =
  | 'all'
  | 'overview'
  | 'openPetals'
  | 'closedPetals'
  | 'sideView'
  | 'trackingMechanism'
  | 'installation'
  | 'demonstration'
  | 'videos';

export interface ProductImageAsset {
  id: string;
  src: string | null;
  videoSrc?: string | null;
  width: number;
  height: number;
  altKey: string;
  captionKey: string;
  category: Exclude<GalleryCategoryKey, 'all'>;
  mediaType: 'image' | 'video' | 'placeholder';
}

/**
 * Single source of truth for all product photography, videos, and placeholders.
 * To replace or add media: place files in /public/images/ or /public/videos/
 * and update the paths below without modifying any UI component.
 */
export const PRODUCT_IMAGES = {
  heroOpen: {
    src: '/images/hero-open.jpg',
    width: 1015,
    height: 747,
    altKey: 'images.heroOpenAlt',
  },
  sideView: {
    src: '/images/side-view.png',
    width: 1377,
    height: 742,
    altKey: 'images.sideViewAlt',
  },
  teamPhoto: {
    src: null as string | null,
    width: 1200,
    height: 750,
    altKey: 'images.teamPhotoAlt',
  },
} as const;

export const GALLERY_CATEGORIES: GalleryCategoryKey[] = [
  'all',
  'overview',
  'openPetals',
  'closedPetals',
  'sideView',
  'trackingMechanism',
  'installation',
  'demonstration',
  'videos',
];

export const GALLERY_ITEMS: ProductImageAsset[] = [
  {
    id: 'product-overview-1',
    src: PRODUCT_IMAGES.heroOpen.src,
    width: PRODUCT_IMAGES.heroOpen.width,
    height: PRODUCT_IMAGES.heroOpen.height,
    altKey: 'images.heroOpenAlt',
    captionKey: 'gallery.items.overview',
    category: 'overview',
    mediaType: 'image',
  },
  {
    id: 'open-petals-1',
    src: PRODUCT_IMAGES.heroOpen.src,
    width: PRODUCT_IMAGES.heroOpen.width,
    height: PRODUCT_IMAGES.heroOpen.height,
    altKey: 'images.openPetalsAlt',
    captionKey: 'gallery.items.openPetals',
    category: 'openPetals',
    mediaType: 'image',
  },
  {
    id: 'closed-petals-placeholder',
    src: null,
    width: 1200,
    height: 800,
    altKey: 'images.comingSoonAlt',
    captionKey: 'gallery.items.closedPetals',
    category: 'closedPetals',
    mediaType: 'placeholder',
  },
  {
    id: 'side-view-1',
    src: PRODUCT_IMAGES.sideView.src,
    width: PRODUCT_IMAGES.sideView.width,
    height: PRODUCT_IMAGES.sideView.height,
    altKey: 'images.sideViewAlt',
    captionKey: 'gallery.items.sideView',
    category: 'sideView',
    mediaType: 'image',
  },
  {
    id: 'tracking-mechanism-1',
    src: PRODUCT_IMAGES.sideView.src,
    width: PRODUCT_IMAGES.sideView.width,
    height: PRODUCT_IMAGES.sideView.height,
    altKey: 'images.trackingMechanismAlt',
    captionKey: 'gallery.items.trackingMechanism',
    category: 'trackingMechanism',
    mediaType: 'image',
  },
  {
    id: 'installation-placeholder',
    src: null,
    width: 1200,
    height: 800,
    altKey: 'images.comingSoonAlt',
    captionKey: 'gallery.items.installation',
    category: 'installation',
    mediaType: 'placeholder',
  },
  {
    id: 'demonstration-placeholder',
    src: null,
    width: 1200,
    height: 800,
    altKey: 'images.comingSoonAlt',
    captionKey: 'gallery.items.demonstration',
    category: 'demonstration',
    mediaType: 'placeholder',
  },
  {
    id: 'operating-videos-placeholder',
    src: null,
    videoSrc: null,
    width: 1200,
    height: 800,
    altKey: 'images.comingSoonAlt',
    captionKey: 'gallery.items.videos',
    category: 'videos',
    mediaType: 'placeholder',
  },
];
