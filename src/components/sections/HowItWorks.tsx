import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from 'framer-motion';
import { Compass, Flower2, MoveVertical, ShieldAlert, Sun } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { SectionHeading } from '../ui/SectionHeading';

gsap.registerPlugin(ScrollTrigger);

type PetalMode = 'open' | 'track' | 'wind' | 'close';

const PETAL_ANGLES = Array.from({ length: 12 }, (_, idx) => idx * 30);

export const HowItWorks: React.FC = () => {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const petalsGroupRef = useRef<SVGGElement | null>(null);
  const sunOrbRef = useRef<SVGCircleElement | null>(null);
  const [activeMode, setActiveMode] = useState<PetalMode>('open');

  const steps = t('howItWorks.steps', { returnObjects: true }) as Array<{
    number: string;
    title: string;
    description: string;
  }>;

  const animatePetalsTo = (mode: PetalMode, instant = false) => {
    const group = petalsGroupRef.current;
    const sunOrb = sunOrbRef.current;
    if (!group) return;

    const petalNodes = group.querySelectorAll<SVGGElement>('[data-petal]');
    const duration = instant || prefersReducedMotion ? 0 : 0.75;

    if (mode === 'close') {
      gsap.to(petalNodes, {
        scaleY: 0.45,
        scaleX: 0.72,
        rotation: (i: number) => (i % 2 === 0 ? 8 : -8),
        opacity: 0.88,
        duration,
        ease: 'power2.inOut',
        stagger: instant || prefersReducedMotion ? 0 : 0.025,
      });
      gsap.to(group, { rotation: 0, y: 8, duration, ease: 'power2.out' });
      if (sunOrb) gsap.to(sunOrb, { attr: { cx: 36, cy: 175 }, opacity: 0.35, duration });
    } else if (mode === 'wind') {
      gsap.to(petalNodes, {
        scaleY: 0.62,
        scaleX: 0.85,
        rotation: (i: number) => i * 6 - 33,
        opacity: 0.92,
        duration,
        ease: 'power2.inOut',
      });
      gsap.to(group, { rotation: -12, y: 4, duration, ease: 'power2.out' });
      if (sunOrb) gsap.to(sunOrb, { attr: { cx: 210, cy: 48 }, opacity: 0.7, duration });
    } else if (mode === 'track') {
      gsap.to(petalNodes, {
        scaleY: 1,
        scaleX: 1,
        rotation: (i: number) => i * 30,
        opacity: 1,
        duration,
        ease: 'power2.out',
      });
      gsap.to(group, { rotation: 18, y: -4, duration, ease: 'power2.inOut' });
      if (sunOrb) gsap.to(sunOrb, { attr: { cx: 248, cy: 52 }, opacity: 1, duration });
    } else {
      // 'open'
      gsap.to(petalNodes, {
        scaleY: 1,
        scaleX: 1,
        rotation: (i: number) => i * 30,
        opacity: 1,
        duration,
        ease: 'back.out(1.2)',
        stagger: instant || prefersReducedMotion ? 0 : 0.03,
      });
      gsap.to(group, { rotation: 0, y: 0, duration, ease: 'power2.out' });
      if (sunOrb) gsap.to(sunOrb, { attr: { cx: 150, cy: 36 }, opacity: 1, duration });
    }
  };

  // GSAP + ScrollTrigger solely for the flower-petal opening animation
  useEffect(() => {
    const stage = stageRef.current;
    const group = petalsGroupRef.current;
    if (!stage || !group) return;

    if (prefersReducedMotion) {
      animatePetalsTo('open', true);
      return;
    }

    const ctx = gsap.context(() => {
      const petalNodes = group.querySelectorAll<SVGGElement>('[data-petal]');
      gsap.set(petalNodes, {
        transformOrigin: '50% 100%',
        scaleY: 0.45,
        scaleX: 0.72,
        rotation: (i: number) => (i % 2 === 0 ? 8 : -8),
      });

      gsap.to(petalNodes, {
        scaleY: 1,
        scaleX: 1,
        rotation: (i: number) => i * 30,
        stagger: 0.03,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: stage,
          start: 'top 80%',
          end: 'center 48%',
          scrub: 0.6,
          once: true,
        },
      });
    }, stage);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReducedMotion]);

  const handleModeClick = (mode: PetalMode) => {
    setActiveMode(mode);
    animatePetalsTo(mode);
  };

  return (
    <section
      id="how-it-works"
      className="py-20 lg:py-28 bg-softwhite dark:bg-navy-deep"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t('howItWorks.eyebrow')}
          title={t('howItWorks.title')}
          subtitle={t('howItWorks.subtitle')}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Interactive GSAP Flower Petal Opening Stage */}
          <div
            ref={stageRef}
            className="lg:col-span-5 rounded-3xl border border-forest/15 dark:border-lightgreen/20 bg-white dark:bg-navy p-6 sm:p-8 shadow-soft dark:shadow-soft-dark lg:sticky lg:top-24"
          >
            <div className="mb-4">
              <h3 className="text-lg font-bold text-navy dark:text-softwhite">
                {t('howItWorks.petalAnimationTitle')}
              </h3>
              <p className="text-xs sm:text-sm text-navy/70 dark:text-lightgreen/80 mt-1">
                {t('howItWorks.petalAnimationSubtitle')}
              </p>
            </div>

            <div className="rounded-2xl bg-gradient-to-b from-lightgreen/60 to-softwhite dark:from-navy-deep dark:to-forest/30 border border-forest/10 dark:border-lightgreen/15 p-4">
              <svg
                viewBox="0 0 300 240"
                className="w-full h-auto max-h-[280px]"
                role="img"
                aria-label={t('howItWorks.petalAnimationTitle')}
              >
                {/* Sun path arc */}
                <path
                  d="M32 175 A118 118 0 0 1 268 175"
                  fill="none"
                  stroke="currentColor"
                  strokeDasharray="4 4"
                  className="text-forest/25 dark:text-solar/30"
                  strokeWidth="1.5"
                />
                <circle
                  ref={sunOrbRef}
                  cx="150"
                  cy="36"
                  r="11"
                  fill="#FFC928"
                  stroke="#F28C28"
                  strokeWidth="3"
                />

                {/* Ground & pedestal */}
                <line
                  x1="36"
                  y1="214"
                  x2="264"
                  y2="214"
                  className="stroke-forest/25 dark:stroke-lightgreen/25"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M138 214 L144 152 L156 152 L162 214 Z"
                  className="fill-navy/85 dark:fill-softwhite/85"
                />
                <rect
                  x="130"
                  y="209"
                  width="40"
                  height="6"
                  rx="2"
                  className="fill-forest dark:fill-solar"
                />

                {/* 12 GSAP animated solar petals */}
                <g ref={petalsGroupRef} transform="translate(150 132)">
                  {PETAL_ANGLES.map((angle, idx) => (
                    <g key={angle} data-petal={idx}>
                      <path
                        d="M0 -68 C10 -52 10 -22 0 -14 C-10 -22 -10 -52 0 -68Z"
                        fill={idx % 2 === 0 ? '#102A43' : '#123C2F'}
                        stroke="#FFC928"
                        strokeWidth="1.1"
                      />
                      <line
                        x1="0"
                        y1="-60"
                        x2="0"
                        y2="-22"
                        stroke="#FFC928"
                        strokeOpacity="0.55"
                        strokeWidth="0.9"
                      />
                    </g>
                  ))}
                  <circle r="11" fill="#FFC928" stroke="#102A43" strokeWidth="2.5" />
                  <circle r="4" fill="#F28C28" />
                </g>
              </svg>
            </div>

            {/* Interactive state controls */}
            <div className="grid grid-cols-2 gap-2 mt-4">
              {(['open', 'track', 'wind', 'close'] as PetalMode[]).map((mode) => {
                const isActive = activeMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => handleModeClick(mode)}
                    className={`min-h-[42px] px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors border ${
                      isActive
                        ? 'bg-solar text-navy border-solar shadow-sm'
                        : 'bg-softwhite dark:bg-navy-light/50 text-navy dark:text-softwhite border-forest/15 dark:border-lightgreen/15 hover:border-solar'
                    }`}
                  >
                    {t(`howItWorks.controls.${mode}`)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5 Step Timeline + 4 Mechanism Diagrams */}
          <div className="lg:col-span-7 space-y-8">
            <ol className="space-y-4">
              {steps.map((step) => (
                <li
                  key={step.number}
                  className="flex gap-4 sm:gap-5 p-5 sm:p-6 rounded-2xl bg-white/95 dark:bg-navy-light/55 border border-forest/10 dark:border-lightgreen/15 shadow-sm"
                >
                  <div className="shrink-0 w-12 h-12 rounded-2xl bg-forest text-solar dark:bg-solar dark:text-navy font-extrabold text-base flex items-center justify-center">
                    {step.number}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-navy dark:text-softwhite">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-base text-navy/80 dark:text-lightgreen/85 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            {/* 4 Animated Mechanism Diagrams */}
            <div className="pt-2">
              <h3 className="text-lg font-bold text-navy dark:text-softwhite mb-4">
                {t('howItWorks.diagramsTitle')}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <DiagramCard
                  icon={<Compass className="w-5 h-5" aria-hidden="true" />}
                  title={t('howItWorks.diagrams.horizontal.title')}
                  description={t('howItWorks.diagrams.horizontal.desc')}
                  type="horizontal"
                />
                <DiagramCard
                  icon={<MoveVertical className="w-5 h-5" aria-hidden="true" />}
                  title={t('howItWorks.diagrams.vertical.title')}
                  description={t('howItWorks.diagrams.vertical.desc')}
                  type="vertical"
                />
                <DiagramCard
                  icon={<Flower2 className="w-5 h-5" aria-hidden="true" />}
                  title={t('howItWorks.diagrams.openClose.title')}
                  description={t('howItWorks.diagrams.openClose.desc')}
                  type="openClose"
                />
                <DiagramCard
                  icon={<ShieldAlert className="w-5 h-5" aria-hidden="true" />}
                  title={t('howItWorks.diagrams.wind.title')}
                  description={t('howItWorks.diagrams.wind.desc')}
                  type="wind"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

interface DiagramCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  type: 'horizontal' | 'vertical' | 'openClose' | 'wind';
}

const DiagramCard: React.FC<DiagramCardProps> = ({ icon, title, description, type }) => {
  return (
    <div className="p-4 rounded-2xl bg-lightgreen/45 dark:bg-navy-light/45 border border-forest/15 dark:border-lightgreen/15 flex items-start gap-3.5">
      <div className="w-10 h-10 rounded-xl bg-white dark:bg-navy flex items-center justify-center text-forest dark:text-solar shrink-0 shadow-sm">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-navy dark:text-softwhite">{title}</h4>
          <Sun className="w-3.5 h-3.5 text-orange-warm shrink-0 opacity-80" aria-hidden="true" />
        </div>
        <p className="text-xs text-navy/75 dark:text-lightgreen/80 mt-1 leading-relaxed">
          {description}
        </p>
        {/* Minimal inline technical schematic */}
        <svg viewBox="0 0 120 26" className="w-full h-6 mt-2 text-forest dark:text-solar" aria-hidden="true">
          {type === 'horizontal' && (
            <>
              <ellipse cx="60" cy="15" rx="44" ry="7" fill="none" stroke="currentColor" strokeDasharray="3 3" strokeWidth="1.2" />
              <circle cx="28" cy="14" r="3" fill="#FFC928" />
              <circle cx="92" cy="14" r="3" fill="#F28C28" />
              <path d="M52 15 L68 15 M64 11 L68 15 L64 19" stroke="currentColor" strokeWidth="1.4" fill="none" />
            </>
          )}
          {type === 'vertical' && (
            <>
              <path d="M22 22 L98 22" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" />
              <path d="M36 22 A36 36 0 0 1 82 8" fill="none" stroke="#FFC928" strokeWidth="1.6" strokeDasharray="3 2" />
              <line x1="60" y1="22" x2="80" y2="9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </>
          )}
          {type === 'openClose' && (
            <>
              <path d="M40 20 L60 6 L80 20" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" />
              <path d="M24 14 Q60 4 96 14" fill="none" stroke="#FFC928" strokeWidth="1.8" />
              <circle cx="60" cy="14" r="3.5" fill="#F28C28" />
            </>
          )}
          {type === 'wind' && (
            <>
              <path d="M16 9 Q36 5 52 9 T76 9" fill="none" stroke="#F28C28" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M22 17 Q42 13 58 17 T82 17" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              <rect x="92" y="8" width="12" height="12" rx="3" fill="#FFC928" />
            </>
          )}
        </svg>
      </div>
    </div>
  );
};
