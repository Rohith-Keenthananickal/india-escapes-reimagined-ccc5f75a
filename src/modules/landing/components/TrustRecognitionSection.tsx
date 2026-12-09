import { useRef } from 'react';
import { BadgeCheck } from 'lucide-react';
import { gsap, useGSAP, ScrollTrigger, SplitText, MQ, bindTiltCards } from '../lib/motion';
import { BrandPill, ContourPattern } from './brand';

const LOGOS = [
  {
    src: '/certifications/Startup-India.svg',
    alt: 'MSME – Micro, Small & Medium Enterprises',
    label: 'DPIIT-recognized startup',
  },
  {
    src: '/certifications/kerala-startup-mission.png',
    alt: 'Kerala Startup Mission',
    label: 'Kerala Startup Mission',
  },
  {
    src: '/certifications/nidhi.png',
    alt: 'NIDHI – National Integrated Database of Hospitality Industry',
    label: 'NIDHI registered',
  },
  {
    src: '/certifications/kerala-tourism.png',
    alt: 'Kerala Tourism',
    label: 'Kerala Tourism',
  },
];

export const TrustRecognitionSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MQ.motionOK, () => {
        SplitText.create('.trust-heading', {
          type: 'lines,words',
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.words, {
              yPercent: 105,
              duration: 0.9,
              stagger: 0.04,
              ease: 'expo.out',
              scrollTrigger: { trigger: '.trust-heading', start: 'top 86%' },
            }),
        });

        const logos = gsap.utils.toArray<HTMLElement>('.gsap-trust-logo');
        gsap.set(logos, { y: 32, autoAlpha: 0 });
        ScrollTrigger.batch(logos, {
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
      });

      mm.add(`${MQ.hoverFine} and ${MQ.motionOK}`, () => {
        const logos = gsap.utils.toArray<HTMLElement>('.gsap-trust-logo');
        return bindTiltCards(logos, {
          maxRotateX: 6,
          maxRotateY: 7,
          glareSelector: '.tilt-glare',
          perspective: 900,
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="gsap-cert-section relative w-full overflow-hidden bg-[#14181F] py-16 text-white md:py-24"
    >
      <ContourPattern className="text-white/[0.04]" seed={25} rings={10} />
      <div className="pointer-events-none absolute left-1/2 top-0 hidden h-[22rem] w-[42rem] -translate-x-1/2 rounded-full bg-exp-teal/15 blur-[130px] md:block" />

      <div className="relative mx-auto w-[min(1280px,92%)]">
        <div className="gsap-trust-header mx-auto mb-10 max-w-2xl text-center">
          <BrandPill tone="glass" className="mb-4 border-emerald-400/30 text-emerald-300">
            <BadgeCheck className="h-3.5 w-3.5" />
            Trust and recognition
          </BrandPill>
          <h2 className="trust-heading font-heading text-[clamp(1.8rem,3.8vw,3rem)] font-extrabold tracking-tight text-white">
            Recognised and <span className="text-exp-sun">registered</span>
          </h2>
          <p className="mt-3 text-sm text-white/65 sm:text-base">
            TripHavenCo is backed by government and startup bodies. Logos shown here match documents we hold.
          </p>
        </div>

        <div
          className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4"
          style={{ perspective: 1200 }}
        >
          {LOGOS.map((logo) => (
            <article
              key={logo.src}
              className="gsap-trust-logo relative flex min-h-[184px] flex-col items-center justify-between gap-4 overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-5 backdrop-blur-md transition-[border-color,background-color] duration-300 hover:border-exp-teal/50 hover:bg-white/[0.1]"
            >
              <div className="flex h-24 w-full items-center justify-center rounded-xl bg-white/95 px-4 py-3 shadow-inner">
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="max-h-full max-w-full object-contain"
                  loading="lazy"
                />
              </div>
              <p className="text-center text-xs font-semibold text-white/90 sm:text-sm">
                {logo.label}
              </p>
              <div className="tilt-glare pointer-events-none invisible absolute inset-0 rounded-[1.5rem] opacity-0 mix-blend-soft-light" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustRecognitionSection;
