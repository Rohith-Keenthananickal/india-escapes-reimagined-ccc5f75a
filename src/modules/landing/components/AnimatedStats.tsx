import { useMemo, useRef } from 'react';
import {
  Award,
  Hotel,
  MapPin,
  Smile,
  Sparkles,
  Users,
} from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useLandingStats } from '../hooks/useLandingStats';
import { gsap, useGSAP, ScrollTrigger, MQ, bindTiltCards } from '../lib/motion';
import { BrandPill, ContourPattern } from './brand';

interface StatItem {
  label: string;
  sublabel: string;
  value: number;
  suffix: string;
  icon: typeof Hotel;
  accentBg: string;
  accentText: string;
}

const YEARS_OF_TRUST = 10;

const MARQUEE_TOP = [
  '14 Districts',
  'Verified Hosts',
  'Backwaters & Hills',
  'Local ATP Network',
  'Home-Cooked Sadhya',
  'Community Safety',
];

const MARQUEE_BOTTOM = [
  'Sustainable Travel',
  'Ancestral Nalukettu',
  'Tea Plantations',
  'Village Walks',
  'Real Families',
  'Low Impact Stays',
];

const MarqueeRow = ({ items, className }: { items: string[]; className: string }) => (
  <div className={`flex w-max ${className}`} aria-hidden>
    {[0, 1].map((copy) => (
      <div key={copy} className="flex shrink-0 items-center">
        {items.map((item) => (
          <span key={`${copy}-${item}`} className="flex items-center whitespace-nowrap px-6">
            {item}
            <span className="ml-12 text-[0.35em] text-exp-gold [-webkit-text-stroke:0]">✦</span>
          </span>
        ))}
      </div>
    ))}
  </div>
);

export const AnimatedStats = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { data: stats, isLoading } = useLandingStats();

  const STATS: StatItem[] = useMemo(
    () => [
      {
        label: 'Verified Homestays',
        sublabel: 'Across 14 Districts',
        value: stats?.verified_homestays ?? 0,
        suffix: '+',
        icon: Hotel,
        accentBg: 'bg-exp-teal/15',
        accentText: 'text-exp-deep',
      },
      {
        label: 'Scenic Destinations',
        sublabel: 'Backwaters to Hills',
        value: stats?.scenic_destinations ?? 0,
        suffix: '+',
        icon: MapPin,
        accentBg: 'bg-exp-teal/15',
        accentText: 'text-exp-deep',
      },
      {
        label: 'Delighted Travelers',
        sublabel: 'Confirmed stays & guests',
        value: stats?.delighted_travelers ?? 0,
        suffix: '+',
        icon: Smile,
        accentBg: 'bg-emerald-500/15',
        accentText: 'text-emerald-700',
      },
      {
        label: 'Warm Local Hosts',
        sublabel: '100% ID Verified',
        value: stats?.warm_local_hosts ?? 0,
        suffix: '+',
        icon: Users,
        accentBg: 'bg-exp-teal/15',
        accentText: 'text-exp-deep',
      },
      {
        label: 'Authentic Escapes',
        sublabel: 'Village Walks & Treks',
        value: stats?.authentic_escapes ?? 0,
        suffix: '+',
        icon: Sparkles,
        accentBg: 'bg-exp-sun/35',
        accentText: 'text-exp-gold',
      },
      {
        label: 'Years of Trust',
        sublabel: 'Kerala Tourism Ally',
        value: YEARS_OF_TRUST,
        suffix: '+',
        icon: Award,
        accentBg: 'bg-exp-sun/35',
        accentText: 'text-exp-gold',
      },
    ],
    [stats]
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Kinetic opposing marquees synced to scroll velocity
      mm.add(MQ.motionOK, () => {
        const a = gsap.to('.stats-marquee-a', {
          xPercent: -50,
          duration: 38,
          ease: 'none',
          repeat: -1,
        });
        const b = gsap.fromTo(
          '.stats-marquee-b',
          { xPercent: -50 },
          { xPercent: 0, duration: 44, ease: 'none', repeat: -1 }
        );
        a.totalTime(a.duration() * 500);
        b.totalTime(b.duration() * 500);

        if (window.matchMedia(MQ.desktop).matches) {
          ScrollTrigger.create({
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            onUpdate: (self) => {
              const boost = gsap.utils.clamp(1, 7, 1 + Math.abs(self.getVelocity()) / 320);
              const dir = self.direction || 1;
              gsap.to([a, b], { timeScale: boost * dir, duration: 0.2, overwrite: 'auto' });
              gsap.to([a, b], {
                timeScale: dir,
                duration: 1.2,
                delay: 0.25,
                ease: 'power2.out',
              });
            },
          });
        }
      });

      if (isLoading) return;

      const cards = gsap.utils.toArray<HTMLElement>('.impact-stat-card');

      mm.add(MQ.motionOK, () => {
        gsap.set(cards, { y: 48, autoAlpha: 0, rotateX: -10 });
        ScrollTrigger.batch(cards, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              autoAlpha: 1,
              rotateX: 0,
              stagger: 0.075,
              duration: 0.85,
              ease: 'expo.out',
              overwrite: true,
            }),
        });

        cards.forEach((card) => {
          const valEl = card.querySelector<HTMLElement>('.stat-number-val');
          if (!valEl) return;
          const target = parseFloat(valEl.dataset.target || '0');
          const suffix = valEl.dataset.suffix || '';
          const counter = { value: 0 };

          gsap.to(counter, {
            value: target,
            duration: 1.9,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              once: true,
            },
            onUpdate: () => {
              valEl.textContent = Math.round(counter.value).toLocaleString() + suffix;
            },
            onComplete: () => {
              valEl.textContent = target.toLocaleString() + suffix;
            },
          });
        });
      });

      mm.add(MQ.reduce, () => {
        cards.forEach((card) => {
          const valEl = card.querySelector<HTMLElement>('.stat-number-val');
          if (!valEl) return;
          const target = parseFloat(valEl.dataset.target || '0');
          const suffix = valEl.dataset.suffix || '';
          valEl.textContent = target.toLocaleString() + suffix;
        });
      });

      mm.add(`${MQ.hoverFine} and ${MQ.motionOK}`, () => {
        return bindTiltCards(cards, {
          maxRotateX: 8,
          maxRotateY: 8,
          glareSelector: '.tilt-glare',
          perspective: 900,
        });
      });
    },
    { scope: containerRef, dependencies: [isLoading, stats] }
  );

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-exp-sun py-20 text-exp-ink md:py-28"
    >
      <ContourPattern className="text-exp-gold/40" seed={6} rings={12} />
      <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[28rem] w-[58rem] max-w-[140vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/45 blur-[120px] md:block" />

      {/* Top velocity-reactive outlined marquee */}
      <div className="pointer-events-none relative mb-12 overflow-hidden md:mb-16">
        <MarqueeRow
          items={MARQUEE_TOP}
          className="stats-marquee-a font-heading text-[clamp(2rem,4.5vw,3.6rem)] font-extrabold text-transparent [-webkit-text-stroke:1.5px_rgba(31,31,31,0.18)]"
        />
      </div>

      <div className="relative mx-auto w-[min(1280px,92%)]">
        <div className="mb-10 text-center">
          <BrandPill tone="ink" className="mb-4">
            One state · Endless hospitality
          </BrandPill>
          <h2 className="font-heading text-[clamp(2rem,4.2vw,3.4rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-exp-ink">
            A growing community across <span className="text-exp-deep">Kerala</span>
          </h2>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="space-y-3 rounded-[1.5rem] border border-black/10 bg-white/90 p-5 shadow-sm"
              >
                <Skeleton className="mx-auto h-11 w-11 rounded-xl" />
                <Skeleton className="mx-auto h-7 w-16" />
                <Skeleton className="mx-auto h-4 w-24" />
                <Skeleton className="mx-auto h-3 w-20" />
              </div>
            ))}
          </div>
        ) : (
          <div
            className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6"
            style={{ perspective: 1200 }}
          >
            {STATS.map((stat) => {
              const IconComponent = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="impact-stat-card group relative flex cursor-default select-none flex-col items-center overflow-hidden rounded-[1.5rem] border border-black/10 bg-white p-5 text-center shadow-[0_20px_40px_-24px_rgba(31,31,31,0.45)] transition-shadow duration-300 hover:shadow-[0_26px_52px_-20px_rgba(15,71,78,0.55)]"
                >
                  <div
                    className={`relative z-10 mb-3.5 flex h-11 w-11 items-center justify-center rounded-2xl ${stat.accentBg} ${stat.accentText} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
                  >
                    <IconComponent className="h-5 w-5" />
                  </div>

                  <div
                    data-target={stat.value}
                    data-suffix={stat.suffix}
                    className={`stat-number-val relative z-10 font-heading text-2xl font-extrabold tracking-tight tabular-nums sm:text-3xl ${stat.accentText}`}
                  >
                    {stat.value.toLocaleString() + stat.suffix}
                  </div>

                  <div className="relative z-10 mt-1.5 font-heading text-xs font-bold leading-tight text-exp-ink sm:text-sm">
                    {stat.label}
                  </div>

                  <div className="relative z-10 mt-1 text-[11px] font-medium leading-tight text-exp-ink/55">
                    {stat.sublabel}
                  </div>

                  <div className="tilt-glare pointer-events-none invisible absolute inset-0 rounded-[1.5rem] opacity-0 mix-blend-soft-light" />
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom velocity-reactive uppercase marquee */}
      <div className="pointer-events-none relative mt-12 overflow-hidden md:mt-16">
        <MarqueeRow
          items={MARQUEE_BOTTOM}
          className="stats-marquee-b text-[clamp(0.95rem,1.9vw,1.35rem)] font-semibold uppercase tracking-[0.24em] text-exp-ink/40"
        />
      </div>
    </section>
  );
};

export default AnimatedStats;
