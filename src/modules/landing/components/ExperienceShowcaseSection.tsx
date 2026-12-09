import { useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Clock, Compass, Sparkles, Users } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useLandingExperiences } from '../hooks/useLandingExperiences';
import { gsap, useGSAP, ScrollTrigger, SplitText, MQ, bindTiltCards } from '../lib/motion';
import { BrandPill, ContourPattern } from './brand';

export const ExperienceShowcaseSection = () => {
  const containerRef = useRef<HTMLElement>(null);
  const navigate = useNavigate();
  const { data: experiences, isLoading } = useLandingExperiences(6);

  const activeExperiences = (experiences || []).filter(
    (exp) => exp.title && exp.title !== 'string' && exp.status === 'ACTIVE'
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MQ.motionOK, () => {
        SplitText.create('.exp-showcase-heading', {
          type: 'lines,words',
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.words, {
              yPercent: 105,
              duration: 0.95,
              stagger: 0.04,
              ease: 'expo.out',
              scrollTrigger: { trigger: '.exp-showcase-heading', start: 'top 86%' },
            }),
        });
      });

      if (activeExperiences.length === 0) return;

      const cards = gsap.utils.toArray<HTMLElement>('.experience-card-item');

      mm.add(MQ.motionOK, () => {
        gsap.set(cards, { y: 65, autoAlpha: 0, rotateX: -10 });
        ScrollTrigger.batch(cards, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              autoAlpha: 1,
              rotateX: 0,
              stagger: 0.08,
              duration: 0.95,
              ease: 'expo.out',
              overwrite: true,
            }),
        });
      });

      mm.add(`${MQ.hoverFine} and ${MQ.motionOK}`, () => {
        const inners = gsap.utils.toArray<HTMLElement>('.exp-card-inner');
        return bindTiltCards(inners, {
          maxRotateX: 6,
          maxRotateY: 7,
          glareSelector: '.tilt-glare',
          imageSelector: '.tilt-img',
          imageScale: 1.1,
          perspective: 1100,
        });
      });
    },
    { dependencies: [activeExperiences.length], scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-gradient-to-br from-exp-deep via-[#156771] to-exp-night py-20 text-white md:py-28"
    >
      <ContourPattern className="text-white/[0.07]" seed={7} rings={11} />
      <div className="pointer-events-none absolute -left-40 top-10 hidden h-[28rem] w-[28rem] rounded-full bg-exp-teal/30 blur-[120px] md:block" />
      <div className="pointer-events-none absolute -right-40 bottom-0 hidden h-[24rem] w-[24rem] rounded-full bg-exp-sun/15 blur-[120px] md:block" />

      <div className="relative mx-auto w-[min(1280px,92%)]">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <BrandPill tone="sun" className="mb-4">
              <Sparkles className="h-3.5 w-3.5" />
              Authentic Local Encounters
            </BrandPill>
            <h2 className="exp-showcase-heading font-heading text-[clamp(2rem,4.5vw,3.6rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white">
              Curated Kerala <span className="text-exp-sun">Experiences</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-white/75 sm:text-base">
              Immerse yourself in authentic village walks, canoe rides through tranquil backwaters, tea plantation treks, and cultural traditions led by passionate local hosts.
            </p>
          </div>

          <Link
            to="/experiences"
            className="group inline-flex items-center gap-2 self-start rounded-full bg-exp-sun px-6 py-3 text-xs font-bold text-exp-ink shadow-lg transition-all hover:bg-white md:self-auto sm:text-sm"
          >
            <span>Explore All Experiences</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="space-y-3 rounded-[1.6rem] bg-white/10 p-4 backdrop-blur"
              >
                <Skeleton className="h-52 w-full rounded-[1.2rem] bg-white/15" />
                <Skeleton className="h-5 w-3/4 bg-white/15" />
                <Skeleton className="h-4 w-1/2 bg-white/15" />
              </div>
            ))}
          </div>
        ) : activeExperiences.length === 0 ? (
          <div className="rounded-[1.75rem] border border-dashed border-white/25 bg-white/[0.06] p-10 text-center backdrop-blur">
            <Compass className="mx-auto mb-3 h-10 w-10 text-exp-sun/80" />
            <h3 className="font-heading text-lg font-bold text-white">
              No experiences listed yet
            </h3>
            <p className="mx-auto mt-1 max-w-md text-sm text-white/70">
              Approved Kerala experiences will appear here as hosts publish village walks, canoe rides, and cultural immersions.
            </p>
          </div>
        ) : (
          <div
            className="experience-grid grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            style={{ perspective: 1200 }}
          >
            {activeExperiences.map((exp, idx) => {
              const genuinePhoto =
                exp.photos &&
                exp.photos.length > 0 &&
                exp.photos[0] &&
                !exp.photos[0].includes('example.com') &&
                !exp.photos[0].includes('string')
                  ? exp.photos[0]
                  : '';

              const durationText = exp.duration
                ? `${exp.duration} ${
                    exp.duration_unit
                      ? exp.duration_unit.toLowerCase() + (exp.duration > 1 ? 's' : '')
                      : 'hours'
                  }`
                : 'Not specified';

              const priceLabel = exp.is_price_by_guest ? '/ person' : '/ group';
              const guestCap = exp.group_size || 8;

              return (
                <div
                  key={exp.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => navigate('/experiences')}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate('/experiences');
                    }
                  }}
                  className="experience-card-item group cursor-pointer text-left focus-visible:outline-none"
                >
                  <div className="exp-card-inner relative flex h-full flex-col overflow-hidden rounded-[1.6rem] bg-white p-2.5 text-exp-ink shadow-[0_24px_50px_-20px_rgba(15,71,78,0.85)] transition-shadow duration-300 group-hover:shadow-[0_32px_64px_-20px_rgba(255,210,110,0.45)] group-focus-visible:ring-4 group-focus-visible:ring-exp-sun">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[1.2rem] bg-exp-mist">
                      {genuinePhoto ? (
                        <img
                          src={genuinePhoto}
                          alt={exp.title}
                          className="tilt-img h-full w-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-exp-deep to-exp-night text-white/60">
                          <Compass className="mb-1 h-10 w-10 stroke-1" />
                          <span className="text-xs font-medium">Kerala Experience</span>
                        </div>
                      )}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/45 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      <span className="absolute left-3 top-3 rounded-full bg-exp-sun px-2.5 py-1 font-heading text-xs font-extrabold text-exp-ink shadow-md">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold capitalize text-exp-ink shadow-sm backdrop-blur">
                        {exp.category ? exp.category.toLowerCase().replace(/_/g, ' ') : 'Experience'}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col px-3 pb-3 pt-4">
                      <h3 className="line-clamp-1 font-heading text-lg font-extrabold leading-tight text-exp-ink transition-colors group-hover:text-exp-deep">
                        {exp.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-exp-ink/65">
                        {exp.description || 'Authentic local immersion hosted by Kerala natives.'}
                      </p>

                      <div className="mt-4 flex items-center gap-4 border-t border-black/10 pt-3 text-xs text-exp-ink/60">
                        <span className="flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-exp-teal" />
                          {durationText}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Users className="h-3.5 w-3.5 text-exp-teal" />
                          Up to {guestCap} guests
                        </span>
                      </div>

                      <div className="mt-auto flex items-center justify-between pt-4">
                        <div>
                          <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-exp-ink/45">
                            From
                          </span>
                          <span className="font-heading text-lg font-extrabold text-exp-ink">
                            ₹{Number(exp.price || 0).toLocaleString()}
                          </span>
                          <span className="text-xs text-exp-ink/55"> {priceLabel}</span>
                        </div>

                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-exp-ink text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-exp-teal group-hover:text-exp-ink">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>

                    <div className="tilt-glare pointer-events-none invisible absolute inset-0 rounded-[1.6rem] opacity-0 mix-blend-soft-light" />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default ExperienceShowcaseSection;
