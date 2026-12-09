import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useWishlistIdsQuery, useWishlistMutations } from '@/modules/wishlist';
import { useRequireAuth } from '@/modules/cart/hooks/useRequireAuth';
import { useNewlyListedProperties } from '../hooks/useLandingProperties';
import { gsap, useGSAP, ScrollTrigger, SplitText, MQ } from '../lib/motion';
import { BrandPill, ContourPattern } from './brand';
import { HomestayCard } from './HomestayCard';

export const NewlyListedSection = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { data: properties, isLoading } = useNewlyListedProperties(4);
  const { requireAuth } = useRequireAuth();
  const { data: likedProperties = [] } = useWishlistIdsQuery();
  const { toggleItem } = useWishlistMutations();

  const toggleLike = (id: number) => {
    if (!requireAuth()) return;
    void toggleItem(id, likedProperties.includes(id));
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MQ.motionOK, () => {
        SplitText.create('.newly-heading', {
          type: 'lines,words',
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.words, {
              yPercent: 105,
              duration: 0.9,
              stagger: 0.04,
              ease: 'expo.out',
              scrollTrigger: { trigger: '.newly-heading', start: 'top 86%' },
            }),
        });
      });

      if (!properties || properties.length === 0) return;

      mm.add(`${MQ.desktop} and ${MQ.motionOK}`, () => {
        const oddCards = gsap.utils.toArray<HTMLElement>('.newly-card-item:nth-child(odd)');
        const evenCards = gsap.utils.toArray<HTMLElement>('.newly-card-item:nth-child(even)');
        gsap.fromTo(
          oddCards,
          { y: 18 },
          {
            y: -18,
            ease: 'none',
            scrollTrigger: {
              trigger: '.newly-grid',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
        gsap.fromTo(
          evenCards,
          { y: -12 },
          {
            y: 18,
            ease: 'none',
            scrollTrigger: {
              trigger: '.newly-grid',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      mm.add(MQ.motionOK, () => {
        const cards = gsap.utils.toArray<HTMLElement>('.newly-card-item');
        gsap.set(cards, { autoAlpha: 0, scale: 0.96 });
        ScrollTrigger.batch(cards, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              autoAlpha: 1,
              scale: 1,
              stagger: 0.08,
              duration: 0.85,
              ease: 'expo.out',
              clearProps: 'opacity,visibility,scale',
              overwrite: true,
            }),
        });
      });
    },
    { dependencies: [properties?.length], scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-exp-cream py-20 text-exp-ink md:py-28"
    >
      <ContourPattern className="text-exp-teal/[0.11]" seed={12} rings={10} />
      <div className="pointer-events-none absolute -right-32 top-0 hidden h-[26rem] w-[26rem] rounded-full bg-exp-sun/30 blur-[120px] md:block" />

      <div className="relative mx-auto w-[min(1280px,92%)]">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <BrandPill tone="teal" className="mb-4">
              <Clock className="h-3.5 w-3.5" />
              Freshly Verified Arrivals
            </BrandPill>
            <h2 className="newly-heading font-heading text-[clamp(1.9rem,4.2vw,3.4rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-exp-ink">
              Newly Listed <span className="text-exp-deep">Homestays</span>
            </h2>
            <p className="mt-2.5 max-w-xl text-sm text-exp-ink/65 sm:text-base">
              Fresh homestay experiences recently verified and added to TripHavenCo.
            </p>
          </div>

          <Button
            asChild
            variant="outline"
            className="group self-start rounded-full border-exp-ink/20 bg-white px-6 py-5 text-xs font-bold text-exp-ink shadow-sm transition-all hover:border-exp-teal hover:bg-exp-teal md:self-auto sm:text-sm"
          >
            <Link to="/properties" className="inline-flex items-center gap-2">
              <span>Explore All Properties</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="space-y-3 rounded-2xl border border-black/10 bg-white p-4">
                <Skeleton className="h-48 w-full rounded-xl" />
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : (
          <div className="newly-grid grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {(properties || []).map((property) => (
              <div key={`new-${property.id}`} className="newly-card-item">
                <HomestayCard
                  property={property}
                  isLiked={likedProperties.includes(property.id)}
                  onToggleLike={toggleLike}
                  badgeLabel={
                    property.daysAgo === 1 ? 'Today' : `${property.daysAgo} days ago`
                  }
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default NewlyListedSection;
