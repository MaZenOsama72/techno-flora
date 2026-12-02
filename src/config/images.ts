/**
 * Single source of truth for all product and team photography.
 * To replace or add media: place files in /public/images/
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
    src: '/images/team.jpg',
    width: 1328,
    height: 745,
    altKey: 'images.teamPhotoAlt',
  },
} as const;
