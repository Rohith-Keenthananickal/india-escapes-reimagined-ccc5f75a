import { useCallback, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, RefreshCw, Sparkles } from 'lucide-react';
import HomestayFilters from '@/components/HomestayFilters';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useWishlistIdsQuery, useWishlistMutations } from '@/modules/wishlist';
import { useRequireAuth } from '@/modules/cart/hooks/useRequireAuth';
import { useLandingProperties, DEFAULT_LANDING_FILTERS } from '../hooks/useLandingProperties';
import type {
  FilterState,
  LandingPropertyCard,
  PropertySearchFilters,
} from '../types/landing.types';
import { gsap, useGSAP, ScrollTrigger, SplitText, MQ } from '../lib/motion';
import { BrandPill, ContourPattern } from './brand';
import { HomestayCard } from './HomestayCard';

export const HomestayDiscoverySection = () => {
  const containerRef = useRef<HTMLElement>(null);
  const [activeFilters, setActiveFilters] = useState<FilterState>({
    category: 'all',
    filters: [],
    sortBy: 'popularity',
    segmentId: null,
  });

  const { requireAuth } = useRequireAuth();
  const { data: likedProperties = [] } = useWishlistIdsQuery();
  const { toggleItem } = useWishlistMutations();

  const searchFilters: PropertySearchFilters = useMemo(
    () => ({
      ...DEFAULT_LANDING_FILTERS,
      segment_id:
        activeFilters.segmentId != null && !Number.isNaN(activeFilters.segmentId)
          ? [activeFilters.segmentId]
          : undefined,
    }),
    [activeFilters.segmentId]
  );

  const { data, isLoading, isError, error, refetch } = useLandingProperties(searchFilters);

  const toggleLike = (id: number) => {
    if (!requireAuth()) return;
    void toggleItem(id, likedProperties.includes(id));
  };

  const handleFiltersChange = useCallback((newFilters: FilterState) => {
    setActiveFilters((prev) => ({
      ...prev,
      ...newFilters,
    }));
  }, []);

  const displayedProperties = useMemo(() => {
    const rawCards: LandingPropertyCard[] = data?.cards || [];

    const filtered = rawCards.filter((property) => {
      if (activeFilters.filters.includes('budget') && property.price >= 4000) {
        return false;
      }
      if (activeFilters.filters.includes('activities') && property.amenities.length <= 2) {
        return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      switch (activeFilters.sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'newest':
          return (a.daysAgo || 999) - (b.daysAgo || 999);
        default:
          return 0;
      }
    });
  }, [data, activeFilters]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MQ.motionOK, () => {
        SplitText.create('.stays-heading', {
          type: 'lines,words',
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.words, {
              yPercent: 105,
              duration: 0.95,
              stagger: 0.04,
              ease: 'expo.out',
              scrollTrigger: { trigger: '.stays-heading', start: 'top 86%' },
            }),
        });
      });

      if (displayedProperties.length === 0) return;

      mm.add(MQ.motionOK, () => {
        const cards = gsap.utils.toArray<HTMLElement>('.homestay-card-item');
        gsap.set(cards, { y: 42, autoAlpha: 0 });
        ScrollTrigger.batch(cards, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              autoAlpha: 1,
              stagger: 0.06,
              duration: 0.8,
              ease: 'expo.out',
              clearProps: 'transform,opacity,visibility',
              overwrite: true,
            }),
        });
      });
    },
    { dependencies: [displayedProperties.length], scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full overflow-hidden bg-exp-mist py-20 text-exp-ink md:py-28"
    >
      <ContourPattern className="text-exp-teal/[0.1]" seed={8} rings={10} />
      <div className="pointer-events-none absolute -left-36 top-16 hidden h-[26rem] w-[26rem] rounded-full bg-exp-teal/10 blur-[120px] md:block" />
      <div className="pointer-events-none absolute -right-36 bottom-12 hidden h-[24rem] w-[24rem] rounded-full bg-exp-sun/20 blur-[120px] md:block" />

      <div className="relative mx-auto w-[min(1280px,92%)]">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <BrandPill tone="soft" className="mb-4">
              <Sparkles className="h-3.5 w-3.5 text-exp-teal" />
              Handpicked Kerala Homestays
            </BrandPill>
            <h2 className="stays-heading font-heading text-[clamp(1.9rem,4.2vw,3.4rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-exp-ink">
              Your next story starts in a <span className="text-exp-deep">Kerala home</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-exp-ink/65 sm:text-base">
              Live with welcoming host families, savor traditional homemade meals, and experience true God&apos;s Own Country culture.
            </p>
          </div>

          <Link
            to="/properties"
            className="group inline-flex items-center gap-2 self-start rounded-full border border-exp-ink/15 bg-white px-5 py-2.5 text-xs font-semibold text-exp-ink shadow-sm transition-all hover:border-exp-teal hover:bg-exp-teal hover:text-exp-ink sm:self-auto sm:text-sm"
          >
            <span>Browse all ({data?.pagination?.total || displayedProperties.length}+)</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <HomestayFilters
          onFiltersChange={handleFiltersChange}
          totalResults={data?.pagination?.total ?? displayedProperties.length}
        />

        {isLoading && (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="space-y-3 overflow-hidden rounded-2xl border border-black/10 bg-white p-4"
              >
                <Skeleton className="aspect-[4/3] w-full rounded-xl" />
                <div className="space-y-2">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
                <div className="flex items-center justify-between border-t border-gray-100 pt-2">
                  <Skeleton className="h-6 w-1/3" />
                  <Skeleton className="h-4 w-1/4" />
                </div>
              </div>
            ))}
          </div>
        )}

        {isError && !isLoading && (
          <div className="mx-auto my-10 max-w-lg rounded-2xl border border-rose-200 bg-rose-50/80 p-8 text-center">
            <AlertCircle className="mx-auto mb-3 h-10 w-10 text-rose-500" />
            <h3 className="font-heading text-lg font-bold text-exp-ink">
              Unable to load homestays
            </h3>
            <p className="mt-1 mb-4 text-sm text-exp-ink/65">
              {error instanceof Error ? error.message : 'Could not connect to the backend server.'}
            </p>
            <Button
              onClick={() => refetch()}
              variant="outline"
              className="gap-2 rounded-full border-rose-300 text-rose-700 hover:bg-rose-100"
            >
              <RefreshCw className="h-4 w-4" /> Try Again
            </Button>
          </div>
        )}

        {!isLoading && !isError && (
          <>
            {displayedProperties.length === 0 ? (
              <div className="mt-8 rounded-[1.75rem] border border-dashed border-exp-ink/20 bg-white p-12 text-center">
                <p className="font-heading text-lg font-semibold text-exp-ink/70">
                  No homestays found matching your selected filters.
                </p>
                <Button
                  variant="outline"
                  className="mt-5 rounded-full"
                  onClick={() =>
                    setActiveFilters({
                      category: 'all',
                      filters: [],
                      sortBy: 'popularity',
                      segmentId: null,
                    })
                  }
                >
                  Reset Filters
                </Button>
              </div>
            ) : (
              <div className="homestay-grid mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {displayedProperties.map((property) => (
                  <div key={property.id} className="homestay-card-item w-full">
                    <HomestayCard
                      property={property}
                      isLiked={likedProperties.includes(property.id)}
                      onToggleLike={toggleLike}
                    />
                  </div>
                ))}
              </div>
            )}

            <div className="mt-12 text-center">
              <Button
                asChild
                className="group rounded-full bg-exp-ink px-8 py-6 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-exp-deep sm:text-base"
              >
                <Link to="/properties" className="inline-flex items-center gap-2">
                  <span>
                    View all Kerala homestays ({data?.pagination?.total || displayedProperties.length}+)
                  </span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default HomestayDiscoverySection;
