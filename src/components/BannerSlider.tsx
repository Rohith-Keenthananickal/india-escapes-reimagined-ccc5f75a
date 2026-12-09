import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin, Sparkles } from 'lucide-react';
import {
  gsap,
  useGSAP,
  ScrollTrigger,
  SplitText,
  MQ,
} from '@/modules/landing/lib/motion';
import { BrandPill, ContourPattern } from '@/modules/landing/components/brand';

interface Slide {
  id: string;
  image: string;
  destination: string;
  district: string;
  caption: string;
  description: string;
  highlight: string;
  tag: string;
  ctaLabel: string;
  ctaPath: string;
  tint: string;
}

/** Slides sourced from Tourism-Belongs-to-the-People.pptx */
const SLIDES: Slide[] = [
  {
    id: 'tourism-belongs',
    image: '/ecosystem/image1.jpeg',
    destination: 'Kerala',
    district: 'Community tourism',
    caption: 'Tourism Belongs to the People',
    description:
      'Discover a travel ecosystem powered by local communities, authentic stays and meaningful experiences.',
    highlight: 'Local hosts • Meaningful journeys',
    tag: 'Our ecosystem',
    ctaLabel: 'Explore stays',
    ctaPath: '/properties',
    tint: '#0F474E',
  },
  {
    id: 'connected-community',
    image: '/ecosystem/image3.jpeg',
    destination: 'Kerala',
    district: 'Neighbourhood zones',
    caption: 'Every 5 KM. A Connected Community.',
    description:
      'Kerala is organised into GPS-based neighbourhood zones, each curated by a local Area Tourism Promoter (ATP).',
    highlight: 'ATP-curated zones across Kerala',
    tag: 'Local network',
    ctaLabel: 'Explore stays',
    ctaPath: '/properties',
    tint: '#134A53',
  },
  {
    id: 'local-connection',
    image: '/ecosystem/image4.jpeg',
    destination: 'Kerala',
    district: 'ATP support',
    caption: 'Your Local Connection. Your Travel Support.',
    description:
      'ATPs connect travellers with verified hosts and stay close when you need help.',
    highlight: 'Verified hosts • Local support',
    tag: 'ATP',
    ctaLabel: 'Explore stays',
    ctaPath: '/properties',
    tint: '#164552',
  },
  {
    id: 'family-stays',
    image: '/ecosystem/image5.jpeg',
    destination: 'Kerala',
    district: 'Family stays',
    caption: 'Stay with Families, Not Strangers.',
    description:
      'Discover spare rooms, ancestral homes and local stays. Experience warm hospitality, home-cooked meals and authentic local life.',
    highlight: 'Homestays with local families',
    tag: 'Family stays',
    ctaLabel: 'Explore stays',
    ctaPath: '/properties',
    tint: '#1A3E4C',
  },
  {
    id: 'real-culture',
    image: '/ecosystem/image6.jpeg',
    destination: 'Kerala',
    district: 'Culture',
    caption: 'Experience the Real Culture of Kerala.',
    description:
      'Explore art, food, culture, adventure and spirituality through talented local people.',
    highlight: 'Hyperlocal experiences',
    tag: 'Experiences',
    ctaLabel: 'Explore experiences',
    ctaPath: '/experiences',
    tint: '#1E3944',
  },
  {
    id: 'emotions',
    image: '/ecosystem/image7.jpeg',
    destination: 'Kerala',
    district: 'Mood-based travel',
    caption: 'Discover Your Journey Through Emotions.',
    description:
      'Choose experiences that match your mood – tranquillity, connection, adventure, spirituality, celebration or curiosity.',
    highlight: 'Travel by how you feel',
    tag: 'Journey',
    ctaLabel: 'Explore experiences',
    ctaPath: '/experiences',
    tint: '#1B3A4B',
  },
  {
    id: 'safety',
    image: '/ecosystem/image8.jpeg',
    destination: 'Kerala',
    district: 'Community safety',
    caption: 'Your Safety. Our Local Connection.',
    description:
      'Use the in-app SOS feature to alert your local ATP and community safety network when you need assistance.',
    highlight: 'Community safety net',
    tag: 'Safety',
    ctaLabel: 'Explore stays',
    ctaPath: '/properties',
    tint: '#15444D',
  },
  {
    id: 'partners',
    image: '/ecosystem/image10.jpeg',
    destination: 'Kerala',
    district: 'Partner network',
    caption: 'Every Partner Has a Role. Every Zone Has a Network.',
    description:
      'Purpose-built apps connect travellers, hosts, experience providers and ATPs through a shared ecosystem.',
    highlight: 'Hosts • ATPs • Experience providers',
    tag: 'Partners',
    ctaLabel: 'Explore stays',
    ctaPath: '/properties',
    tint: '#114A47',
  },
  {
    id: 'community',
    image: '/ecosystem/image11.jpeg',
    destination: 'Kerala',
    district: 'Belonging',
    caption: 'Come as a Traveller. Leave as Part of the Community.',
    description:
      'Authentic stays. Trusted local connections. Community support. Meaningful experiences — and more opportunities for local families and artisans.',
    highlight: 'Tourism that belongs to the people',
    tag: 'Community',
    ctaLabel: 'Start exploring',
    ctaPath: '/properties',
    tint: '#0F474E',
  },
];

export const BannerSlider = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const rootRef = useRef<HTMLElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const navigate = useNavigate();

  const total = SLIDES.length;

  useGSAP(
    (_ctx, contextSafe) => {
      const mm = gsap.matchMedia();
      const tintTo = (color?: string) =>
        color &&
        gsap.to(rootRef.current, {
          backgroundColor: color,
          duration: 0.85,
          ease: 'power2.out',
          overwrite: 'auto',
        });

      mm.add(MQ.motionOK, () => {
        SplitText.create('.eco-main-title', {
          type: 'lines,words',
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.words, {
              yPercent: 105,
              duration: 0.95,
              stagger: 0.045,
              ease: 'expo.out',
              scrollTrigger: { trigger: '.eco-main-title', start: 'top 86%' },
            }),
        });
      });

      // Desktop: Pinned horizontal scrollytelling (matching SignatureJourneys flow)
      mm.add(`${MQ.desktop} and ${MQ.motionOK}`, () => {
        const track = rootRef.current!.querySelector<HTMLElement>('.eco-track')!;
        const counter = rootRef.current!.querySelector<HTMLElement>('.eco-index');
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

        const scrollTween = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: '.eco-pin',
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              gsap.set('.eco-progress', { scaleX: self.progress });
              const i = Math.min(total - 1, Math.round(self.progress * (total - 1)));
              if (i !== activeIndexRef.current) {
                activeIndexRef.current = i;
                setActiveIndex(i);
              }
              if (counter) {
                counter.textContent = String(i + 1).padStart(2, '0');
              }
            },
          },
        });

        stRef.current = scrollTween.scrollTrigger ?? null;

        gsap.utils.toArray<HTMLElement>('.eco-panel').forEach((panel) => {
          ScrollTrigger.create({
            trigger: panel,
            containerAnimation: scrollTween,
            start: 'left 55%',
            end: 'right 55%',
            onToggle: (self) => self.isActive && tintTo(panel.dataset.tint),
          });

          gsap.fromTo(
            panel.querySelector('.eco-photo'),
            { xPercent: -12 },
            {
              xPercent: 12,
              ease: 'none',
              scrollTrigger: {
                trigger: panel,
                containerAnimation: scrollTween,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            }
          );

          gsap.from(panel.querySelectorAll('.eco-reveal'), {
            y: 44,
            opacity: 0,
            stagger: 0.065,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: panel,
              containerAnimation: scrollTween,
              start: 'left 74%',
              toggleActions: 'play none none reverse',
            },
          });
        });

        return () => {
          stRef.current = null;
        };
      });

      // Mobile & Tablet: lightweight once-only card reveal (no background repaints on touch scroll)
      mm.add(`${MQ.mobile} and ${MQ.motionOK}`, () => {
        const panels = gsap.utils.toArray<HTMLElement>('.eco-panel');
        gsap.set(panels, { y: 28, opacity: 0 });
        ScrollTrigger.batch(panels, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              stagger: 0.08,
              duration: 0.65,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              overwrite: true,
            }),
        });
      });

      // Magnetic CTAs
      mm.add(`${MQ.hoverFine} and ${MQ.motionOK}`, () => {
        const buttons = gsap.utils.toArray<HTMLElement>('.eco-magnetic-btn');
        const cleanups = buttons.map((btn) => {
          const xTo = gsap.quickTo(btn, 'x', { duration: 0.35, ease: 'power2.out' });
          const yTo = gsap.quickTo(btn, 'y', { duration: 0.35, ease: 'power2.out' });
          const onMove = contextSafe!((e: MouseEvent) => {
            const rect = btn.getBoundingClientRect();
            xTo((e.clientX - rect.left - rect.width / 2) * 0.25);
            yTo((e.clientY - rect.top - rect.height / 2) * 0.25);
          });
          const onLeave = contextSafe!(() => {
            xTo(0);
            yTo(0);
          });
          btn.addEventListener('mousemove', onMove);
          btn.addEventListener('mouseleave', onLeave);
          return () => {
            btn.removeEventListener('mousemove', onMove);
            btn.removeEventListener('mouseleave', onLeave);
          };
        });
        return () => cleanups.forEach((fn) => fn());
      });
    },
    { scope: rootRef }
  );

  const jumpToChapter = (idx: number) => {
    const st = stRef.current;
    if (st) {
      const targetY = st.start + (st.end - st.start) * (idx / (total - 1));
      gsap.to(window, {
        duration: 1.0,
        scrollTo: { y: targetY },
        ease: 'power3.inOut',
      });
      return;
    }

    const panels = rootRef.current?.querySelectorAll<HTMLElement>('.eco-panel');
    const targetPanel = panels?.[idx];
    if (targetPanel) {
      targetPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="ecosystem"
      ref={rootRef}
      style={{ backgroundColor: SLIDES[0].tint }}
      className="relative w-full scroll-mt-28 overflow-hidden text-white"
    >
      <div className="eco-pin relative lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-hidden">
        <ContourPattern className="hidden text-white/[0.06] lg:block" seed={11} rings={12} />
        <div className="pointer-events-none absolute -left-36 top-16 hidden h-[28rem] w-[28rem] rounded-full bg-exp-teal/25 blur-[130px] md:block" />
        <div className="pointer-events-none absolute -right-32 bottom-10 hidden h-[26rem] w-[26rem] rounded-full bg-exp-sun/12 blur-[130px] md:block" />

        {/* Header + Desktop Scroll Progress + Interactive Chapter Pills */}
        <div className="eco-head relative z-10 mx-auto w-[min(1320px,92%)] pb-6 pt-20 lg:pb-5 lg:pt-28">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <BrandPill tone="sun" className="mb-3">
                <Sparkles className="h-3.5 w-3.5" />
                Tourism Belongs to the People
              </BrandPill>
              <h2 className="eco-main-title font-heading text-[clamp(2rem,4vw,3.4rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white">
                How TripHavenCo <span className="text-exp-sun">ecosystem</span> works
              </h2>
              <p className="mt-2 max-w-xl text-sm text-white/75">
                Verified hosts, verified experiences and a local Area Tourism Promoter always nearby.
              </p>
            </div>

            <div className="hidden min-w-[230px] lg:block">
              <p className="mb-2 text-right font-heading text-sm">
                <span className="eco-index text-2xl font-extrabold text-exp-sun">
                  {String(activeIndex + 1).padStart(2, '0')}
                </span>
                <span className="text-white/40"> / {String(total).padStart(2, '0')}</span>
              </p>
              <div className="h-px w-full bg-white/15">
                <div className="eco-progress h-px w-full origin-left scale-x-0 bg-exp-sun" />
              </div>
              <p className="mt-2 text-right text-[11px] uppercase tracking-[0.24em] text-white/45">
                Scroll to journey →
              </p>
            </div>
          </div>

          {/* Clickable Chapter Rail */}
          <div className="mt-4 hidden gap-1.5 overflow-x-auto pb-1 scrollbar-hide lg:flex">
            {SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => jumpToChapter(idx)}
                  className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold transition-all duration-300 ${
                    isActive
                      ? 'border-exp-sun bg-exp-sun text-exp-ink shadow'
                      : 'border-white/15 bg-white/[0.06] text-white/70 hover:border-white/35 hover:text-white'
                  }`}
                >
                  <span className={isActive ? 'text-exp-ink font-bold' : 'text-exp-sun font-bold'}>
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="whitespace-nowrap">{slide.tag}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Horizontal Scrollytelling Track on Desktop / Vertical Stack on Mobile */}
        <div className="eco-track relative z-10 flex flex-col gap-12 px-[4vw] pb-20 lg:w-max lg:flex-row lg:gap-[4vw] lg:pb-0">
          {SLIDES.map((slide, i) => (
            <article
              key={slide.id}
              data-tint={slide.tint}
              className="eco-panel grid w-full items-center gap-7 rounded-[2rem] border border-white/10 bg-white/[0.04] p-4 sm:p-6 lg:h-[min(56vh,540px)] lg:w-[min(1060px,80vw)] lg:grid-cols-[1.15fr_1fr] lg:gap-12 lg:border-0 lg:bg-transparent lg:p-0"
            >
              {/* Photo Frame with Opposing Parallax */}
              <div className="relative h-[54vw] max-h-[420px] overflow-hidden rounded-[1.75rem] bg-black/30 shadow-2xl sm:h-[42vw] lg:h-full lg:max-h-none">
                <div className="eco-photo absolute inset-y-0 -left-[14%] w-[128%]">
                  <img
                    src={slide.image}
                    alt={slide.caption}
                    className="h-full w-full object-cover select-none"
                    loading={i === 0 ? 'eager' : 'lazy'}
                    draggable={false}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <span className="absolute bottom-5 left-5 inline-flex items-center gap-1.5 rounded-full bg-exp-sun px-3.5 py-1 text-xs font-bold text-exp-ink shadow-lg">
                  <MapPin className="h-3.5 w-3.5" />
                  {slide.district}
                </span>
              </div>

              {/* Narrative Column */}
              <div className="relative">
                <span
                  className="eco-reveal pointer-events-none absolute -top-12 right-0 select-none font-heading text-[6.5rem] font-extrabold leading-none text-transparent lg:-top-20 lg:text-[9rem]"
                  style={{ WebkitTextStroke: '1.5px rgba(43,176,187,0.32)' }}
                  aria-hidden
                >
                  {String(i + 1).padStart(2, '0')}
                </span>

                <p className="eco-reveal mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 font-heading text-xs font-semibold text-exp-sun backdrop-blur">
                  <Sparkles className="h-3.5 w-3.5" />
                  {slide.tag}
                </p>

                <h3 className="eco-reveal font-heading text-[clamp(1.65rem,3vw,2.75rem)] font-extrabold leading-[1.08] tracking-[-0.02em] text-white">
                  {slide.caption}
                </h3>

                <p className="eco-reveal mt-3.5 text-sm leading-relaxed text-white/75 sm:text-base">
                  {slide.description}
                </p>

                <div className="eco-reveal mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
                  <span className="text-xs font-medium text-white/60">
                    {slide.highlight}
                  </span>

                  <button
                    type="button"
                    onClick={() => navigate(slide.ctaPath)}
                    className="eco-magnetic-btn group inline-flex items-center gap-2 rounded-full bg-exp-teal px-5 py-2.5 text-xs font-bold text-exp-ink shadow-lg transition-colors duration-300 hover:bg-exp-sun sm:text-sm"
                  >
                    <span>{slide.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
          <div className="hidden w-[6vw] shrink-0 lg:block" aria-hidden />
        </div>
      </div>
    </section>
  );
};

export default BannerSlider;
