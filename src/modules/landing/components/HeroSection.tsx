import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowDown,
  MapPin,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  gsap,
  useGSAP,
  SplitText,
  MQ,
  CURATED_EASE,
  scrollToLandingSection,
} from '../lib/motion';
import { BrandPill } from './brand';

const HERO_SLIDES = [
  { src: '/images/LandingPage/1.png', caption: 'Munnar Tea Mist · Idukki' },
  { src: '/images/LandingPage/2.png', caption: 'Alleppey Canals · Alappuzha' },
  { src: '/images/LandingPage/3.png', caption: 'Wayanad Canopy · Wayanad' },
  { src: '/images/LandingPage/4.png', caption: 'Fort Kochi Heritage · Ernakulam' },
  { src: '/images/LandingPage/5.png', caption: 'Varkala Cliffs · Thiruvananthapuram' },
  { src: '/images/LandingPage/6.png', caption: 'Kumarakom Lagoons · Kottayam' },
  { src: '/images/LandingPage/7.png', caption: 'Bekal Coastline · Kasaragod' },
  { src: '/images/LandingPage/8.png', caption: 'Athirappilly Cascades · Thrissur' },
];

const POPULAR_DESTINATIONS = [
  { name: 'Munnar Hills', query: 'Munnar' },
  { name: 'Alleppey Backwaters', query: 'Alleppey' },
  { name: 'Wayanad Rainforests', query: 'Wayanad' },
  { name: 'Fort Kochi Heritage', query: 'Kochi' },
  { name: 'Varkala Cliffs', query: 'Varkala' },
];

const SLIDE_SECONDS = 6;
const ACCENT_TEXT =
  'bg-gradient-to-r from-exp-sun to-exp-gold bg-clip-text text-transparent pr-[0.04em]';

export const HeroSection = () => {
  const root = useRef<HTMLElement>(null);
  const navigate = useNavigate();

  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slideIndexRef = useRef(0);
  const isPausedRef = useRef(false);
  const nextTimerRef = useRef<gsap.core.Tween | null>(null);
  const barTweenRef = useRef<gsap.core.Tween | null>(null);
  const kenBurnsTweenRef = useRef<gsap.core.Tween | null>(null);
  const goToSlideRef = useRef<(idx: number) => void>(() => {});
  const togglePauseRef = useRef<() => void>(() => {});

  useGSAP(
    (_ctx, contextSafe) => {
      const slides = gsap.utils.toArray<HTMLElement>('.l-hero-slide');
      const bars = gsap.utils.toArray<HTMLElement>('.l-hero-bar-fill');
      const captions = gsap.utils.toArray<HTMLElement>('.l-hero-caption');
      const counter = root.current?.querySelector<HTMLElement>('.l-hero-count');
      const mm = gsap.matchMedia();

      gsap.set(slides, { autoAlpha: 0, zIndex: 1 });
      gsap.set(slides[0], { autoAlpha: 1, zIndex: 2 });
      gsap.set(captions, { autoAlpha: 0, y: 10 });
      gsap.set(captions[0], { autoAlpha: 1, y: 0 });
      gsap.set(bars, { scaleX: 0 });

      const scheduleNext = (idx: number) => {
        nextTimerRef.current?.kill();
        barTweenRef.current?.kill();
        kenBurnsTweenRef.current?.kill();

        const img = slides[idx]?.querySelector('img');
        if (img && !window.matchMedia(MQ.reduce).matches) {
          kenBurnsTweenRef.current = gsap.fromTo(
            img,
            { scale: 1.15, xPercent: idx % 2 ? -2.5 : 2.5 },
            { scale: 1, xPercent: 0, duration: SLIDE_SECONDS + 1.4, ease: 'none' }
          );
        }

        if (bars[idx]) {
          barTweenRef.current = gsap.fromTo(
            bars[idx],
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: SLIDE_SECONDS,
              ease: 'none',
              paused: isPausedRef.current,
            }
          );
        }

        if (counter) {
          counter.textContent = String(idx + 1).padStart(2, '0');
        }

        if (!isPausedRef.current) {
          nextTimerRef.current = gsap.delayedCall(SLIDE_SECONDS, () => {
            transitionTo((slideIndexRef.current + 1) % slides.length);
          });
        }
      };

      const transitionTo = (targetIdx: number) => {
        const prev = slideIndexRef.current;
        if (targetIdx === prev) return;
        slideIndexRef.current = targetIdx;
        setActiveSlide(targetIdx);

        if (bars[prev]) gsap.set(bars[prev], { scaleX: 0 });
        gsap.set(slides[targetIdx], { zIndex: 2 });
        gsap.set(slides[prev], { zIndex: 1 });

        gsap.fromTo(
          slides[targetIdx],
          { autoAlpha: 0 },
          {
            autoAlpha: 1,
            duration: 1.35,
            ease: 'power2.inOut',
            onComplete: () => {
              gsap.set(slides[prev], { autoAlpha: 0 });
            },
          }
        );

        if (captions[prev]) {
          gsap.to(captions[prev], { autoAlpha: 0, y: -8, duration: 0.4 });
        }
        if (captions[targetIdx]) {
          gsap.fromTo(
            captions[targetIdx],
            { autoAlpha: 0, y: 8 },
            { autoAlpha: 1, y: 0, duration: 0.6, delay: 0.25 }
          );
        }

        scheduleNext(targetIdx);
      };

      goToSlideRef.current = contextSafe!(transitionTo);
      togglePauseRef.current = contextSafe!(() => {
        const nextPaused = !isPausedRef.current;
        isPausedRef.current = nextPaused;
        setIsPaused(nextPaused);
        if (nextPaused) {
          nextTimerRef.current?.kill();
          barTweenRef.current?.pause();
          kenBurnsTweenRef.current?.pause();
        } else {
          barTweenRef.current?.resume();
          kenBurnsTweenRef.current?.resume();
          const remaining = Math.max(
            0.5,
            SLIDE_SECONDS * (1 - (barTweenRef.current?.progress() ?? 0))
          );
          nextTimerRef.current?.kill();
          nextTimerRef.current = gsap.delayedCall(remaining, () => {
            transitionTo((slideIndexRef.current + 1) % slides.length);
          });
        }
      });

      mm.add(MQ.motionOK, () => {
        const intro = gsap.timeline({ defaults: { ease: CURATED_EASE } });

        intro.from('.l-hero-media', { scale: 1.18, duration: 1.8, ease: 'power3.out' }, 0);
        intro.from('.l-hero-veil', { autoAlpha: 1, duration: 1.2, ease: 'power2.out' }, 0);

        SplitText.create('.l-hero-title', {
          type: 'lines,words',
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) => {
            self.words.forEach((w) => {
              const em = w.closest('.l-hero-accent');
              if (!em) return;
              em.classList.remove(...ACCENT_TEXT.split(' '));
              w.classList.add(...ACCENT_TEXT.split(' '));
            });
            return gsap.from(self.words, {
              yPercent: 115,
              rotate: 3.5,
              duration: 1.2,
              stagger: 0.05,
              ease: 'expo.out',
              delay: 0.25,
            });
          },
        });

        intro
          .from('.l-hero-eyebrow', { y: 18, opacity: 0, duration: 0.85 }, 0.3)
          .from('.l-hero-sub', { y: 24, opacity: 0, duration: 0.95 }, 0.6)
          .from('.l-hero-safety', { y: 16, opacity: 0, scale: 0.96, duration: 0.8 }, 0.78);

        if (root.current?.querySelector('.l-hero-tags > *')) {
          intro.from(
            '.l-hero-tags > *',
            {
              y: 16,
              opacity: 0,
              stagger: 0.05,
              duration: 0.75,
              clearProps: 'transform,opacity',
            },
            0.9
          );
        }

        intro.from('.l-hero-meta > *', { y: 14, opacity: 0, stagger: 0.08, duration: 0.85 }, 1.05);

        scheduleNext(0);
      });

      // Desktop-only scroll parallax & ambient glow drift (keeps mobile touch scroll 60fps)
      mm.add(`${MQ.desktop} and ${MQ.motionOK}`, () => {
        gsap.to('.l-hero-glow', {
          scale: 1.24,
          xPercent: 10,
          yPercent: -8,
          duration: 7.5,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          stagger: 2.2,
        });

        gsap
          .timeline({
            scrollTrigger: {
              trigger: root.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          })
          .to('.l-hero-parallax', { yPercent: 18, scale: 1.07, ease: 'none' }, 0)
          .to('.l-hero-content', { y: -80, opacity: 0, ease: 'none' }, 0)
          .to('.l-hero-veil-scroll', { opacity: 0.82, ease: 'none' }, 0);
      });

      mm.add(MQ.reduce, () => {
        gsap.set(bars[0], { scaleX: 1 });
      });

      // Desktop fine-pointer parallax via quickTo
      mm.add(`${MQ.desktop} and ${MQ.hoverFine} and ${MQ.motionOK}`, () => {
        const xTo = gsap.quickTo('.l-hero-media', 'x', { duration: 1.2, ease: 'power3' });
        const yTo = gsap.quickTo('.l-hero-media', 'y', { duration: 1.2, ease: 'power3' });
        const onMove = contextSafe!((e: MouseEvent) => {
          const { innerWidth: w, innerHeight: h } = window;
          xTo((e.clientX / w - 0.5) * -26);
          yTo((e.clientY / h - 0.5) * -18);
        });
        const el = root.current!;
        el.addEventListener('mousemove', onMove);
        return () => el.removeEventListener('mousemove', onMove);
      });

      return () => {
        nextTimerRef.current?.kill();
        barTweenRef.current?.kill();
        kenBurnsTweenRef.current?.kill();
      };
    },
    { scope: root }
  );

  const handleGoToSlide = (idx: number) => {
    goToSlideRef.current(idx);
  };

  const handleTogglePause = () => {
    togglePauseRef.current();
  };

  return (
    <section
      ref={root}
      aria-label="TripHavenCo Hero"
      className="relative isolate flex min-h-[780px] w-full flex-col overflow-hidden bg-exp-ink text-white sm:min-h-[760px] lg:h-[calc(100svh-6.25rem)] lg:min-h-[650px]"
    >
      {/* Parallax Ken Burns Background Slideshow */}
      <div className="l-hero-parallax absolute inset-0 will-change-transform">
        <div className="l-hero-media absolute -inset-8">
          {HERO_SLIDES.map((slide, idx) => (
            <div key={slide.src} className="l-hero-slide absolute inset-0 overflow-hidden">
              <img
                src={slide.src}
                alt={slide.caption}
                className="h-full w-full object-cover"
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding="async"
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Editorial Gradients & Ambient Brand Glows */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-exp-ink via-exp-ink/50 to-exp-night/55" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-exp-night/80 via-exp-night/25 to-transparent" />
      <div className="l-hero-glow pointer-events-none absolute -bottom-44 -left-32 hidden h-[32rem] w-[32rem] rounded-full bg-exp-teal/30 blur-[130px] md:block" />
      <div className="l-hero-glow pointer-events-none absolute -right-24 top-1/4 hidden h-[26rem] w-[26rem] rounded-full bg-exp-sun/15 blur-[120px] md:block" />
      <div className="l-hero-veil-scroll pointer-events-none absolute inset-0 bg-exp-ink opacity-0" />
      <div className="l-hero-veil pointer-events-none absolute inset-0 bg-exp-ink opacity-0" />

      {/* Main Content — calibrated clearance below floating EnhancedSearchBar on mobile & desktop */}
      <div className="l-hero-content relative z-20 mx-auto my-auto flex w-[min(1280px,92%)] flex-col items-center pb-20 pt-64 text-center sm:pt-60 md:pt-44 lg:items-start lg:pb-20 lg:pt-28 lg:text-left">
        <div className="l-hero-eyebrow mb-3 sm:mb-4">
          <BrandPill tone="sun">
            <Sparkles className="h-3.5 w-3.5" />
            Community tourism across Kerala
          </BrandPill>
        </div>

        <h1 className="l-hero-title max-w-4xl font-heading text-[clamp(2.05rem,4.8vw,4.35rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-white">
          Don&apos;t book just a room.{' '}
          <br className="hidden sm:block" />
          Live with <em className={`l-hero-accent not-italic ${ACCENT_TEXT}`}>real people.</em>
        </h1>

        <p className="l-hero-sub mt-3.5 max-w-2xl text-sm font-normal leading-relaxed text-white/85 sm:mt-4 sm:text-base md:text-[17px] text-pretty">
          Stay with a real family in verified homes across Kerala, backed by dedicated on-ground assistance for emergencies.
        </p>

        <div className="l-hero-safety mt-3.5 inline-flex items-center gap-2 rounded-full border border-exp-sun/35 bg-exp-sun/10 px-4 py-1.5 text-[11px] font-medium tracking-wide text-exp-sun backdrop-blur-md sm:text-xs">
          <ShieldCheck className="h-4 w-4 shrink-0 text-exp-sun" />
          <span>Community Safety Net · Verified host · Quest safety</span>
        </div>

        {/* Popular Destinations Chips */}
        {/* <div className="l-hero-tags mt-5 flex max-w-2xl flex-wrap items-center justify-center gap-2 lg:justify-start">
          <span className="mr-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white/55">
            Popular destinations:
          </span>
          {POPULAR_DESTINATIONS.map((dest) => (
            <button
              key={dest.name}
              type="button"
              onClick={() =>
                navigate(`/properties?destination=${encodeURIComponent(dest.query)}`)
              }
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-exp-sun/60 hover:bg-white/20 active:scale-95"
            >
              <MapPin className="h-3 w-3 text-exp-sun" />
              <span>{dest.name}</span>
            </button>
          ))}
        </div> */}

        {/* Editorial Scroll Cue */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
          <button
            type="button"
            onClick={() => scrollToLandingSection('curated-destinations')}
            className="group inline-flex items-center gap-2 rounded-full bg-exp-teal px-6 py-2.5 text-xs font-semibold text-exp-ink shadow-[0_12px_30px_-10px_rgba(43,176,187,0.85)] transition-colors duration-300 hover:bg-exp-sun sm:text-sm"
          >
            <span>Explore curated stays</span>
            <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
          </button>
          <button
            type="button"
            onClick={() => navigate('/experiences')}
            className="rounded-full border border-white/30 px-6 py-2.5 text-xs font-semibold text-white backdrop-blur-md transition-colors duration-300 hover:border-white hover:bg-white/10 sm:text-sm"
          >
            Discover local experiences
          </button>
        </div>
      </div>

      {/* Bottom Telemetry Bar */}
      <div className="l-hero-meta absolute inset-x-0 bottom-0 z-20 mx-auto flex w-[min(1280px,92%)] items-center justify-between gap-4 border-t border-white/10 py-3.5 text-xs text-white/65">
        <div className="hidden items-center gap-6 sm:flex">
          <span>
            <strong className="font-heading text-sm text-white">14</strong> Districts of Kerala
          </span>
          <span className="h-3 w-px bg-white/20" aria-hidden />
          <span>
            <strong className="font-heading text-sm text-white">100%</strong> Host Verified
          </span>
          <span className="hidden h-3 w-px bg-white/20 md:inline-block" aria-hidden />
          <span className="hidden md:inline">
            <strong className="font-heading text-sm text-white">24/7</strong> Local ATP Safety
          </span>
        </div>

        <div className="ml-auto flex items-center gap-3 sm:gap-4">
          <div className="relative hidden h-4 min-w-[210px] md:block">
            {HERO_SLIDES.map((s) => (
              <span
                key={s.caption}
                className="l-hero-caption absolute right-0 whitespace-nowrap font-medium text-white/75"
              >
                {s.caption}
              </span>
            ))}
          </div>

          <span className="font-heading text-xs text-white tabular-nums sm:text-sm">
            <span className="l-hero-count font-bold text-exp-sun">
              {String(activeSlide + 1).padStart(2, '0')}
            </span>
            <span className="text-white/40"> / {String(HERO_SLIDES.length).padStart(2, '0')}</span>
          </span>

          <div className="flex items-center gap-1">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.src}
                type="button"
                onClick={() => handleGoToSlide(idx)}
                aria-label={`View slide ${idx + 1}: ${s.caption}`}
                className="group px-0.5 py-2 focus-visible:outline-none"
              >
                <span className="block h-[2px] w-4 overflow-hidden rounded-full bg-white/25 transition-all group-hover:bg-white/45 sm:w-6">
                  <span
                    className={`l-hero-bar-fill block h-full w-full origin-left bg-exp-sun ${
                      idx === activeSlide ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleTogglePause}
            aria-label={isPaused ? 'Play hero slideshow' : 'Pause hero slideshow'}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-exp-sun"
          >
            {isPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
