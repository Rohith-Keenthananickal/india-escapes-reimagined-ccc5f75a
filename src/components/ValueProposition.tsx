import { useRef } from 'react';
import {
  ArrowRight,
  Globe2,
  HeartHandshake,
  Landmark,
  Leaf,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  gsap,
  useGSAP,
  ScrollTrigger,
  SplitText,
  MQ,
  bindTiltCards,
} from '@/modules/landing/lib/motion';
import { BrandPill, ContourPattern } from '@/modules/landing/components/brand';

const mainValues = [
  {
    icon: Sparkles,
    title: 'Authentic Kerala Living',
    subtitle: 'Beyond Hotels & Resorts',
    description:
      'We connect you directly with welcoming local families. Savor homemade traditional cuisine, partake in local customs, and experience the warmth of God’s Own Country as a cherished personal guest.',
    color: 'bg-amber-100 text-[#D4A237]',
    accentGlow: 'from-[#FFD26E]/25',
    tag: 'Community First',
  },
  {
    icon: HeartHandshake,
    title: 'Homes with a Heart',
    subtitle: 'Curated & 100% Verified',
    description:
      'Every homestay is an authentic ancestral house, plantation villa, or canal-side cottage with personal stories. You are hosted by real families who share their heritage, spaces, and warm smiles.',
    color: 'bg-teal-100 text-[#1A8491]',
    accentGlow: 'from-[#2BB0BB]/25',
    tag: 'Verified Hosts',
  },
  {
    icon: Leaf,
    title: 'Travel That Gives Back',
    subtitle: 'Sustainable & Low-Impact',
    description:
      'Your booking directly supports local village economies and preserves Kerala’s natural heritage. We partner with homestays practicing rainwater harvesting, solar power, and organic farming.',
    color: 'bg-emerald-100 text-emerald-600',
    accentGlow: 'from-emerald-300/25',
    tag: 'Eco-Conscious',
  },
];

const highlights = [
  {
    icon: <Leaf className="h-6 w-6 text-emerald-500" aria-label="Eco-Friendly" />,
    title: 'Eco-Friendly Practices',
    badge: 'Green Living',
    quote:
      '“Our hosts practice rainwater harvesting, solar energy, composting, and farm-to-table organic dining to protect Kerala’s delicate ecology.”',
  },
  {
    icon: <Users className="h-6 w-6 text-[#1A8491]" aria-label="Family Favorite" />,
    title: 'Family & Elder Friendly',
    badge: 'Safe & Spacious',
    quote:
      '“Private gardens, spacious living rooms, accessible ground floors, and personalized home-cooked meals make this ideal for multigenerational families.”',
  },
  {
    icon: <Landmark className="h-6 w-6 text-[#D4A237]" aria-label="Heritage Stays" />,
    title: 'Architectural Heritage',
    badge: 'Timeless Charm',
    quote:
      '“Live inside classic Nalukettu architecture with open courtyards, teakwood carvings, and centuries of Kerala coastal history.”',
  },
];

const ValueProposition = () => {
  const containerRef = useRef<HTMLElement>(null);
  const sdgTrackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MQ.motionOK, () => {
        SplitText.create('.value-heading', {
          type: 'lines,words',
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.words, {
              yPercent: 105,
              duration: 0.95,
              stagger: 0.04,
              ease: 'expo.out',
              scrollTrigger: { trigger: '.value-heading', start: 'top 86%' },
            }),
        });

        const valueCards = gsap.utils.toArray<HTMLElement>('.value-card');
        gsap.set(valueCards, { y: 45, autoAlpha: 0 });
        ScrollTrigger.batch(valueCards, {
          start: 'top 88%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              autoAlpha: 1,
              stagger: 0.1,
              duration: 0.85,
              ease: 'expo.out',
              overwrite: true,
            }),
        });

        const highlightCards = gsap.utils.toArray<HTMLElement>('.highlight-card');
        gsap.set(highlightCards, { y: 32, autoAlpha: 0 });
        ScrollTrigger.batch(highlightCards, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              autoAlpha: 1,
              stagger: 0.08,
              duration: 0.75,
              ease: 'expo.out',
              overwrite: true,
            }),
        });

        // Scroll-scrubbed clip-path window reveal on UN SDG banner (desktop only)
        if (window.matchMedia(MQ.desktop).matches) {
          gsap.fromTo(
            '.sdg-banner',
            { clipPath: 'inset(7% 3% 7% 3% round 2rem)' },
            {
              clipPath: 'inset(0% 0% 0% 0% round 2rem)',
              ease: 'none',
              scrollTrigger: {
                trigger: '.sdg-banner',
                start: 'top 90%',
                end: 'center 60%',
                scrub: 1,
              },
            }
          );
        }

        // Velocity-reactive UN SDG marquee
        const track = sdgTrackRef.current;
        if (track) {
          const sdgLoop = gsap.to(track, {
            xPercent: -50,
            duration: 28,
            ease: 'none',
            repeat: -1,
          });
          sdgLoop.totalTime(sdgLoop.duration() * 500);

          if (window.matchMedia(MQ.desktop).matches) {
            ScrollTrigger.create({
              trigger: '.sdg-banner',
              start: 'top bottom',
              end: 'bottom top',
              onUpdate: (self) => {
                const boost = gsap.utils.clamp(1, 6, 1 + Math.abs(self.getVelocity()) / 360);
                const dir = self.direction || 1;
                gsap.to(sdgLoop, { timeScale: boost * dir, duration: 0.2, overwrite: 'auto' });
                gsap.to(sdgLoop, {
                  timeScale: dir,
                  duration: 1.1,
                  delay: 0.25,
                  ease: 'power2.out',
                });
              },
            });
          }
        }
      });

      mm.add(`${MQ.hoverFine} and ${MQ.motionOK}`, () => {
        const tiltCards = gsap.utils.toArray<HTMLElement>('.tilt-card');
        return bindTiltCards(tiltCards, {
          maxRotateX: 5.5,
          maxRotateY: 6.5,
          glareSelector: '.tilt-glare',
          perspective: 950,
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full overflow-hidden bg-exp-mist py-20 text-exp-ink md:py-28"
    >
      <ContourPattern className="text-exp-teal/[0.09]" seed={18} rings={10} />

      <div className="relative mx-auto w-[min(1280px,92%)]">
        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
          <BrandPill tone="soft" className="mb-4">
            <Sparkles className="h-3.5 w-3.5 text-exp-teal" />
            The TripHavenCo Difference
          </BrandPill>
          <h2 className="value-heading font-heading text-[clamp(2rem,4.6vw,3.8rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-exp-ink">
            Why Choose <span className="text-exp-deep">TripHavenCo?</span>
          </h2>
          <p className="mt-3 text-sm font-normal text-exp-ink/65 sm:text-lg">
            Immerse in genuine Kerala hospitality where hosts become family and stays become lifelong memories.
          </p>
        </div>

        {/* 3 Main Value Pillar Cards */}
        <div
          className="value-cards-grid mb-10 grid grid-cols-1 gap-6 md:mb-14 md:grid-cols-3 lg:gap-8"
          style={{ perspective: 1200 }}
        >
          {mainValues.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="value-card tilt-card group relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-black/10 bg-white p-6 shadow-[0_18px_42px_-24px_rgba(15,71,78,0.4)] transition-shadow duration-300 hover:shadow-[0_26px_54px_-20px_rgba(26,132,145,0.45)] sm:p-8"
              >
                <div
                  className={`pointer-events-none absolute right-0 top-0 h-48 w-48 rounded-full bg-gradient-to-br ${item.accentGlow} to-transparent opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
                />

                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <div
                      className={`flex h-13 w-13 items-center justify-center rounded-2xl p-3 ${item.color} shadow-xs transition-transform duration-300 group-hover:scale-110`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-exp-mist px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-exp-ink/70 sm:text-[11px]">
                        {item.tag}
                      </span>
                      <span className="font-heading text-xs font-extrabold text-exp-teal">
                        0{idx + 1}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-heading text-xl font-extrabold text-exp-ink sm:text-2xl">
                    {item.title}
                  </h3>
                  <div className="mb-3 mt-1 text-xs font-semibold text-exp-deep">
                    {item.subtitle}
                  </div>
                  <p className="text-xs leading-relaxed text-exp-ink/65 sm:text-sm">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-1.5 border-t border-black/10 pt-4 text-xs font-bold text-exp-deep transition-colors group-hover:text-exp-teal">
                  <span>Discover authentic hosts</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>

                <div className="tilt-glare pointer-events-none invisible absolute inset-0 rounded-[1.75rem] opacity-0 mix-blend-soft-light" />
              </div>
            );
          })}
        </div>

        {/* 3 Highlight Testimonial Quotes */}
        <div
          className="highlight-cards-grid mb-12 grid grid-cols-1 gap-5 md:mb-16 md:grid-cols-3"
          style={{ perspective: 1200 }}
        >
          {highlights.map((h) => (
            <div
              key={h.title}
              className="highlight-card tilt-card group relative flex flex-col justify-between overflow-hidden rounded-[1.5rem] border border-black/10 bg-white/90 p-6 backdrop-blur-sm transition-[box-shadow,border-color] duration-300 hover:border-exp-teal/50 hover:shadow-lg"
            >
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <div className="rounded-xl border border-black/5 bg-exp-mist p-2.5">
                    {h.icon}
                  </div>
                  <div>
                    <h4 className="font-heading text-sm font-bold text-exp-ink sm:text-base">
                      {h.title}
                    </h4>
                    <span className="text-[11px] font-medium text-exp-ink/55">{h.badge}</span>
                  </div>
                </div>
                <p className="text-xs italic leading-relaxed text-exp-ink/70 sm:text-sm">
                  {h.quote}
                </p>
              </div>
              <div className="tilt-glare pointer-events-none invisible absolute inset-0 rounded-[1.5rem] opacity-0 mix-blend-soft-light" />
            </div>
          ))}
        </div>

        {/* UN 9 Sustainable Development Goals Banner */}
        <div className="sdg-banner relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-exp-night via-exp-deep to-[#0D3C42] p-6 text-white shadow-2xl sm:p-10 md:p-12">
          <ContourPattern className="text-white/[0.06]" seed={21} rings={8} />
          <div className="pointer-events-none absolute -right-20 -top-20 hidden h-80 w-80 rounded-full bg-exp-sun/15 blur-3xl md:block" />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="text-left lg:col-span-5">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-exp-sun backdrop-blur-md">
                <Globe2 className="h-3.5 w-3.5" />
                <span>United Nations Ally</span>
              </div>
              <h3 className="mb-3 font-heading text-2xl font-extrabold leading-snug tracking-tight text-white md:text-3xl">
                Committed to 9 Sustainable Development Goals
              </h3>
              <p className="mb-6 text-sm font-light leading-relaxed text-white/80">
                TripHavenCo actively drives responsible tourism, empowers rural women hosts, fosters clean water preservation, and protects fragile backwater biodiversity across Kerala.
              </p>

              <a
                href="https://sdgs.un.org/goals"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-exp-sun px-5 py-2.5 text-xs font-bold text-exp-ink shadow-md transition-transform hover:scale-105"
              >
                <span>Explore UN SDG Goals</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="select-none overflow-hidden py-2 lg:col-span-7">
              <div ref={sdgTrackRef} className="sdg-marquee-track flex w-max gap-4">
                {[...Array(17), ...Array(17)].map((_, idx) => {
                  const num = ((idx % 17) + 1).toString().padStart(2, '0');
                  return (
                    <div
                      key={`sdg-${idx}`}
                      className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-1.5 shadow-md backdrop-blur-md transition-transform hover:scale-110 sm:h-20 sm:w-20"
                    >
                      <img
                        src={`/sgdicons/E_GIF_${num}.gif`}
                        alt={`Sustainable Development Goal ${num}`}
                        className="h-full w-full rounded-xl object-contain"
                        loading="lazy"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueProposition;
