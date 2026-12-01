export type SupportedLanguage = 'en' | 'ar';

export interface NavItem {
  id: string;
  labelKey: string;
}

export const SITE_CONFIG = {
  brandName: 'TECHNO FLORA',
  productName: 'Smart Flower',
  country: 'Egypt',
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://technoflora.vercel.app',
  contact: {
    email: 'Eng.a7medhany@gmail.com',
    phoneDisplay: '01127734163',
    phoneHref: 'tel:+201127734163',
    whatsappNumber: '201127734163',
    tiktokUrl: 'https://www.tiktok.com/@techno_flora',
    tiktokHandle: '@techno_flora',
  },
  web3forms: {
    endpoint: 'https://api.web3forms.com/submit',
  },
  navItems: [
    { id: 'home', labelKey: 'nav.home' },
    { id: 'about', labelKey: 'nav.about' },
    { id: 'how-it-works', labelKey: 'nav.howItWorks' },
    { id: 'features', labelKey: 'nav.features' },
    { id: 'specs', labelKey: 'nav.specs' },
    { id: 'applications', labelKey: 'nav.applications' },
    { id: 'gallery', labelKey: 'nav.gallery' },
    { id: 'team', labelKey: 'nav.team' },
    { id: 'contact', labelKey: 'nav.contact' },
  ] as NavItem[],
} as const;

/**
 * Generates a WhatsApp deep link with a localized prefilled inquiry message.
 */
export function getWhatsAppUrl(language: SupportedLanguage, customMessage?: string): string {
  const defaultMessages: Record<SupportedLanguage, string> = {
    en: 'Hello Techno Flora team, I would like to request a quote and learn more about the Smart Flower solar tracking system.',
    ar: 'مرحباً فريق تكنو فلورا، أود طلب عرض سعر ومعرفة المزيد عن نظام الزهرة الذكية لتتبع الشمس.',
  };
  const message = customMessage ?? defaultMessages[language];
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
