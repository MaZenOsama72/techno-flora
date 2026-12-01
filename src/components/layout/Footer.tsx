import React from 'react';
import { Mail, Phone, MessageCircle, ExternalLink } from 'lucide-react';
import { Logo } from '../../assets/Logo';
import { SITE_CONFIG, getWhatsAppUrl } from '../../config/site';
import { useLanguage } from '../../hooks/useLanguage';

export const Footer: React.FC = () => {
  const { t, language } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-forest text-softwhite dark:bg-navy-deep border-t border-lightgreen/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand summary */}
          <div className="lg:col-span-4 space-y-4">
            <Logo variant="dark" className="h-10 w-auto" />
            <p className="text-sm text-lightgreen/90 leading-relaxed max-w-sm">
              {t('footer.description')}
            </p>
            <p className="text-xs font-semibold tracking-wide text-solar">
              {t('common.brandLine')}
            </p>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-solar mb-4">
              {t('footer.quickLinks')}
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {SITE_CONFIG.navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-softwhite/85 hover:text-solar transition-colors"
                  >
                    {t(item.labelKey)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & social */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-solar">
              {t('footer.contactTitle')}
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="inline-flex items-center gap-2.5 text-softwhite/90 hover:text-solar transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-solar shrink-0" aria-hidden="true" />
                  <span dir="ltr">{SITE_CONFIG.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="inline-flex items-center gap-2.5 text-softwhite/90 hover:text-solar transition-colors"
                >
                  <Phone className="w-4 h-4 text-solar shrink-0" aria-hidden="true" />
                  <span dir="ltr">{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppUrl(language)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-softwhite/90 hover:text-solar transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-solar shrink-0" aria-hidden="true" />
                  <span>{t('contact.whatsappCta')}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-softwhite/90 hover:text-solar transition-colors"
                >
                  <ExternalLink className="w-4 h-4 text-solar shrink-0" aria-hidden="true" />
                  <span dir="ltr">{SITE_CONFIG.contact.tiktokHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-softwhite/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-lightgreen/80">
          <p>{t('footer.copyright', { year: currentYear })}</p>
          <p>{t('footer.madeIn')}</p>
        </div>
      </div>
    </footer>
  );
};
