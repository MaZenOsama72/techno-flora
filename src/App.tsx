import React, { Suspense, lazy, useEffect } from 'react';
import Lenis from 'lenis';
import { MessageCircle } from 'lucide-react';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { getWhatsAppUrl } from './config/site';
import { useLanguage } from './hooks/useLanguage';

// Lazy-load below-the-fold sections for fast initial mobile rendering
const About = lazy(() =>
  import('./components/sections/About').then((m) => ({ default: m.About })),
);
const HowItWorks = lazy(() =>
  import('./components/sections/HowItWorks').then((m) => ({ default: m.HowItWorks })),
);
const Features = lazy(() =>
  import('./components/sections/Features').then((m) => ({ default: m.Features })),
);
const Specs = lazy(() =>
  import('./components/sections/Specs').then((m) => ({ default: m.Specs })),
);
const Applications = lazy(() =>
  import('./components/sections/Applications').then((m) => ({ default: m.Applications })),
);
const Comparison = lazy(() =>
  import('./components/sections/Comparison').then((m) => ({ default: m.Comparison })),
);
const Performance = lazy(() =>
  import('./components/sections/Performance').then((m) => ({ default: m.Performance })),
);
const Gallery = lazy(() =>
  import('./components/sections/Gallery').then((m) => ({ default: m.Gallery })),
);
const Team = lazy(() =>
  import('./components/sections/Team').then((m) => ({ default: m.Team })),
);
const Distribution = lazy(() =>
  import('./components/sections/Distribution').then((m) => ({ default: m.Distribution })),
);
const Testimonials = lazy(() =>
  import('./components/sections/Testimonials').then((m) => ({ default: m.Testimonials })),
);
const Contact = lazy(() =>
  import('./components/sections/Contact').then((m) => ({ default: m.Contact })),
);
const Footer = lazy(() =>
  import('./components/layout/Footer').then((m) => ({ default: m.Footer })),
);

const SectionPlaceholder: React.FC = () => (
  <div className="py-16 flex items-center justify-center" aria-hidden="true">
    <div className="w-8 h-8 rounded-full border-2 border-forest/20 border-t-solar animate-spin" />
  </div>
);

export function App() {
  const { language, t } = useLanguage();

  // Initialize Lenis smooth scrolling while respecting prefers-reduced-motion
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  // Preload lazy section chunks once idle so anchor navigation works smoothly
  useEffect(() => {
    const timer = window.setTimeout(() => {
      void import('./components/sections/About');
      void import('./components/sections/HowItWorks');
      void import('./components/sections/Features');
      void import('./components/sections/Specs');
      void import('./components/sections/Applications');
      void import('./components/sections/Comparison');
      void import('./components/sections/Performance');
      void import('./components/sections/Gallery');
      void import('./components/sections/Team');
      void import('./components/sections/Distribution');
      void import('./components/sections/Testimonials');
      void import('./components/sections/Contact');
      void import('./components/layout/Footer');
    }, 350);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-softwhite dark:bg-navy-deep text-navy dark:text-softwhite">
      <Navbar />

      <main className="flex-1">
        <Hero />

        <Suspense fallback={<SectionPlaceholder />}>
          <About />
          <HowItWorks />
          <Features />
          <Specs />
          <Applications />
          <Comparison />
          <Performance />
          <Gallery />
          <Team />
          <Distribution />
          <Testimonials />
          <Contact />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>

      {/* Floating WhatsApp CTA across all screens */}
      <a
        href={getWhatsAppUrl(language)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('common.whatsappFloatLabel')}
        className="fixed bottom-5 end-5 z-40 inline-flex items-center gap-2 min-h-[48px] px-4 py-3 rounded-full bg-forest text-softwhite dark:bg-solar dark:text-navy shadow-xl hover:scale-105 transition-transform border border-solar/50 dark:border-navy/20 safe-bottom"
      >
        <MessageCircle className="w-5 h-5 text-solar dark:text-navy shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline text-sm font-bold">{t('contact.labels.whatsapp')}</span>
      </a>
    </div>
  );
}

export default App;
