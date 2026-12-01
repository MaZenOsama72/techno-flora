import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../../config/site';
import { useLanguage } from '../../hooks/useLanguage';
import {
  validateContactForm,
  type ContactFormData,
  type ContactFormErrors,
} from '../../lib/validation';
import { Button } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';

type SubmitState = 'idle' | 'submitting' | 'success' | 'error' | 'missing_key';

const INITIAL_FORM: ContactFormData = {
  fullName: '',
  phone: '',
  email: '',
  message: '',
  honeypot: '',
};

export const Contact: React.FC = () => {
  const { t, language } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');

  const handleFieldChange = (field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field !== 'honeypot' && errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const buildFallbackWhatsAppUrl = () => {
    if (!formData.fullName.trim() && !formData.message.trim()) {
      return getWhatsAppUrl(language);
    }
    const prefix =
      language === 'ar'
        ? `مرحباً فريق تكنو فلورا، أنا ${formData.fullName.trim() || 'عميل مهتم'}`
        : `Hello Techno Flora team, I am ${formData.fullName.trim() || 'an interested visitor'}`;
    const phonePart = formData.phone.trim()
      ? language === 'ar'
        ? ` (${formData.phone.trim()})`
        : ` (${formData.phone.trim()})`
      : '';
    const msgPart = formData.message.trim() ? `\n\n${formData.message.trim()}` : '';
    return getWhatsAppUrl(language, `${prefix}${phonePart}.${msgPart}`);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Ignore automated spam submissions silently
    if (formData.honeypot.trim().length > 0) {
      return;
    }

    const validationErrors = validateContactForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;
    if (!accessKey || accessKey === 'your_web3forms_access_key_here') {
      console.warn(
        '[Techno Flora Contact Form] VITE_WEB3FORMS_KEY is missing or still set to the placeholder value. ' +
          'Add your Web3Forms public access key in .env (local) or Vercel Environment Variables (production).',
      );
      setSubmitState('missing_key');
      return;
    }

    setSubmitState('submitting');

    try {
      const response = await fetch(SITE_CONFIG.web3forms.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Techno Flora Smart Flower Inquiry — ${formData.fullName.trim()}`,
          from_name: formData.fullName.trim(),
          name: formData.fullName.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim() || 'Not provided',
          message: formData.message.trim(),
          botcheck: '',
        }),
      });

      const payload = (await response.json()) as { success?: boolean; message?: string };

      if (!response.ok || !payload.success) {
        console.error('[Techno Flora Contact Form] Submission failed:', payload);
        setSubmitState('error');
        return;
      }

      setSubmitState('success');
      setFormData(INITIAL_FORM);
      setErrors({});
    } catch (error) {
      console.error('[Techno Flora Contact Form] Network error:', error);
      setSubmitState('error');
    }
  };

  const inputBaseClass =
    'w-full min-h-[48px] px-4 py-3 rounded-xl border bg-softwhite dark:bg-navy-deep text-navy dark:text-softwhite placeholder:text-navy/45 dark:placeholder:text-lightgreen/45 text-sm sm:text-base transition-colors focus:outline-none focus:ring-2 focus:ring-solar';

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 lg:py-28 bg-softwhite dark:bg-navy-deep"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t('contact.eyebrow')}
          title={t('contact.title')}
          subtitle={t('contact.subtitle')}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Direct Contact Channels */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
            className="lg:col-span-5 rounded-3xl bg-forest text-softwhite dark:bg-navy border border-lightgreen/15 p-5 sm:p-8 lg:p-9 shadow-soft dark:shadow-soft-dark space-y-6"
          >
            <div>
              <h3 className="text-2xl font-bold text-softwhite mb-2">
                {t('contact.directTitle')}
              </h3>
              <p className="text-sm sm:text-base text-lightgreen/90 leading-relaxed">
                {t('contact.directSubtitle')}
              </p>
            </div>

            <div className="space-y-4">
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-softwhite/10 hover:bg-softwhite/15 border border-softwhite/10 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-solar text-navy flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-lightgreen/80">{t('contact.labels.email')}</p>
                  <p className="text-sm sm:text-base font-semibold text-softwhite break-all" dir="ltr">
                    {SITE_CONFIG.contact.email}
                  </p>
                </div>
              </a>

              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-softwhite/10 hover:bg-softwhite/15 border border-softwhite/10 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-solar text-navy flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-lightgreen/80">{t('contact.labels.phone')}</p>
                  <p className="text-sm sm:text-base font-semibold text-softwhite" dir="ltr">
                    {SITE_CONFIG.contact.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={SITE_CONFIG.contact.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-softwhite/10 hover:bg-softwhite/15 border border-softwhite/10 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-solar text-navy flex items-center justify-center shrink-0">
                  <ExternalLink className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-lightgreen/80">{t('contact.labels.tiktok')}</p>
                  <p className="text-sm sm:text-base font-semibold text-softwhite" dir="ltr">
                    {SITE_CONFIG.contact.tiktokHandle}
                  </p>
                </div>
              </a>
            </div>

            <div className="pt-2">
              <Button
                href={getWhatsAppUrl(language)}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="lg"
                className="w-full"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>{t('contact.whatsappCta')}</span>
              </Button>
            </div>
          </motion.div>

          {/* Quotation & Inquiry Form */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.45, delay: prefersReducedMotion ? 0 : 0.08 }}
            className="lg:col-span-7 rounded-3xl bg-white dark:bg-navy border border-forest/15 dark:border-lightgreen/20 p-5 sm:p-8 lg:p-9 shadow-soft dark:shadow-soft-dark"
          >
            <h3 className="text-2xl font-bold text-navy dark:text-softwhite mb-6">
              {t('contact.form.title')}
            </h3>

            {submitState === 'success' ? (
              <div
                role="status"
                className="rounded-2xl bg-lightgreen/50 dark:bg-forest/50 border border-forest/25 dark:border-solar/35 p-6 sm:p-8 text-center space-y-4"
              >
                <div className="w-14 h-14 mx-auto rounded-full bg-forest text-solar flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                </div>
                <h4 className="text-xl font-bold text-navy dark:text-softwhite">
                  {t('contact.form.successTitle')}
                </h4>
                <p className="text-sm sm:text-base text-navy/85 dark:text-lightgreen/90 max-w-md mx-auto">
                  {t('contact.form.successBody')}
                </p>
                <Button
                  type="button"
                  variant="secondary"
                  size="md"
                  onClick={() => setSubmitState('idle')}
                >
                  {t('contact.form.sendAnother')}
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Spam honeypot (must stay hidden from real users) */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-botcheck">Leave empty</label>
                  <input
                    id="contact-botcheck"
                    type="text"
                    name="botcheck"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.honeypot}
                    onChange={(e) => handleFieldChange('honeypot', e.target.value)}
                  />
                </div>

                {(submitState === 'error' || submitState === 'missing_key') && (
                  <div
                    role="alert"
                    className="rounded-2xl bg-orange-warm/15 border border-orange-warm/40 p-4 sm:p-5 space-y-3"
                  >
                    <div className="flex items-start gap-2.5 text-navy dark:text-softwhite">
                      <AlertCircle className="w-5 h-5 text-orange-warm shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <h4 className="text-sm sm:text-base font-bold">
                          {t('contact.form.errorTitle')}
                        </h4>
                        <p className="text-xs sm:text-sm text-navy/85 dark:text-lightgreen/90 mt-1">
                          {submitState === 'missing_key'
                            ? t('contact.form.missingKeyBody')
                            : t('contact.form.errorFallbackBody')}
                        </p>
                      </div>
                    </div>
                    <Button
                      href={buildFallbackWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      size="sm"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>{t('contact.form.whatsappFallback')}</span>
                    </Button>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-fullname"
                      className="block text-sm font-semibold text-navy dark:text-softwhite mb-1.5"
                    >
                      {t('contact.form.fullNameLabel')} <span className="text-orange-warm">*</span>
                    </label>
                    <input
                      id="contact-fullname"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      value={formData.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      placeholder={t('contact.form.fullNamePlaceholder')}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-fullname' : undefined}
                      className={`${inputBaseClass} ${
                        errors.fullName
                          ? 'border-orange-warm'
                          : 'border-forest/20 dark:border-lightgreen/20'
                      }`}
                    />
                    {errors.fullName && (
                      <p id="error-fullname" className="mt-1.5 text-xs font-medium text-orange-warm">
                        {t(errors.fullName)}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-semibold text-navy dark:text-softwhite mb-1.5"
                    >
                      {t('contact.form.phoneLabel')} <span className="text-orange-warm">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      required
                      autoComplete="tel"
                      dir="ltr"
                      value={formData.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      placeholder={t('contact.form.phonePlaceholder')}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      className={`${inputBaseClass} ${
                        errors.phone
                          ? 'border-orange-warm'
                          : 'border-forest/20 dark:border-lightgreen/20'
                      }`}
                    />
                    {errors.phone && (
                      <p id="error-phone" className="mt-1.5 text-xs font-medium text-orange-warm">
                        {t(errors.phone)}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-semibold text-navy dark:text-softwhite mb-1.5"
                  >
                    {t('contact.form.emailLabel')}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    dir="ltr"
                    value={formData.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    placeholder={t('contact.form.emailPlaceholder')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`${inputBaseClass} ${
                      errors.email
                        ? 'border-orange-warm'
                        : 'border-forest/20 dark:border-lightgreen/20'
                    }`}
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1.5 text-xs font-medium text-orange-warm">
                      {t(errors.email)}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-navy dark:text-softwhite mb-1.5"
                  >
                    {t('contact.form.messageLabel')} <span className="text-orange-warm">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    placeholder={t('contact.form.messagePlaceholder')}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    className={`${inputBaseClass} resize-y min-h-[120px] ${
                      errors.message
                        ? 'border-orange-warm'
                        : 'border-forest/20 dark:border-lightgreen/20'
                    }`}
                  />
                  {errors.message && (
                    <p id="error-message" className="mt-1.5 text-xs font-medium text-orange-warm">
                      {t(errors.message)}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={submitState === 'submitting'}
                  className="w-full sm:w-auto sm:min-w-[210px]"
                >
                  {submitState === 'submitting' ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                      <span>{t('contact.form.submitting')}</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
                      <span>{t('contact.form.submit')}</span>
                    </>
                  )}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
