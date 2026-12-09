import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  ImageOff,
  Leaf,
  MapPin,
  Snowflake,
  Sparkles,
  Sun,
  Waves,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useSeasonalProperties } from '@/modules/landing/hooks/useSeasonalProperties';
import {
  gsap,
  useGSAP,
  SplitText,
  MQ,
  bindTiltCards,
} from '@/modules/landing/lib/motion';
import { BrandPill, ContourPattern } from '@/modules/landing/components/brand';

interface SeasonMeta {
  id: string;
  apiValue: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  icon: typeof Sun;
  surfaceTint: string;
  tabColor: string;
  tabTextColor: string;
  badgeBg: string;
}

const SEASONS: SeasonMeta[] = [
  {
    id: 'summer',
    apiValue: 'Summer',
    title: 'Summer Escapes',
    shortTitle: 'Summer',
    subtitle: 'Misty Hill Stations & Cool Estates (Mar - May)',
    icon: Sun,
    surfaceTint: '#FFF8EC',
    tabColor: '#FFD26E',
    tabTextColor: '#1F1F1F',
    badgeBg: 'bg-amber-100 text-amber-900 border-amber-200',
  },
  {
    id: 'monsoon',
    apiValue: 'Monsoon',
    title: 'Monsoon Magic',
    shortTitle: 'Monsoon',
    subtitle: 'Ayurvedic Rejuvenation & Lush Greenery (Jun - Aug)',
    icon: Waves,
    surfaceTint: '#F0F9FA',
    tabColor: '#2BB0BB',
    tabTextColor: '#1F1F1F',
    badgeBg: 'bg-teal-100 text-[#1A8491] border-teal-200',
  },
  {
    id: 'onam',
    apiValue: 'Onam',
    title: 'Onam Harvest Specials',
    shortTitle: 'Onam Specials',
    subtitle: 'Grand Sadhya Feasts & Boat Races (Aug - Sep)',
    icon: Leaf,
    surfaceTint: '#FFFDF5',
    tabColor: '#1A8491',
    tabTextColor: '#FFFFFF',
    badgeBg: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  },
  {
    id: 'winter',
    apiValue: 'Winter',
    title: 'Winter Holidays',
    shortTitle: 'Winter',
    subtitle: 'Pleasant Sun, Golden Sands & Campfires (Nov - Feb)',
    icon: Snowflake,
    surfaceTint: '#F4F8FB',
    tabColor: '#1F1F1F',
    tabTextColor: '#FFD26E',
    badgeBg: 'bg-sky-100 text-sky-900 border-sky-200',
  },
];

export const SeasonalBooking = () => {
  const [activeTab, setActiveTab] = useState('summer');
  const containerRef = useRef<HTMLElement>(null);
  const tabsRowRef = useRef<HTMLDivElement>(null);
  const cardsGridRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const activeSeason = SEASONS.find((s) => s.id === activeTab) || SEASONS[0];
  const { data: properties, isLoading } = useSeasonalProperties(activeSeason.apiValue, 3);

  // Heading entrance
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motionOK, () => {
        SplitText.create('.seasonal-heading', {
          type: 'lines,words',
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.words, {
              yPercent: 105,
              duration: 0.9,
              stagger: 0.04,
              ease: 'expo.out',
              scrollTrigger: { trigger: '.seasonal-heading', start: 'top 86%' },
            }),
        });
      });
    },
    { scope: containerRef }
  );

  // Sliding tab indicator + ambient background color morph
  useGSAP(
    () => {
      const row = tabsRowRef.current;
      const activeBtn = row?.querySelector<HTMLElement>(`[data-season="${activeTab}"]`);
      const reduced = window.matchMedia(MQ.reduce).matches;

      if (containerRef.current) {
        gsap.to(containerRef.current, {
          backgroundColor: activeSeason.surfaceTint,
          duration: reduced ? 0 : 0.75,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }

      if (row && activeBtn) {
        gsap.to('.season-tab-indicator', {
          x: activeBtn.offsetLeft,
          width: activeBtn.offsetWidth,
          backgroundColor: activeSeason.tabColor,
          duration: reduced ? 0 : 0.55,
          ease: 'expo.out',
        });
      }
    },
    { dependencies: [activeTab], scope: containerRef }
  );

  // Cards entrance + 3D tilt
  useGSAP(
    () => {
      if (!cardsGridRef.current || isLoading) return;
      const cards = gsap.utils.toArray<HTMLElement>('.seasonal-card');
      if (cards.length === 0) return;

      const mm = gsap.matchMedia();

      mm.add(MQ.motionOK, () => {
        gsap.fromTo(
          cards,
          { y: 36, autoAlpha: 0, scale: 0.96 },
          {
            y: 0,
            autoAlpha: 1,
            scale: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: 'expo.out',
            clearProps: 'opacity,visibility',
          }
        );
      });

      mm.add(`${MQ.hoverFine} and ${MQ.motionOK}`, () => {
        return bindTiltCards(cards, {
          maxRotateX: 6,
          maxRotateY: 7,
          glareSelector: '.tilt-glare',
          imageSelector: '.tilt-img',
          imageScale: 1.07,
          perspective: 1000,
        });
      });
    },
    { dependencies: [activeTab, isLoading, properties?.length], scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      style={{ backgroundColor: SEASONS[0].surfaceTint }}
      className="relative overflow-hidden border-y border-black/5 py-20 text-exp-ink md:py-28"
    >
      <ContourPattern className="text-exp-teal/[0.1]" seed={15} rings={10} />
      <div className="pointer-events-none absolute -left-36 top-0 hidden h-[26rem] w-[26rem] rounded-full bg-exp-sun/25 blur-[120px] md:block" />
      <div className="pointer-events-none absolute -right-36 bottom-0 hidden h-[26rem] w-[26rem] rounded-full bg-exp-teal/15 blur-[120px] md:block" />

      <div className="relative mx-auto w-[min(1280px,92%)]">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <BrandPill tone="soft" className="mb-4">
            <Sparkles className="h-3.5 w-3.5 text-exp-teal" />
            Time Your Trip
          </BrandPill>
          <h2 className="seasonal-heading font-heading text-[clamp(2rem,4.4vw,3.5rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-exp-ink">
            Book by <span className="text-exp-deep">Season &amp; Festival</span>
          </h2>
          <p className="mt-2.5 text-sm font-medium text-exp-ink/65 sm:text-base">
            {activeSeason.subtitle}
          </p>
        </div>

        {/* Sliding Pill Season Selector */}
        <div className="mb-10 flex justify-center">
          <div
            ref={tabsRowRef}
            role="tablist"
            aria-label="Kerala travel seasons"
            className="relative flex max-w-full gap-1 overflow-x-auto rounded-full bg-white p-1.5 shadow-[0_12px_32px_-16px_rgba(26,132,145,0.4)] ring-1 ring-exp-teal/15 scrollbar-hide"
          >
            <span
              className="season-tab-indicator pointer-events-none absolute left-0 top-1.5 h-[calc(100%-0.75rem)] w-0 rounded-full shadow-md"
              aria-hidden
            />
            {SEASONS.map((season) => {
              const Icon = season.icon;
              const isActive = activeTab === season.id;
              return (
                <button
                  key={season.id}
                  role="tab"
                  type="button"
                  data-season={season.id}
                  aria-selected={isActive}
                  onClick={() => setActiveTab(season.id)}
                  style={isActive ? { color: season.tabTextColor } : undefined}
                  className={`relative z-10 flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-xs font-bold transition-colors duration-300 sm:px-5 sm:text-sm ${
                    isActive ? '' : 'text-exp-ink/65 hover:text-exp-deep'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{season.title}</span>
                  <span className="sm:hidden">{season.shortTitle}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          ref={cardsGridRef}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          style={{ perspective: 1200 }}
        >
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-[1.75rem] border border-black/10 bg-white"
              >
                <Skeleton className="aspect-[16/10] w-full" />
                <div className="space-y-3 p-6">
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-5 w-1/3" />
                </div>
              </div>
            ))
          ) : !properties || properties.length === 0 ? (
            <div className="col-span-full rounded-[1.75rem] border border-dashed border-exp-ink/20 bg-white/85 p-10 text-center backdrop-blur">
              <Sparkles className="mx-auto mb-3 h-10 w-10 text-exp-teal/60" />
              <h3 className="font-heading text-lg font-bold text-exp-ink">
                No {activeSeason.title.toLowerCase()} stays tagged yet
              </h3>
              <p className="mx-auto mt-1 mb-4 max-w-md text-sm text-exp-ink/65">
                Hosts mark seasonal experiences on their property details. Browse all Kerala homestays meanwhile.
              </p>
              <button
                type="button"
                onClick={() => navigate('/properties')}
                className="inline-flex items-center gap-1.5 rounded-full bg-exp-teal px-5 py-2.5 text-xs font-bold text-exp-ink transition-colors hover:bg-exp-sun"
              >
                Explore all properties <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ) : (
            properties.map((prop) => {
              const image = prop.images?.[0];
              const perk =
                prop.amenities?.[0] ||
                (prop.isCertified
                  ? 'Verified Stay'
                  : prop.classification !== 'UNCLASSIFIED'
                    ? prop.classification
                    : 'Seasonal Stay');

              return (
                <div
                  key={prop.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => navigate(`/property/${prop.id}`)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate(`/property/${prop.id}`);
                    }
                  }}
                  className="seasonal-card group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[1.75rem] border border-black/10 bg-white shadow-[0_20px_48px_-24px_rgba(15,71,78,0.45)] transition-shadow duration-300 hover:shadow-[0_28px_60px_-20px_rgba(26,132,145,0.5)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-exp-teal"
                >
                  <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-exp-mist">
                    {image ? (
                      <img
                        src={image}
                        alt={prop.title}
                        className="tilt-img h-full w-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex flex-col items-center text-gray-400">
                        <ImageOff className="mb-1 h-8 w-8" />
                        <span className="text-xs">No photo</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <Badge
                      className={`absolute left-4 top-4 ${activeSeason.badgeBg} border text-xs font-bold shadow-sm`}
                    >
                      {perk}
                    </Badge>
                  </div>

                  <div className="p-6">
                    <div className="mb-1.5 flex items-center gap-1.5 text-xs text-exp-ink/60">
                      <MapPin className="h-3.5 w-3.5 text-exp-teal" />
                      <span className="truncate">{prop.location}</span>
                    </div>

                    <h3 className="mb-4 line-clamp-1 font-heading text-lg font-extrabold text-exp-ink transition-colors group-hover:text-exp-deep">
                      {prop.title}
                    </h3>

                    <div className="flex items-center justify-between border-t border-black/10 pt-4">
                      <div>
                        {prop.price > 0 ? (
                          <>
                            <span className="font-heading text-xl font-extrabold text-exp-deep">
                              ₹{prop.price.toLocaleString()}
                            </span>
                            <span className="ml-1 text-xs text-exp-ink/55">/ night</span>
                          </>
                        ) : (
                          <span className="text-sm font-bold text-exp-deep">On request</span>
                        )}
                      </div>

                      <span className="inline-flex items-center gap-1.5 rounded-full bg-exp-ink px-4 py-1.5 text-xs font-bold text-white transition-colors group-hover:bg-exp-teal group-hover:text-exp-ink">
                        <span>Reserve</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>

                  <div className="tilt-glare pointer-events-none invisible absolute inset-0 rounded-[1.75rem] opacity-0 mix-blend-soft-light" />
                </div>
              );
            })
          )}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-black/10 bg-white px-6 py-3 text-xs text-exp-ink/80 shadow-sm sm:text-sm">
            <Calendar className="h-4 w-4 shrink-0 text-exp-deep" />
            <span>
              <strong>Kerala Cultural Highlights:</strong> Thrissur Pooram (Apr-May) • Nehru Trophy
              Boat Race (Aug) • Onam Celebrations (Aug-Sep) • Cochin Carnival (Dec)
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SeasonalBooking;
