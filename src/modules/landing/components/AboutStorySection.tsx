import { useRef } from 'react';
import { Compass, Home, Leaf, ShieldCheck } from 'lucide-react';
import { gsap, useGSAP, SplitText, MQ } from '../lib/motion';
import { BrandPill, ContourPattern } from './brand';

const ABOUT_PILLARS = [
  {
    icon: Home,
    color: '#1A8491',
    title: 'Traditional Homes',
    text: 'Handpicked ancestral houses, cottages & estates hosted by warm local families.',
  },
  {
    icon: ShieldCheck,
    color: '#D4A237',
    title: 'ATP Support',
    text: 'Dedicated Area Tourism Promoters nearby in every 5 km neighbourhood zone.',
  },
  {
    icon: Leaf,
    color: '#2BB0BB',
    title: 'Local Livelihoods',
    text: 'Fair community tourism that sustains Kerala families, artisans & ecology.',
  },
];

const STAMP_TEXT = 'local families · real homes · kerala · ';

export const AboutStorySection = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop: scroll-scrubbed clip-path window reveal + opposing photo parallax
      mm.add(`${MQ.desktop} and ${MQ.motionOK}`, () => {
        gsap.fromTo(
          '.about-frame',
          { clipPath: 'inset(14% 12% 14% 12% round 2rem)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 2rem)',
            ease: 'none',
            scrollTrigger: {
              trigger: '.about-frame',
              start: 'top 86%',
              end: 'center 52%',
              scrub: 1,
            },
          }
        );

        gsap.fromTo(
          '.about-photo',
          { yPercent: -10, scale: 1.24 },
          {
            yPercent: 10,
            scale: 1.1,
            ease: 'none',
            scrollTrigger: {
              trigger: root.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      // Mobile: lightweight compositor-only frame entrance
      mm.add(`${MQ.mobile} and ${MQ.motionOK}`, () => {
        gsap.from('.about-frame', {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.about-frame', start: 'top 88%', once: true },
        });
      });

      mm.add(MQ.motionOK, () => {

        // 3D character flip title
        SplitText.create('.about-title', {
          type: 'chars',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.chars, {
              yPercent: 80,
              autoAlpha: 0,
              rotateX: -70,
              transformOrigin: '50% 100%',
              stagger: 0.025,
              duration: 0.85,
              ease: 'back.out(1.6)',
              scrollTrigger: { trigger: '.about-title', start: 'top 82%' },
            }),
        });

        // Masked editorial body lines
        SplitText.create('.about-body', {
          type: 'lines',
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 100,
              stagger: 0.075,
              duration: 0.95,
              ease: 'expo.out',
              scrollTrigger: { trigger: '.about-body', start: 'top 86%' },
            }),
        });

        gsap.from('.about-eyebrow, .about-lead', {
          y: 26,
          autoAlpha: 0,
          stagger: 0.1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.about-copy', start: 'top 82%' },
        });

        gsap.from('.about-pillar', {
          y: 34,
          autoAlpha: 0,
          stagger: 0.11,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.about-pillars', start: 'top 88%' },
        });

        gsap.to('.about-stamp', {
          rotate: 360,
          duration: 24,
          ease: 'none',
          repeat: -1,
        });
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      className="relative overflow-hidden bg-exp-cream py-24 text-exp-ink md:py-32"
    >
      <ContourPattern className="text-exp-gold/20" seed={4} rings={10} />
      <div className="pointer-events-none absolute -right-40 -top-40 hidden h-[30rem] w-[30rem] rounded-full bg-exp-sun/35 blur-[110px] md:block" />
      <div className="pointer-events-none absolute -bottom-44 left-1/3 hidden h-[28rem] w-[28rem] rounded-full bg-exp-teal/15 blur-[110px] md:block" />

      <div className="relative mx-auto grid w-[min(1280px,92%)] items-center gap-14 lg:grid-cols-[1.02fr_1fr] lg:gap-20">
        {/* Left Clipped Visual Stage + Rotating Brand Stamp */}
        <div className="relative">
          <div
            className="absolute -bottom-5 -left-5 h-full w-full rounded-[2rem] bg-exp-teal md:-bottom-6 md:-left-6"
            aria-hidden
          />
          <div className="about-frame relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-exp-night md:aspect-[5/5.1]">
            <img
              src="/experiences/houseboat-couple.jpg"
              alt="Travellers experiencing peaceful Kerala backwaters with local hosts"
              className="about-photo h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-6 text-white sm:p-8">
              <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-exp-sun">
                Community first · Kerala
              </p>
              <p className="font-heading text-xl font-bold leading-snug sm:text-2xl">
                More than comfort: a deeper connection to people &amp; land
              </p>
            </div>
          </div>

          {/* Rotating Circular SVG Brand Stamp */}
          <div className="absolute -right-4 -top-8 hidden h-32 w-32 items-center justify-center md:flex lg:-right-10">
            <svg
              viewBox="0 0 120 120"
              className="about-stamp absolute inset-0 h-full w-full"
              aria-hidden
            >
              <defs>
                <linearGradient id="about-stamp-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#2BB0BB" />
                  <stop offset="100%" stopColor="#1A8491" />
                </linearGradient>
                <path
                  id="about-stamp-circle"
                  d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"
                />
              </defs>
              <circle cx="60" cy="60" r="58" fill="url(#about-stamp-grad)" />
              <text className="fill-white text-[8.5px] uppercase tracking-[0.04em]">
                <textPath
                  href="#about-stamp-circle"
                  textLength={287}
                  lengthAdjust="spacing"
                >
                  {STAMP_TEXT}
                </textPath>
              </text>
            </svg>
            <Compass className="relative h-8 w-8 text-exp-sun" strokeWidth={1.75} />
          </div>
        </div>

        {/* Right Editorial Copy */}
        <div className="about-copy">
          <div className="about-eyebrow mb-5">
            <BrandPill tone="teal">Genuine Connections • Low Impact Travel</BrandPill>
          </div>

          <h2
            className="about-title font-heading text-[clamp(2.4rem,5vw,4.5rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-exp-ink"
            style={{ perspective: 600 }}
          >
            About
            <br />
            <span className="text-exp-deep">TripHavenCo</span>
          </h2>

          <p className="about-lead mt-6 max-w-lg font-heading text-xl font-semibold leading-snug text-exp-ink/85 md:text-2xl">
            Opening the doors to Kerala&apos;s most authentic homestay experiences.
          </p>

          <p className="about-body mt-5 max-w-xl text-base leading-relaxed text-exp-ink/70 md:text-lg">
            TripHavenCo opens the doors to Kerala&apos;s most authentic homestay experiences—
            connecting travellers with traditional homes, vibrant local culture, and warm-hearted hosts.
            Every stay is handpicked to offer more than comfort: a deeper connection to the people,
            traditions, and natural beauty of Kerala. As a meaningful alternative to conventional
            accommodations, our platform helps guests discover immersive, affordable stays while
            supporting sustainable tourism and local livelihoods.
          </p>

          <div className="about-pillars mt-12 grid gap-6 sm:grid-cols-3">
            {ABOUT_PILLARS.map(({ icon: Icon, title, text, color }) => (
              <div key={title} className="about-pillar border-t border-black/10 pt-5">
                <span
                  className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl"
                  style={{ backgroundColor: `${color}1f`, color }}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <p className="font-heading font-bold text-exp-ink">{title}</p>
                <p className="mt-1 text-sm leading-relaxed text-exp-ink/60">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutStorySection;
