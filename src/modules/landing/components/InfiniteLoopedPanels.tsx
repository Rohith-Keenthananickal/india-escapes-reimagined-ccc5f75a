import { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin, Pause, Play, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useDestinationPanels } from '../hooks/useDestinationPanels';
import { gsap, useGSAP, ScrollTrigger, SplitText, MQ } from '../lib/motion';
import { BrandPill, ContourPattern } from './brand';

export const InfiniteLoopedPanels = () => {
  const containerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const isHoveredRef = useRef(false);
  const isPausedRef = useRef(false);
  const [isPaused, setIsPaused] = useState(false);

  const navigate = useNavigate();
  const { data: destinations = [], isLoading } = useDestinationPanels();

  const loopCopies = destinations.length < 4 ? 3 : 2;
  const duplicatedList = useMemo(() => {
    if (destinations.length === 0) return [];
    return Array.from({ length: loopCopies }, () => destinations).flat();
  }, [destinations, loopCopies]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MQ.motionOK, () => {
        SplitText.create('.dest-heading', {
          type: 'lines,words',
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.words, {
              yPercent: 105,
              duration: 0.95,
              stagger: 0.04,
              ease: 'expo.out',
              scrollTrigger: { trigger: '.dest-heading', start: 'top 86%' },
            }),
        });
      });

      const track = trackRef.current;
      if (!track || duplicatedList.length === 0) return;

      mm.add(MQ.motionOK, () => {
        if (tweenRef.current) {
          tweenRef.current.kill();
          tweenRef.current = null;
        }

        gsap.set(track, { xPercent: 0 });
        const shiftPercent = -(100 / loopCopies);

        const loopTween = gsap.to(track, {
          xPercent: shiftPercent,
          duration: Math.max(26, destinations.length * 5),
          ease: 'none',
          repeat: -1,
        });
        loopTween.totalTime(loopTween.duration() * 500);
        tweenRef.current = loopTween;

        // Velocity-reactive ribbon speed (desktop only to keep mobile touch scroll light)
        if (window.matchMedia(MQ.desktop).matches) {
          ScrollTrigger.create({
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            onUpdate: (self) => {
              if (!tweenRef.current || isHoveredRef.current || isPausedRef.current) return;
              const boost = gsap.utils.clamp(1, 5.5, 1 + Math.abs(self.getVelocity()) / 400);
              const dir = self.direction || 1;
              gsap.to(tweenRef.current, { timeScale: boost * dir, duration: 0.25, overwrite: 'auto' });
              gsap.to(tweenRef.current, {
                timeScale: dir,
                duration: 1.1,
                delay: 0.2,
                ease: 'power2.out',
              });
            },
          });
        }
      });
    },
    { scope: containerRef, dependencies: [duplicatedList.length, destinations.length, loopCopies] }
  );

  const handleMouseEnter = () => {
    isHoveredRef.current = true;
    if (tweenRef.current && !isPausedRef.current) {
      gsap.to(tweenRef.current, { timeScale: 0, duration: 0.35, overwrite: 'auto' });
    }
  };

  const handleMouseLeave = () => {
    isHoveredRef.current = false;
    if (tweenRef.current && !isPausedRef.current) {
      gsap.to(tweenRef.current, { timeScale: 1, duration: 0.6, overwrite: 'auto' });
    }
  };

  const togglePause = () => {
    const next = !isPausedRef.current;
    isPausedRef.current = next;
    setIsPaused(next);
    if (tweenRef.current) {
      gsap.to(tweenRef.current, {
        timeScale: next ? 0 : 1,
        duration: 0.35,
        overwrite: 'auto',
      });
    }
  };

  return (
    <section
      id="curated-destinations"
      ref={containerRef}
      className="relative w-full overflow-hidden bg-exp-cream py-20 text-exp-ink md:py-24"
    >
      <ContourPattern className="text-exp-gold/25" seed={2} rings={10} />
      <div className="pointer-events-none absolute -left-32 top-0 hidden h-[26rem] w-[26rem] rounded-full bg-exp-teal/15 blur-[110px] md:block" />
      <div className="pointer-events-none absolute -right-32 bottom-0 hidden h-[24rem] w-[24rem] rounded-full bg-exp-sun/35 blur-[110px] md:block" />

      <div className="relative mx-auto mb-10 flex w-[min(1280px,92%)] flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <BrandPill tone="teal" className="mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            Curated Escapes Showcase
          </BrandPill>
          <h2 className="dest-heading font-heading text-[clamp(1.9rem,4vw,3.3rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-exp-ink">
            Curated Kerala <span className="text-exp-deep">Destinations</span>
          </h2>
          <p className="mt-2 max-w-xl text-sm text-exp-ink/65 sm:text-base">
            Hover any region to pause the ribbon and explore verified homestay collections.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          {destinations.length > 0 && (
            <button
              type="button"
              onClick={togglePause}
              aria-label={isPaused ? 'Resume destination marquee' : 'Pause destination marquee'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-exp-ink/15 bg-white text-exp-ink shadow-sm transition-colors hover:border-exp-teal hover:text-exp-deep"
            >
              {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
          )}
          <button
            type="button"
            onClick={() => navigate('/properties')}
            className="group inline-flex items-center gap-2 rounded-full bg-exp-ink px-5 py-2.5 text-xs font-semibold text-white shadow-md transition-colors hover:bg-exp-deep sm:text-sm"
          >
            <span>View all regions</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="relative mx-auto flex w-[min(1280px,92%)] gap-5 overflow-hidden">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-[26rem] w-72 shrink-0 overflow-hidden rounded-[1.75rem] border border-black/10 bg-white sm:w-80"
            >
              <Skeleton className="h-full w-full" />
            </div>
          ))}
        </div>
      ) : destinations.length === 0 ? (
        <div className="relative mx-auto w-[min(1280px,92%)]">
          <div className="rounded-[1.75rem] border border-dashed border-exp-ink/20 bg-white/80 p-10 text-center backdrop-blur">
            <Sparkles className="mx-auto mb-3 h-10 w-10 text-exp-teal/60" />
            <h3 className="font-heading text-base font-bold text-exp-ink">
              No destinations with stays yet
            </h3>
            <p className="mt-1 text-xs text-exp-ink/65 sm:text-sm">
              Destination panels appear here once approved homestays are listed in those places.
            </p>
          </div>
        </div>
      ) : (
        <div
          className="relative w-full overflow-hidden py-4 select-none"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div ref={trackRef} className="flex w-max gap-6 pl-6">
            {duplicatedList.map((dest, index) => (
              <div
                key={`${dest.id}-${index}`}
                role="button"
                tabIndex={0}
                onClick={() =>
                  navigate(`/properties?destination=${encodeURIComponent(dest.query)}`)
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(`/properties?destination=${encodeURIComponent(dest.query)}`);
                  }
                }}
                className="group relative flex h-[25rem] w-72 shrink-0 cursor-pointer flex-col justify-between overflow-hidden rounded-[1.75rem] border border-black/10 bg-exp-ink text-white shadow-[0_24px_48px_-24px_rgba(15,71,78,0.55)] transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_32px_60px_-20px_rgba(26,132,145,0.65)] sm:w-80"
              >
                <div className="absolute inset-0 h-full w-full overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    draggable={false}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-exp-ink via-exp-ink/35 to-black/20 transition-opacity duration-300" />
                </div>

                <div className="relative z-10 flex items-center justify-between p-5">
                  <Badge className="border-0 bg-white/95 text-xs font-bold text-exp-ink shadow-md backdrop-blur">
                    {dest.badge}
                  </Badge>
                  <span className="rounded-full bg-exp-sun px-2.5 py-0.5 font-heading text-[11px] font-extrabold text-exp-ink shadow">
                    {String((index % destinations.length) + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="relative z-10 space-y-3 p-6">
                  <div>
                    <h3 className="flex items-center gap-2 font-heading text-2xl font-extrabold leading-tight tracking-tight text-white transition-colors group-hover:text-exp-sun">
                      <MapPin className="h-4 w-4 shrink-0 text-exp-teal" />
                      <span>{dest.name}</span>
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs font-light leading-relaxed text-white/80">
                      {dest.tagline}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/15 pt-3 text-xs">
                    <span className="font-medium text-white/90">
                      {dest.staysCount > 0
                        ? `${dest.staysCount}+ verified homestays`
                        : 'Explore stays'}
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-exp-sun transition-transform duration-300 group-hover:translate-x-1.5">
                      Explore <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default InfiniteLoopedPanels;
