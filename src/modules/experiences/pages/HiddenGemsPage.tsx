import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass, MapPin, Sparkles } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { BrandPill, ContourPattern } from '../components/brand';
import { ExperienceTile } from '../components/ExperienceTile';
import { ExperienceDetailSheet } from '../components/ExperienceDetailSheet';
import { useExperienceCatalog } from '../hooks/useExperienceCatalog';
import type { NormalizedExperience } from '../types/experiences.types';

const HIDDEN_GEM_SLUGS = new Set(['wildlife', 'camping', 'adventure', 'water']);

const FEATURED_ESCAPES = [
  {
    name: 'Munnar Cloud Ridges',
    region: 'Idukki · High Ranges',
    tagline: 'Early-morning shola forest trails above the tea canopy.',
    image: 'https://images.unsplash.com/photo-1506461883276-594a12b11cf3?w=1200&q=75&auto=format&fit=crop',
  },
  {
    name: 'Munroe Island Mangroves',
    region: 'Kollam · Backwater Confluence',
    tagline: 'Quiet narrow canals paddled at dawn through mangrove tunnels.',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1200&q=75&auto=format&fit=crop',
  },
  {
    name: 'Silent Valley Foothills',
    region: 'Palakkad · Western Ghats',
    tagline: 'Guided biodiversity walks along untouched forest streams.',
    image: '/experiences/cat-wildlife.jpg',
  },
];

export const HiddenGemsPage = () => {
  const { experiences } = useExperienceCatalog(50);
  const [likedIds, setLikedIds] = useState<number[]>([]);
  const [selected, setSelected] = useState<NormalizedExperience | null>(null);

  const natureExperiences = useMemo(
    () => experiences.filter((e) => HIDDEN_GEM_SLUGS.has(e.categorySlug)).slice(0, 9),
    [experiences]
  );

  const toggleLike = (id: number) => {
    setLikedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="min-h-screen bg-exp-ink text-white">
      <Navbar />

      <header className="relative overflow-hidden border-b border-white/10 pb-16 pt-12 md:pb-24 md:pt-16">
        <ContourPattern className="text-white/[0.06]" seed={5} rings={10} />
        <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-exp-teal/25 blur-[120px]" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-exp-sun/15 blur-[110px]" />

        <div className="relative mx-auto w-[min(1280px,92%)]">
          <Link
            to="/experiences"
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-white/80 transition-colors hover:bg-white/10 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Experiences
          </Link>

          <div className="mb-5">
            <BrandPill tone="sun">
              <Compass className="h-3.5 w-3.5" />
              Hidden gems · Nature Escapes
            </BrandPill>
          </div>

          <h1 className="max-w-4xl font-heading text-[clamp(2.4rem,5.5vw,4.5rem)] font-extrabold leading-[1.04] tracking-[-0.03em]">
            Uncharted <span className="text-exp-sun">Nature Escapes</span> across Kerala
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
            Step off the main tourist trail into quiet backwater hamlets, misty shola ridges, and
            biodiversity-rich foothills hosted by local naturalists and village stewards.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {FEATURED_ESCAPES.map((escape) => (
              <article
                key={escape.name}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] transition-colors hover:border-exp-teal/50"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={escape.image}
                    alt={escape.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-exp-sun">
                    <MapPin className="h-3 w-3" />
                    {escape.region}
                  </p>
                  <h2 className="mt-2 font-heading text-xl font-bold text-white">{escape.name}</h2>
                  <p className="mt-1.5 text-sm text-white/70">{escape.tagline}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </header>

      <main className="bg-exp-cream py-16 text-exp-ink md:py-24">
        <div className="mx-auto w-[min(1280px,92%)]">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <BrandPill tone="teal" className="mb-3">
                <Sparkles className="h-3.5 w-3.5" />
                Curated escapes
              </BrandPill>
              <h2 className="font-heading text-3xl font-extrabold tracking-tight md:text-4xl">
                Nature &amp; Hidden Gem Experiences
              </h2>
            </div>
            <Link
              to="/experiences"
              className="text-sm font-semibold text-exp-deep underline-offset-4 hover:underline"
            >
              Browse all categories →
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {natureExperiences.map((exp) => (
              <ExperienceTile
                key={exp.id}
                experience={exp}
                liked={likedIds.includes(exp.id)}
                onToggleLike={toggleLike}
                onOpen={setSelected}
              />
            ))}
          </div>
        </div>
      </main>

      <ExperienceDetailSheet experience={selected} onOpenChange={(open) => !open && setSelected(null)} />
    </div>
  );
};

export default HiddenGemsPage;
