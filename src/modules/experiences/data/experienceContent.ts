import type { ExperienceCategory, SignatureJourney } from '../types/experiences.types';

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
    slug: 'food',
    accent: '#2BB0BB',
    name: 'Food & Cooking',
    short: 'Food',
    description:
      'Traditional cooking classes, local cuisine, seafood preparation, food trails, farm-to-table dining and home dining experiences.',
    image: img('cat-food'),
    keywords: ['food', 'cooking', 'culinary', 'cuisine', 'kitchen', 'dining', 'sadya', 'seafood', 'recipe'],
  },
  {
    slug: 'art',
    accent: '#1A8491',
    name: 'Art, Culture & Traditions',
    short: 'Art & Culture',
    description:
      'Kathakali, Kalaripayattu, Theyyam, Chenda, handicrafts, mural painting, traditional music and cultural workshops.',
    image: img('cat-art'),
    keywords: ['art', 'culture', 'tradition', 'kathakali', 'kalari', 'theyyam', 'chenda', 'craft', 'crafts', 'mural', 'music', 'dance', 'pottery'],
  },
  {
    slug: 'camping',
    accent: '#D4A237',
    name: 'Camping & Retreats',
    short: 'Camping',
    description:
      'Tent camping, riverside camping, nature retreats, stargazing, outdoor cooking and overnight wilderness experiences.',
    image: img('cat-camping'),
    keywords: ['camp', 'camping', 'retreat', 'tent', 'stargazing', 'overnight', 'bonfire'],
  },
  {
    slug: 'wildlife',
    accent: '#1A8491',
    name: 'Wildlife & Nature',
    short: 'Wildlife',
    description:
      'Birdwatching, biodiversity walks, butterfly observation, nature trails, forest interpretation and responsible wildlife experiences.',
    image: img('cat-wildlife'),
    keywords: ['wildlife', 'nature', 'bird', 'birdwatching', 'forest', 'butterfly', 'safari', 'biodiversity'],
  },
  {
    slug: 'wellness',
    accent: '#2BB0BB',
    name: 'Wellness & Rejuvenation',
    short: 'Wellness',
    description:
      'Yoga, meditation, Ayurveda experiences, wellness retreats and traditional wellness workshops.',
    image: img('cat-wellness'),
    keywords: ['wellness', 'yoga', 'meditation', 'ayurveda', 'health', 'spa', 'rejuvenation', 'massage'],
  },
  {
    slug: 'events',
    accent: '#FFD26E',
    name: 'Events & Special Experiences',
    short: 'Events',
    description:
      'Festivals, local celebrations, seasonal activities, community events, private celebrations and special cultural programmes.',
    image: img('cat-events'),
    keywords: ['event', 'events', 'festival', 'celebration', 'wedding', 'family', 'function', 'onam', 'community'],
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
    categorySlug: 'food',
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
    categorySlug: 'events',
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
    categorySlug: 'events',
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
    categorySlug: 'food',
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

export interface CategoryMenuNode {
  id: string;
  label: string;
  categorySlug: string;
  searchTerm?: string;
  children?: CategoryMenuNode[];
}

/**
 * Three-level cascading menu tree for the top bar Category dropdown
 * (Category -> Subcategory -> Activity), matching exp-changes.pdf.
 */
export const CATEGORY_MENU_TREE: CategoryMenuNode[] = [
  {
    id: 'water',
    label: 'Water Experiences',
    categorySlug: 'water',
    children: [
      { id: 'house-boat', label: 'House boat', categorySlug: 'water', searchTerm: 'houseboat' },
      { id: 'speed-boat', label: 'Speed boat', categorySlug: 'water', searchTerm: 'boat' },
      { id: 'shikkara-boat', label: 'Shikkara boat', categorySlug: 'water', searchTerm: 'shikkara' },
      { id: 'kayaking', label: 'Kayaking', categorySlug: 'water', searchTerm: 'kayak' },
      { id: 'paddle-boat', label: 'Paddle boat', categorySlug: 'water', searchTerm: 'paddle' },
      { id: 'canoe-riding', label: 'Canoe riding', categorySlug: 'water', searchTerm: 'canoe' },
      {
        id: 'fishing-with-fisherman',
        label: 'Fishing with fisherman',
        categorySlug: 'water',
        searchTerm: 'fishing',
        children: [
          { id: 'river-fishing', label: 'River fishing', categorySlug: 'water', searchTerm: 'river fishing' },
          { id: 'lake-fishing', label: 'Lake fishing', categorySlug: 'water', searchTerm: 'lake fishing' },
          { id: 'sea-fishing', label: 'Sea fishing', categorySlug: 'water', searchTerm: 'sea fishing' },
          { id: 'clam-collection', label: 'Clam collection', categorySlug: 'water', searchTerm: 'clam' },
          { id: 'crab-trapping', label: 'Crab trapping', categorySlug: 'water', searchTerm: 'crab' },
          { id: 'fishing-net', label: 'Fishing net', categorySlug: 'water', searchTerm: 'fishing net' },
          { id: 'fishing-rod', label: 'Fishing rod', categorySlug: 'water', searchTerm: 'fishing rod' },
          { id: 'chinese-net', label: 'Chinese net', categorySlug: 'water', searchTerm: 'chinese net' },
          { id: 'fish-drying', label: 'Fish drying', categorySlug: 'water', searchTerm: 'fish drying' },
          { id: 'fish-stall', label: 'Fish stall', categorySlug: 'water', searchTerm: 'fish stall' },
        ],
      },
      { id: 'chinese-fishing-net', label: 'Chinese fishing net', categorySlug: 'water', searchTerm: 'chinese fishing net' },
      { id: 'shrimp-farming-tour', label: 'Shrimp farming tour', categorySlug: 'water', searchTerm: 'shrimp' },
      { id: 'fishing-harbour-tour', label: 'Fishing harbour tour', categorySlug: 'water', searchTerm: 'harbour' },
      { id: 'cruise-tour', label: 'Cruise tour', categorySlug: 'water', searchTerm: 'cruise' },
    ],
  },
  {
    id: 'farm',
    label: 'Farm & Village Life',
    categorySlug: 'farm',
    children: [
      {
        id: 'paddy-cultivation',
        label: 'Paddy cultivation',
        categorySlug: 'farm',
        searchTerm: 'paddy',
        children: [
          { id: 'rice-planting', label: 'Rice planting', categorySlug: 'farm', searchTerm: 'paddy' },
          { id: 'harvest-walk', label: 'Harvest walk', categorySlug: 'farm', searchTerm: 'harvest' },
          { id: 'village-bund-walk', label: 'Village bund walk', categorySlug: 'farm', searchTerm: 'village' },
        ],
      },
      { id: 'coconut-harvesting', label: 'Coconut harvesting', categorySlug: 'farm', searchTerm: 'coconut' },
      { id: 'spice-plantation', label: 'Spice & tea plantation', categorySlug: 'farm', searchTerm: 'plantation' },
      { id: 'organic-farming', label: 'Organic farming', categorySlug: 'farm', searchTerm: 'farm' },
      { id: 'cattle-dairy', label: 'Cattle & dairy care', categorySlug: 'farm', searchTerm: 'cattle' },
    ],
  },
  {
    id: 'adventure',
    label: 'Adventure & Outdoor',
    categorySlug: 'adventure',
    children: [
      {
        id: 'trekking-trails',
        label: 'Trekking & trails',
        categorySlug: 'adventure',
        searchTerm: 'trek',
        children: [
          { id: 'mist-ridge-trek', label: 'Mist ridge trek', categorySlug: 'adventure', searchTerm: 'trek' },
          { id: 'waterfall-hike', label: 'Waterfall hike', categorySlug: 'adventure', searchTerm: 'waterfall' },
          { id: 'sunrise-peak', label: 'Sunrise peak climb', categorySlug: 'adventure', searchTerm: 'mountain' },
        ],
      },
      { id: 'village-cycling', label: 'Village cycling', categorySlug: 'adventure', searchTerm: 'cycling' },
      { id: 'rock-climbing', label: 'Rock climbing', categorySlug: 'adventure', searchTerm: 'climb' },
      { id: 'off-road-jeep', label: 'Off-road jeep safari', categorySlug: 'adventure', searchTerm: 'off-road' },
    ],
  },
  {
    id: 'spiritual',
    label: 'Spiritual & Heritage',
    categorySlug: 'spiritual',
    children: [
      { id: 'temple-rituals', label: 'Temple rituals & lamps', categorySlug: 'spiritual', searchTerm: 'temple' },
      { id: 'heritage-walks', label: 'Heritage town walks', categorySlug: 'spiritual', searchTerm: 'heritage' },
      { id: 'pilgrimage-guidance', label: 'Guided pilgrimage', categorySlug: 'spiritual', searchTerm: 'pilgrim' },
      { id: 'vedic-astrology', label: 'Vedic astrology & Vasthu', categorySlug: 'spiritual', searchTerm: 'astrology' },
    ],
  },
  {
    id: 'food',
    label: 'Food & Cooking',
    categorySlug: 'food',
    children: [
      {
        id: 'home-kitchen',
        label: 'Home kitchen cooking',
        categorySlug: 'food',
        searchTerm: 'cooking',
        children: [
          { id: 'sadya-feast', label: 'Traditional Sadya prep', categorySlug: 'food', searchTerm: 'sadya' },
          { id: 'seafood-roast', label: 'Kerala seafood roast', categorySlug: 'food', searchTerm: 'seafood' },
          { id: 'appam-stew', label: 'Appam & toddy-shop stew', categorySlug: 'food', searchTerm: 'appam' },
        ],
      },
      { id: 'spice-market-trail', label: 'Spice market food trail', categorySlug: 'food', searchTerm: 'spice' },
      { id: 'farm-to-table', label: 'Farm-to-table dining', categorySlug: 'food', searchTerm: 'dining' },
    ],
  },
  {
    id: 'art',
    label: 'Art & Culture',
    categorySlug: 'art',
    children: [
      { id: 'kathakali-chutti', label: 'Kathakali & Chutti', categorySlug: 'art', searchTerm: 'kathakali' },
      { id: 'kalaripayattu', label: 'Kalaripayattu', categorySlug: 'art', searchTerm: 'kalari' },
      { id: 'theyyam', label: 'Theyyam at dawn', categorySlug: 'art', searchTerm: 'theyyam' },
      { id: 'chenda-melam', label: 'Chenda percussion', categorySlug: 'art', searchTerm: 'chenda' },
      { id: 'pottery-crafts', label: 'Pottery & mural crafts', categorySlug: 'art', searchTerm: 'craft' },
    ],
  },
  {
    id: 'camping',
    label: 'Camping & Retreats',
    categorySlug: 'camping',
    children: [
      { id: 'riverside-camping', label: 'Riverside tent camp', categorySlug: 'camping', searchTerm: 'camping' },
      { id: 'stargazing', label: 'Stargazing & bonfire', categorySlug: 'camping', searchTerm: 'stargazing' },
      { id: 'forest-retreat', label: 'Overnight forest retreat', categorySlug: 'camping', searchTerm: 'retreat' },
    ],
  },
  {
    id: 'wildlife',
    label: 'Wildlife & Nature',
    categorySlug: 'wildlife',
    children: [
      { id: 'birdwatching', label: 'Dawn birdwatching', categorySlug: 'wildlife', searchTerm: 'bird' },
      { id: 'butterfly-walk', label: 'Butterfly observation', categorySlug: 'wildlife', searchTerm: 'butterfly' },
      { id: 'biodiversity-trail', label: 'Forest biodiversity walk', categorySlug: 'wildlife', searchTerm: 'forest' },
    ],
  },
  {
    id: 'wellness',
    label: 'Wellness & Rejuvenation',
    categorySlug: 'wellness',
    children: [
      { id: 'ayurveda', label: 'Traditional Ayurveda', categorySlug: 'wellness', searchTerm: 'ayurveda' },
      { id: 'sunrise-yoga', label: 'Backwater sunrise yoga', categorySlug: 'wellness', searchTerm: 'yoga' },
      { id: 'meditation', label: 'Guided meditation', categorySlug: 'wellness', searchTerm: 'meditation' },
    ],
  },
  {
    id: 'life-celebration',
    label: 'Life Celebration',
    categorySlug: 'events',
    children: [
      { id: 'kerala-wedding', label: 'Kerala wedding guest', categorySlug: 'events', searchTerm: 'wedding' },
      { id: 'onam-festival', label: 'Onam & local festivals', categorySlug: 'events', searchTerm: 'onam' },
      { id: 'family-day-out', label: 'Family Day Out', categorySlug: 'events', searchTerm: 'family' },
    ],
  },
  {
    id: 'home-life',
    label: 'Home Life Experience',
    categorySlug: 'farm',
    children: [
      { id: 'family-serves-food', label: 'Kerala family serves food', categorySlug: 'food', searchTerm: 'family' },
      { id: 'homestead-chores', label: 'Homestead morning routine', categorySlug: 'farm', searchTerm: 'village' },
      { id: 'toddy-artisan-visit', label: 'Local artisan home visit', categorySlug: 'art', searchTerm: 'craft' },
    ],
  },
];
