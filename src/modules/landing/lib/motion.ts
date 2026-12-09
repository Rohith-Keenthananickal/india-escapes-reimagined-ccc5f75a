import { useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { Flip } from 'gsap/Flip';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { CustomEase } from 'gsap/CustomEase';
import Lenis from 'lenis';

gsap.registerPlugin(
  useGSAP,
  ScrollTrigger,
  SplitText,
  Flip,
  ScrollToPlugin,
  DrawSVGPlugin,
  CustomEase
);

/** Signature editorial ease curve shared across LandingPage choreography. */
export const CURATED_EASE = CustomEase.create('triphaven-curated', 'M0,0 C0.16,1 0.3,1 1,1');

export { gsap, useGSAP, ScrollTrigger, SplitText, Flip, ScrollToPlugin, DrawSVGPlugin, CustomEase };

/** Media queries used with gsap.matchMedia() across the landing experience. */
export const MQ = {
  desktop: '(min-width: 1024px)',
  mobile: '(max-width: 1023px)',
  hoverFine: '(hover: hover) and (pointer: fine)',
  motionOK: '(prefers-reduced-motion: no-preference)',
  reduce: '(prefers-reduced-motion: reduce)',
} as const;

export const NAV_OFFSET = 88;

let lenisInstance: Lenis | null = null;

/**
 * Syncs Lenis smooth scrolling with GSAP's ticker so ScrollTrigger and Lenis
 * share a single RAF loop. Automatically disabled when prefers-reduced-motion is active.
 */
export function useLandingSmoothScroll() {
  useEffect(() => {
    const isReduced = window.matchMedia(MQ.reduce).matches;
    const isTouchOrMobile =
      window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 1024;

    // Native touch momentum scrolling on mobile is compositor-driven; skip Lenis on mobile/touch.
    if (isReduced || isTouchOrMobile) {
      const t1 = window.setTimeout(() => ScrollTrigger.refresh(), 500);
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      return () => window.clearTimeout(t1);
    }

    const instance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisInstance = instance;

    instance.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const t1 = window.setTimeout(() => ScrollTrigger.refresh(), 600);
    const t2 = window.setTimeout(() => ScrollTrigger.refresh(), 1800);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      instance.destroy();
      lenisInstance = null;
    };
  }, []);
}

/** Smooth-scroll to a section id using Lenis when active, with ScrollToPlugin fallback. */
export function scrollToLandingSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenisInstance) {
    lenisInstance.scrollTo(el, { offset: -NAV_OFFSET, duration: 1.35 });
  } else {
    gsap.to(window, {
      duration: 1.1,
      scrollTo: { y: el, offsetY: NAV_OFFSET },
      ease: 'power3.inOut',
    });
  }
}

/**
 * Attaches high-frequency 60fps 3D pointer tilt + optional radial specular glare
 * using gsap.quickTo() inside a gsap.matchMedia() hover/fine-pointer context.
 */
export function bindTiltCards(
  cards: HTMLElement[],
  options: {
    maxRotateX?: number;
    maxRotateY?: number;
    glareSelector?: string;
    imageSelector?: string;
    imageScale?: number;
    perspective?: number;
  } = {}
) {
  const {
    maxRotateX = 8,
    maxRotateY = 10,
    glareSelector = '.tilt-glare',
    imageSelector = '.tilt-img',
    imageScale = 1.08,
    perspective = 1000,
  } = options;

  const cleanups = cards.map((card) => {
    gsap.set(card, { transformPerspective: perspective, transformStyle: 'preserve-3d' });
    const rx = gsap.quickTo(card, 'rotationX', { duration: 0.45, ease: 'power3' });
    const ry = gsap.quickTo(card, 'rotationY', { duration: 0.45, ease: 'power3' });
    const glare = card.querySelector<HTMLElement>(glareSelector);
    const img = card.querySelector<HTMLElement>(imageSelector);

    const onMove = (e: PointerEvent) => {
      const r = card.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      ry((px - 0.5) * maxRotateY * 2);
      rx((0.5 - py) * maxRotateX * 2);
      if (glare) {
        gsap.set(glare, {
          background: `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255,255,255,0.38), transparent 58%)`,
        });
      }
    };

    const onEnter = () => {
      if (img) gsap.to(img, { scale: imageScale, duration: 0.7, ease: 'power3.out' });
      if (glare) gsap.to(glare, { autoAlpha: 1, duration: 0.25 });
    };

    const onLeave = () => {
      rx(0);
      ry(0);
      if (img) gsap.to(img, { scale: 1, duration: 0.7, ease: 'power3.out' });
      if (glare) gsap.to(glare, { autoAlpha: 0, duration: 0.35 });
    };

    card.addEventListener('pointermove', onMove);
    card.addEventListener('pointerenter', onEnter);
    card.addEventListener('pointerleave', onLeave);

    return () => {
      card.removeEventListener('pointermove', onMove);
      card.removeEventListener('pointerenter', onEnter);
      card.removeEventListener('pointerleave', onLeave);
    };
  });

  return () => cleanups.forEach((fn) => fn());
}
