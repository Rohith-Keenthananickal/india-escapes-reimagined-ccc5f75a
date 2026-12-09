import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { useDistricts } from '../hooks/useDistricts';
import { gsap, useGSAP, ScrollTrigger, SplitText, MQ, bindTiltCards } from '../lib/motion';
import { BrandPill, ContourPattern } from './brand';

// Curated highlights for Kerala's 14 districts
const DISTRICT_HIGHLIGHTS: Record<string, string> = {
  Thiruvananthapuram: 'Kovalam Beach Stays & Capital Heritage',
  Kollam: 'Ashtamudi Backwaters & Munroe Island',
  Pathanamthitta: 'Sabarimala Pilgrimage & Perunthenaruvi Nature',
  Alappuzha: 'Alleppey Houseboats & Tranquil Canals',
  Kottayam: 'Kumarakom Luxury & Rubber Plantations',
  Idukki: 'Munnar Tea Hills & Thekkady Wildlife',
  Ernakulam: 'Kochi Urban & Fort Heritage Stays',
  Thrissur: 'Cultural Capital, Temples & Festivals',
  Palakkad: 'Gateway of Kerala, Palaces & Paddy Fields',
  Malappuram: 'Historic Kottakkal Ayurveda & Malabar Culture',
  Kozhikode: 'Calicut Malabar Cuisine & Beypore Dhows',
  Wayanad: 'Misty Mountains, Waterfalls & Tribal Culture',
  Kannur: 'Theyyam Ritual Art & Golden Beaches',
  Kasaragod: 'Bekal Fort & Northern Coastal Charm',
};

export const DistrictsSection = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { data: districts } = useDistricts();

  const displayDistricts =
    districts && districts.length > 0
      ? districts
      : Object.keys(DISTRICT_HIGHLIGHTS).map((name, index) => ({
          id: index + 1,
          name,
          state: 'Kerala',
          is_active: true,
          property_count: 0,
        }));

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MQ.motionOK, () => {
        SplitText.create('.districts-heading', {
          type: 'lines,words',
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.words, {
              yPercent: 105,
              duration: 0.95,
              stagger: 0.04,
              ease: 'expo.out',
              scrollTrigger: { trigger: '.districts-heading', start: 'top 86%' },
            }),
        });

        // DrawSVG route flourish scrubbed directly to scroll progress
        gsap.fromTo(
          '.districts-route-path',
          { drawSVG: '0% 0%' },
          {
            drawSVG: '0% 100%',
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 80%',
              end: 'center 45%',
              scrub: 0.7,
            },
          }
        );

        const cards = gsap.utils.toArray<HTMLElement>('.district-card-item');
        gsap.set(cards, { y: 40, autoAlpha: 0 });
        ScrollTrigger.batch(cards, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              autoAlpha: 1,
              stagger: 0.045,
              duration: 0.8,
              ease: 'expo.out',
              overwrite: true,
            }),
        });
      });

      mm.add(`${MQ.hoverFine} and ${MQ.motionOK}`, () => {
        const cards = gsap.utils.toArray<HTMLElement>('.district-card-inner');
        return bindTiltCards(cards, {
          maxRotateX: 6,
          maxRotateY: 7,
          glareSelector: '.tilt-glare',
          perspective: 950,
        });
      });
    },
    { dependencies: [displayDistricts.length], scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-exp-ink py-20 text-white md:py-28"
    >
      <ContourPattern className="text-white/[0.05]" seed={14} rings={12} />
      <div className="pointer-events-none absolute -left-40 top-10 hidden h-[30rem] w-[30rem] rounded-full bg-exp-teal/20 blur-[130px] md:block" />
      <div className="pointer-events-none absolute -right-40 bottom-0 hidden h-[28rem] w-[28rem] rounded-full bg-exp-sun/10 blur-[130px] md:block" />

      <div className="relative mx-auto w-[min(1280px,92%)]">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <BrandPill tone="teal" className="mb-4">
              <MapPin className="h-3.5 w-3.5" />
              Complete State Coverage
            </BrandPill>
            <h2 className="districts-heading font-heading text-[clamp(2rem,4.5vw,3.6rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
              Homestays Across Kerala&apos;s{' '}
              <span className="text-exp-sun">14 Districts</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-white/70 sm:text-base">
              From the southern shores of Kovalam to the northern ramparts of Bekal Fort, find welcoming hosts in every district.
            </p>
          </div>

          {/* DrawSVG decorative trail */}
          <div className="hidden items-center gap-3 lg:flex" aria-hidden>
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/45">
              South → North
            </span>
            <svg width="160" height="34" viewBox="0 0 160 34" fill="none">
              <path
                d="M4 26 C 34 4, 58 30, 88 14 C 114 2, 134 22, 156 8"
                stroke="#FFD26E"
                strokeWidth="2"
                strokeLinecap="round"
                className="districts-route-path"
              />
            </svg>
          </div>
        </div>

        <div
          className="districts-grid grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
          style={{ perspective: 1200 }}
        >
          {displayDistricts.map((district, index) => {
            const highlight =
              DISTRICT_HIGHLIGHTS[district.name] || 'Authentic Homestays & Scenic Escapes';
            const stayCount = district.property_count ?? 0;

            return (
              <div key={district.id || district.name} className="district-card-item">
                <Link
                  to={`/properties?district=${encodeURIComponent(district.name)}`}
                  className="district-card-inner group relative flex h-full flex-col justify-between overflow-hidden rounded-[1.4rem] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md transition-[border-color,background-color] duration-300 hover:border-exp-teal/60 hover:bg-white/[0.08]"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="font-heading text-xs font-bold tracking-[0.18em] text-exp-sun">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="rounded-full border border-exp-teal/30 bg-exp-teal/15 px-2.5 py-0.5 text-[11px] font-semibold text-exp-teal tabular-nums">
                        {stayCount} {stayCount === 1 ? 'stay' : 'stays'}
                      </span>
                    </div>

                    <h3 className="font-heading text-lg font-bold text-white transition-colors group-hover:text-exp-sun">
                      {district.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/60">
                      {highlight}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3">
                    <span className="text-[11px] font-medium text-white/45">
                      District of Kerala
                    </span>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-exp-sun group-hover:text-exp-ink">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <div className="tilt-glare pointer-events-none invisible absolute inset-0 rounded-[1.4rem] opacity-0 mix-blend-soft-light" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default DistrictsSection;
