import type { ExperienceCategory, SignatureJourney } from '../types/experiences.types';
export { MASTER_CATEGORY_MENU_TREE as CATEGORY_MENU_TREE, type CategoryMenuNode } from './experienceMasterCatalogue';

/**
 * Static editorial content for the Experiences page (from Experience.page.pdf).
 *
 * Categories are "centrally managed" per the design. The backend has no
 * category master table yet, so they live here. When one exists, load it
 * through the service and keep `slug` + `keywords` for matching.
 */

const img = (name: string) => `/experiences/${name}.jpg`;

/**
 * Category accents come only from the TriphavenCo brand palette
 * (Primary #2BB0BB, Primary 700 #1A8491, Secondary #FFD26E, Secondary 700 #D4A237).
 */
const DARK_TEXT_ON = new Set(['#2BB0BB', '#FFD26E', '#D4A237']);

/** Readable text colour on top of a brand accent (brand guide: #1F1F1F on teal/yellow). */
export const onAccent = (accent: string) => (DARK_TEXT_ON.has(accent.toUpperCase()) ? '#1F1F1F' : '#FFFFFF');

export const EXPERIENCE_CATEGORIES: ExperienceCategory[] = [
  {
    slug: 'water',
    accent: '#2BB0BB',
    name: 'Water Experiences',
    short: 'Water',
    description:
      'Backwater canoeing, houseboat cruises, traditional fishing, kayaking, lake sunsets and life along Kerala’s rivers and coast.',
    image: img('cat-water'),
    keywords: ['water', 'boat', 'boating', 'canoe', 'kayak', 'backwater', 'fishing', 'houseboat', 'river', 'lake', 'beach'],
  },
  {
    slug: 'farm',
    accent: '#D4A237',
    name: 'Farm & Village Life',
    short: 'Farm & Village',
    description:
      'Organic farming, paddy cultivation, plantation visits, coconut harvesting, cattle farming, village walks and rural lifestyle experiences.',
    image: img('cat-farm'),
    keywords: ['farm', 'village', 'paddy', 'plantation', 'coconut', 'rural', 'agri', 'cattle', 'tea', 'spice'],
  },
  {
    slug: 'adventure',
    accent: '#1A8491',
    name: 'Adventure & Outdoor',
    short: 'Adventure',
    description:
      'Trekking, cycling, rock climbing, ziplining, off-road experiences, mountain activities and guided outdoor exploration.',
    image: img('cat-adventure'),
    keywords: ['adventure', 'outdoor', 'trek', 'trekking', 'cycling', 'climb', 'zipline', 'offroad', 'off-road', 'hike', 'mountain'],
  },
  {
    slug: 'spiritual',
    accent: '#FFD26E',
    name: 'Spiritual & Heritage',
    short: 'Spiritual',
    description:
      'Temple visits, pilgrimage experiences, traditional rituals, heritage walks, sacred architecture and local spiritual traditions.',
    image: img('cat-spiritual'),
    keywords: ['spiritual', 'heritage', 'temple', 'pilgrim', 'ritual', 'church', 'mosque', 'vedic', 'astrology', 'vasthu', 'vastu'],
  },
  {
    slug: 'food-trails',
    accent: '#2BB0BB',
    name: 'Food Trails',
    short: 'Food Trails',
    description:
      'Authentic vegetarian and non-vegetarian breakfasts, lunches, dinners and ethnic cuisines served at local family homes.',
    image: img('cat-food'),
    keywords: ['food', 'trail', 'trails', 'breakfast', 'lunch', 'dinner', 'sadya', 'cuisine', 'dining', 'ethnic', 'seafood'],
  },
  {
    slug: 'cooking',
    accent: '#D4A237',
    name: 'Cooking Experiences',
    short: 'Cooking',
    description:
      'Hands-on Kerala home cooking classes, traditional food preservation, sweets and snacks making, and regional cuisine.',
    image: img('pkg-home-food'),
    keywords: ['cooking', 'culinary', 'kitchen', 'recipe', 'pickle', 'payasam', 'snacks', 'biryani', 'preservation'],
  },
  {
    slug: 'art',
    accent: '#1A8491',
    name: 'Art, Culture & Traditional Crafts',
    short: 'Art & Crafts',
    description:
      'Classical and folk dance, Kathakali, Theyyam, percussion, mural painting, pottery, bell metal, coir, weaving and jewellery.',
    image: img('cat-art'),
    keywords: ['art', 'culture', 'tradition', 'kathakali', 'kalari', 'theyyam', 'chenda', 'craft', 'crafts', 'mural', 'music', 'dance', 'pottery', 'weaving'],
  },
  {
    slug: 'camping',
    accent: '#D4A237',
    name: 'Camping & Retreats',
    short: 'Camping',
    description:
      'Hilltop, riverside and lakeside tent camping, stargazing, wellness retreats and educational nature camps.',
    image: img('cat-camping'),
    keywords: ['camp', 'camping', 'retreat', 'tent', 'stargazing', 'overnight', 'bonfire', 'astronomy'],
  },
  {
    slug: 'wildlife',
    accent: '#1A8491',
    name: 'Wildlife & Nature',
    short: 'Wildlife',
    description:
      'Birdwatching, butterfly trails, guided forest walks, sacred groves, waterfall trails and conservation workshops.',
    image: img('cat-wildlife'),
    keywords: ['wildlife', 'nature', 'bird', 'birdwatching', 'forest', 'butterfly', 'safari', 'biodiversity', 'waterfall'],
  },
  {
    slug: 'wellness',
    accent: '#2BB0BB',
    name: 'Wellness & Rejuvenation',
    short: 'Wellness',
    description:
      'Ayurveda consultations, Abhyanga and Shirodhara, yoga and pranayama, Kalari marma therapy and sound meditation.',
    image: img('cat-wellness'),
    keywords: ['wellness', 'yoga', 'meditation', 'ayurveda', 'health', 'spa', 'rejuvenation', 'massage', 'marma'],
  },
  {
    slug: 'family-functions',
    accent: '#FFD26E',
    name: 'Kerala Family Functions',
    short: 'Family Functions',
    description:
      'Attend real Kerala weddings, pre-wedding rituals, naming ceremonies, birthdays and family milestones as a guest.',
    image: img('pkg-wedding'),
    keywords: ['wedding', 'marriage', 'mehandi', 'haldi', 'naming', 'baptism', 'birthday', 'house warming', 'family function'],
  },
  {
    slug: 'social-events',
    accent: '#2BB0BB',
    name: 'Social Events & Celebration Experiences',
    short: 'Social Events',
    description:
      'Onam, Vishu, Christmas, Easter and Eid with local families, Thrissur Pooram, snake boat races and village festivals.',
    image: img('cat-events'),
    keywords: ['event', 'events', 'festival', 'celebration', 'onam', 'vishu', 'christmas', 'easter', 'eid', 'pooram', 'vallamkali', 'boat race', 'marathon'],
  },
  {
    slug: 'home-life',
    accent: '#1A8491',
    name: 'Home Life & Local Community Experiences',
    short: 'Home Life',
    description:
      'Spend a day with a local Christian, Hindu or Muslim family, or visit historic Nalukettu and ancestral homes.',
    image: img('pkg-family-day'),
    keywords: ['home', 'community', 'nalukettu', 'ancestral', 'illam', 'local family', 'household'],
  },
  {
    slug: 'beauty',
    accent: '#FFD26E',
    name: 'Beauty Make-up Experience',
    short: 'Beauty & Care',
    description:
      'Traditional hair care, skin care, sari draping, and festive or party make-up experiences with local stylists.',
    image: img('kathakali-makeup-closeup'),
    keywords: ['beauty', 'makeup', 'make-up', 'hair', 'skin', 'facial', 'manicure', 'pedicure', 'sari'],
  },
  {
    slug: 'traditional-knowledge',
    accent: '#D4A237',
    name: 'Traditional Knowledge & Occupation',
    short: 'Knowledge & Trades',
    description:
      'Palm-leaf manuscripts, oral history and folklore sessions, plus blacksmith, goldsmith, carpentry and stone workshops.',
    image: img('pkg-rediscover'),
    keywords: ['knowledge', 'occupation', 'trade', 'palm-leaf', 'manuscript', 'folklore', 'storytelling', 'blacksmith', 'goldsmith', 'carpentry', 'stone'],
  },
];

export const OTHER_CATEGORY: ExperienceCategory = {
  slug: 'other',
  accent: '#1A8491',
  name: 'Other / Unique Experiences',
  short: 'Unique',
  description: 'One-of-a-kind experiences that don’t fit a box.',
  image: img('kathakali-makeup-closeup'),
  keywords: [],
};

const normalise = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

/** Map a free-text backend category (e.g. "WATER_EXPERIENCES", "Yoga") to a category slug. */
export function resolveCategorySlug(raw?: string | null): string {
  if (!raw) return OTHER_CATEGORY.slug;
  const value = normalise(raw);
  const exact = EXPERIENCE_CATEGORIES.find(
    (c) => normalise(c.name) === value || c.slug === value || normalise(c.short) === value
  );
  if (exact) return exact.slug;
  const words = value.split(' ');
  const byKeyword = EXPERIENCE_CATEGORIES.find((c) =>
    c.keywords.some((k) => words.includes(k) || value.includes(k))
  );
  return byKeyword?.slug ?? OTHER_CATEGORY.slug;
}

export function getCategory(slug: string): ExperienceCategory {
  return EXPERIENCE_CATEGORIES.find((c) => c.slug === slug) ?? OTHER_CATEGORY;
}

export const SIGNATURE_JOURNEYS: SignatureJourney[] = [
  {
    id: 'sunday-with-nature',
    tint: '#0F474E',
    title: 'Sunday with Nature',
    audience: 'For a family of four',
    tagline: 'A half-day village experience, ankle-deep in green paddy.',
    highlights: ['Farm visit', 'Traditional breakfast or lunch', 'Interaction with local farmers', 'Small agricultural activity'],
    priceFrom: 2499,
    priceTo: 3499,
    priceUnit: 'package',
    image: img('pkg-sunday-nature'),
    categorySlug: 'farm',
  },
  {
    id: 'date-with-kerala',
    tint: '#1F1F1F',
    title: 'Date with Kerala',
    audience: 'For couples',
    tagline: 'A romantic evening at a scenic waterside spot.',
    highlights: ['Scenic location', 'Private dinner', 'Traditional Kerala cuisine', 'Photography opportunity'],
    priceFrom: 2999,
    priceTo: 5999,
    priceUnit: 'package',
    image: img('pkg-date-kerala'),
    categorySlug: 'food-trails',
  },
  {
    id: 'rediscover-kerala',
    tint: '#0F474E',
    title: 'Rediscover Kerala',
    audience: 'For residents & visiting NRIs',
    tagline: 'A cultural homecoming: the art, the food and the people behind them.',
    highlights: ['Heritage walk', 'Traditional art demonstration', 'Local cuisine', 'Interaction with local artists'],
    priceFrom: 999,
    priceTo: 1999,
    priceUnit: 'person',
    image: img('pkg-rediscover'),
    categorySlug: 'art',
  },
  {
    id: 'family-day-out',
    tint: '#1F1F1F',
    title: 'Family Day Out',
    audience: 'For families',
    tagline: 'A private day at a farmhouse or family home.',
    highlights: ['Farmhouse or family home', 'Swimming or outdoor activities where available', 'Lunch', 'Games and relaxation'],
    priceFrom: 3999,
    priceTo: 7999,
    priceUnit: 'group',
    image: img('pkg-family-day'),
    categorySlug: 'home-life',
  },
  {
    id: 'sabarimala-pilgrimage',
    tint: '#0F474E',
    title: 'Sabarimala Pilgrimage',
    audience: 'For devotees',
    tagline: 'The traditional pilgrimage, guided by a Guru Swami.',
    highlights: [
      'Follows traditional rituals',
      'Under the guidance of a Guru Swami',
      'Includes the ritual of ‘kettu-nira’ (preparing the offering kettu)',
      'Facilitates ‘darshan’ and the return journey',
    ],
    priceFrom: 1999,
    priceTo: 19999,
    priceUnit: 'person',
    image: img('pkg-sabarimala'),
    categorySlug: 'spiritual',
  },
  {
    id: 'kerala-wedding',
    tint: '#1F1F1F',
    title: 'Kerala Wedding',
    audience: 'Attend like a family member',
    tagline: 'Be a guest at a real Kerala wedding, rituals and all.',
    highlights: ['Attend like a family member', 'Follows traditional rituals', 'Dress code and protocol', 'Local food feast', 'With or without stays'],
    priceFrom: 999,
    priceTo: 19999,
    priceUnit: 'person',
    image: img('pkg-wedding'),
    categorySlug: 'family-functions',
  },
  {
    id: 'kerala-family-serves-food',
    tint: '#0F474E',
    title: 'Kerala Family Serves Food',
    audience: 'For food lovers',
    tagline: 'Home-cooked meals, served at a family table.',
    highlights: [
      'Cooked right at home',
      'Traditional, local, authentic',
      'Secret recipes of old traditions',
      'Christian, Muslim, Hindu family food',
      'Jain, Gujarati, Punjabi family food',
    ],
    priceFrom: 99,
    priceTo: 999,
    priceUnit: 'person',
    image: img('pkg-home-food'),
    categorySlug: 'food-trails',
  },
];

/** Hero ticker phrases ("Real family events, Temple rituals, …" from the design). */
export const HERO_PHRASES = [
  'real family events',
  'temple rituals',
  'disappearing crafts',
  'cooking in family kitchens',
  'fishing with a fisherman',
  'Theyyam at dawn',
];

/** Quick tags for the "Search your favourite Experience" section. */
export const SEARCH_TAGS = [
  'Ayurveda',
  'Boating',
  'Crafts',
  'Dance',
  'Adventure',
  'Health',
  'Culinary',
  'Music',
  'Family',
  'Vedic Astrology',
  'Vasthu',
  'Kathakali',
  'Theyyam',
  'Yoga',
  'Fishing',
  'Trekking',
  'Birdwatching',
  'Temple',
  'Paddy',
  'Camping',
];

/** Marketing figure from the design. Replace with a backend count when available. */
export const HYPER_LOCAL_TARGET = 300000;

