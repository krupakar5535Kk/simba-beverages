export type PageRoute =
  | 'home'
  | 'about'
  | 'brands'
  | 'manufacturing'
  | 'quality'
  | 'careers'
  | 'contact';

export type BrandFilter = 'All' | 'Spirits' | 'Alcoholic Beverages' | 'Vodka' | 'Gin';

export interface BrandFormatOption {
  label: string;
  image: string;
}

export interface BrandEntry {
  id: string;
  index: string;
  name: string;
  serifTitle: string;
  boldTitle: string;
  subhead: string;
  watermark: string;
  category: Exclude<BrandFilter, 'All'>;
  categoryLabel: string;
  abvLabel: string;
  originTag: string;
  traits: [string, string, string];
  description: string;
  image: string;
  secondaryImage?: string;
  formats: BrandFormatOption[];
  bgGradient: string;
  cardBgClass: string;
  spotlightGlow: string;
  accentHex: string;
  imageMissing?: boolean;
  featuredInHero?: boolean;
}

export const REFERENCE_EDITORIAL_PILLARS = [
  {
    num: '01',
    title: 'BEVERAGE PROCESSING',
    subtitle: 'Processing, blending & formulation',
    description:
      'Disciplined processing, blending, fermentation, filling and packaging across multiple beverage categories.',
    image: '/images/simba/img-08.jpg',
    cardClass: 'bg-gradient-to-br from-[#37613B] to-[#172B1A]',
  },
  {
    num: '02',
    title: 'PET MANUFACTURING',
    subtitle: 'In-house preforms & bottle shaping',
    description:
      'Own PET preform and bottle manufacturing capabilities supporting packaging availability and presentation.',
    image: '/images/simba/img-02.jpg',
    cardClass: 'bg-gradient-to-br from-[#1A5EA8] to-[#0B2344]',
  },
  {
    num: '03',
    title: 'QUALITY CONTROL',
    subtitle: 'Quality begins before production starts',
    description:
      'Strict hygiene procedures and process controls focused on consistency, taste and packaging integrity.',
    image: '/images/simba/img-12.jpg',
    cardClass: 'bg-gradient-to-br from-[#641922] to-[#26080D]',
  },
];

export interface CapabilityEntry {
  index: string;
  title: string;
  description: string;
  iconName: 'factory' | 'package' | 'microscope' | 'lightbulb' | 'truck' | 'award';
}

export interface ProcessStepEntry {
  step: string;
  title: string;
  description: string;
  image: string;
}

export interface QualityPillarEntry {
  index: string;
  title: string;
  description: string;
}

export interface CoreValueEntry {
  index: string;
  title: string;
  description: string;
}

export interface GalleryItemEntry {
  id: string;
  alt: string;
  caption: string;
  actualSubject: string;
  image: string;
}

export interface CareerPosition {
  id: string;
  title: string;
  type: string;
  location: string;
  department: string;
}

export const NAV_PAGES: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'brands', label: 'Brands' },
  { id: 'manufacturing', label: 'Manufacturing' },
  { id: 'quality', label: 'Quality' },
  { id: 'careers', label: 'Careers' },
  { id: 'contact', label: 'Contact' },
];

export const SITE_INFO = {
  company: 'Simba Beverages Limited',
  shortTitle: 'Simba Beverages',
  logoSrc: '/images/sbl-official-logo.webp',
  domain: 'simbabl.com',
  heroEyebrow: 'Simba Beverages Limited — Kibaha, Tanzania',
  heroLine1: 'BORN IN TANZANIA.',
  heroLine2: 'CRAFTED WITH PURPOSE.',
  heroLine3: 'GROWING FOR AFRICA.',
  heroSubtitle:
    'Simba Beverages is building a new generation of Tanzanian beverage brands through quality manufacturing, distinctive products, innovation, and disciplined execution.',
  marqueeItems: [
    'Simba Beverages Limited',
    'Proudly Tanzanian',
    'Nkolo Mboka',
    'Kingston Reserve',
    'Mizizi Spirit',
    'Simba Gold',
    'Leo Waragi',
    'Polar Ice Vodka',
  ],
  addressTitle: 'Kibaha, Tanzania',
  addressLine: 'Block F, Plot No. 12, Zegereni Area, Kibaha, Tanzania',
  addressShort: 'Block F, Plot No. 12, Zegereni Area',
  email: 'info@simbabl.com',
  phone: '+255 000 000 000',
  hours: 'Monday – Friday: 8:00 AM – 5:00 PM',
  footerBlurb:
    'A modern Tanzanian beverage company building distinctive brands and manufacturing capability for Africa.',
  footerTagline: 'Born in Tanzania. Crafted with Purpose. Growing for Africa.',
};

export const STORY_COUNTERS = [
  { numeric: 6, suffix: '+', label: 'Brands' },
  { numeric: 100, suffix: '%', label: 'Tanzanian Made' },
  { text: 'Multi', label: 'Categories' },
];

export const KEY_HIGHLIGHT_STATS = [
  { numeric: 6, suffix: '+', label: 'Beverage Brands' },
  { text: 'Multi', label: 'Category Portfolio' },
  { text: 'PET', label: 'In-House Packaging' },
  { numeric: 100, suffix: '%', label: 'Tanzanian Made' },
];

export const INTRO_SECTION = {
  eyebrow: 'More Than a Beverage Company',
  heading: 'Built to Manufacture. Built to Scale.',
  paragraphs: [
    'At Simba Beverages, we believe a great beverage is more than what is inside the bottle. It is a combination of quality ingredients, disciplined manufacturing, distinctive branding, consistent taste, and an understanding of the people and markets we serve.',
    'Based in Kibaha, Tanzania, we are an emerging beverage manufacturing company with a growing portfolio across alcoholic and non-alcoholic beverage categories.',
  ],
  bullets: [
    'Integrated beverage manufacturing facility in Kibaha',
    'In-house PET preform and bottle manufacturing',
    'Growing portfolio of distinctive Tanzanian brands',
    'Committed to quality, consistency and innovation',
  ],
  image: '/images/simba/img-02.jpg',
  imageAlt: 'Simba Beverages Facility',
};

export const ABOUT_PAGE_QUOTES = [
  'Quality in every process. Consistency in every bottle. Pride in every brand.',
  'We are not simply manufacturing beverages. We are building brands and capabilities designed to endure.',
];

export const CAPABILITIES: CapabilityEntry[] = [
  {
    index: '01',
    title: 'Beverage Manufacturing',
    description:
      'Processing, blending, fermentation, filling and packaging capabilities across multiple beverage categories.',
    iconName: 'factory',
  },
  {
    index: '02',
    title: 'PET Manufacturing',
    description:
      'PET preform and bottle manufacturing capabilities supporting our packaging requirements and product presentation.',
    iconName: 'package',
  },
  {
    index: '03',
    title: 'Quality Control',
    description:
      'Quality systems and process controls focused on consistency, product integrity and finished-product standards.',
    iconName: 'microscope',
  },
  {
    index: '04',
    title: 'Product Development',
    description:
      'Exploring new formulations, flavours, packaging formats and beverage categories for evolving consumer preferences.',
    iconName: 'lightbulb',
  },
  {
    index: '05',
    title: 'Warehousing & Distribution',
    description:
      'Integrated operations supporting product movement from manufacturing through to market.',
    iconName: 'truck',
  },
  {
    index: '06',
    title: 'Brand Building',
    description:
      'Developing distinctive brands with strong identities, market relevance and long-term consumer recognition.',
    iconName: 'award',
  },
];

export const BRANDS_LIST: BrandEntry[] = [
  {
    id: 'mizizi-spirit',
    index: '01',
    name: 'Mizizi Spirit',
    serifTitle: 'Mizizi',
    boldTitle: 'Spirit',
    subhead: 'ROOTED IN HERITAGE.',
    watermark: 'MIZIZI',
    category: 'Spirits',
    categoryLabel: 'Herbal Liquor • Spirit',
    abvLabel: '30% Alc./Vol.',
    originTag: 'Herbal Liquor · Kibaha, Tanzania',
    traits: ['750 ml / 200 ml', 'Herbal Liquor', '30% Alc./Vol.'],
    description:
      'Rooted in local culture, refined for modern tastes and contemporary consumers.',
    image: '/images/simba/img-12.jpg',
    secondaryImage: '/images/simba/img-01.jpg',
    formats: [
      { label: '750 ml Bottle', image: '/images/simba/img-12.jpg' },
      { label: '200 ml Bottle', image: '/images/simba/img-01.jpg' },
    ],
    bgGradient: 'radial-gradient(circle at 52% 45%, #345F38 0%, #1C351F 54%, #0D1B0F 100%)',
    cardBgClass: 'bg-gradient-to-br from-[#2E5432] via-[#1C351F] to-[#112113]',
    spotlightGlow: 'rgba(134, 239, 172, 0.24)',
    accentHex: '#F5C419',
    featuredInHero: true,
  },
  {
    id: 'kingston-reserve',
    index: '02',
    name: 'Kingston Reserve',
    serifTitle: 'Kingston',
    boldTitle: 'Reserve',
    subhead: 'CHARACTER IN EVERY DROP.',
    watermark: 'KINGSTON',
    category: 'Spirits',
    categoryLabel: 'Premium Blended Whiskey',
    abvLabel: '43% Alc./Vol.',
    originTag: 'Premium Spirit · Blended Whiskey',
    traits: ['750 ml / 200 ml', 'Blended Whiskey', '43% Alc./Vol.'],
    description:
      'A premium spirit crafted for the discerning consumer seeking quality and character.',
    image: '/images/simba/img-11.jpg',
    secondaryImage: '/images/simba/img-03.jpg',
    formats: [
      { label: '750 ml Bottle', image: '/images/simba/img-11.jpg' },
      { label: '200 ml Bottle', image: '/images/simba/img-03.jpg' },
    ],
    bgGradient: 'radial-gradient(circle at 52% 45%, #6A1B25 0%, #3E0D14 54%, #1A0508 100%)',
    cardBgClass: 'bg-gradient-to-br from-[#611822] via-[#3A0C12] to-[#1D0508]',
    spotlightGlow: 'rgba(245, 196, 25, 0.25)',
    accentHex: '#F5C419',
    featuredInHero: true,
  },
  {
    id: 'polar-ice-vodka',
    index: '03',
    name: 'Polar Ice Vodka',
    serifTitle: 'Polar Ice',
    boldTitle: 'Vodka',
    subhead: 'CLEAN. CRISP. REGIONAL.',
    watermark: 'POLAR ICE',
    category: 'Vodka',
    categoryLabel: 'Premium Vodka',
    abvLabel: '40% Alc./Vol.',
    originTag: 'Vodka · Crafted for Consistency',
    traits: ['750 ml / 200 ml', 'Premium Vodka', '40% Alc./Vol.'],
    description:
      'Clean, crisp, and crafted for quality-conscious consumers across the region.',
    image: '/images/simba/img-13.jpg',
    secondaryImage: '/images/simba/img-02.jpg',
    formats: [
      { label: '750 ml Glass', image: '/images/simba/img-13.jpg' },
      { label: '200 ml PET', image: '/images/simba/img-02.jpg' },
    ],
    bgGradient: 'radial-gradient(circle at 52% 45%, #16599C 0%, #0C325E 54%, #061830 100%)',
    cardBgClass: 'bg-gradient-to-br from-[#15508E] via-[#0C2F57] to-[#06182E]',
    spotlightGlow: 'rgba(96, 165, 250, 0.28)',
    accentHex: '#F5C419',
    featuredInHero: true,
  },
  {
    id: 'leo-waragi',
    index: '04',
    name: 'Leo Waragi',
    serifTitle: 'Leo',
    boldTitle: 'Waragi',
    subhead: 'THE SPIRIT OF TANZANIA.',
    watermark: 'WARAGI',
    category: 'Spirits',
    categoryLabel: 'Original Quality Spirit',
    abvLabel: '40% ALC/VOL',
    originTag: 'Original Spirit · Kibaha, Tanzania',
    traits: ['750 ml / 200 ml', 'Original Spirit', '40% ALC/VOL'],
    description:
      'A contemporary spirit with broad regional appeal and a strong market identity.',
    image: '/images/simba/img-10.jpg',
    secondaryImage: '/images/simba/img-09.jpg',
    formats: [
      { label: '750 ml Bottle', image: '/images/simba/img-10.jpg' },
      { label: '750 ml + 200 ml Duo', image: '/images/simba/img-09.jpg' },
      { label: '200 ml Pocket', image: '/images/simba/img-08.jpg' },
    ],
    bgGradient: 'radial-gradient(circle at 52% 45%, #6B3F1D 0%, #3E220D 54%, #1D0F05 100%)',
    cardBgClass: 'bg-gradient-to-br from-[#613819] via-[#3A1F0C] to-[#1B0D04]',
    spotlightGlow: 'rgba(245, 196, 25, 0.28)',
    accentHex: '#F5C419',
    featuredInHero: true,
  },
  {
    id: 'nkolo-mboka',
    index: '05',
    name: 'Nkolo Mboka',
    serifTitle: 'Nkolo',
    boldTitle: 'Mboka',
    subhead: 'FAHARI YA TANZANIA.',
    watermark: 'NKOLO',
    category: 'Alcoholic Beverages',
    categoryLabel: 'Ginger-based Alcoholic Beverage',
    abvLabel: 'Ginger-based Alcoholic Beverage',
    originTag: 'Bidhii ya Simba · Fahari ya Tanzania',
    traits: ['Bottle / PET', 'Ginger-Based', 'Tanzanian Craft'],
    description:
      'Traditional-inspired character with a distinctive Tanzanian identity and personality.',
    image: '/images/simba/img-14.jpg',
    secondaryImage: '/images/simba/img-15.jpg',
    formats: [
      { label: 'Reserve Glass', image: '/images/simba/img-14.jpg' },
      { label: 'Compact PET', image: '/images/simba/img-15.jpg' },
    ],
    bgGradient: 'radial-gradient(circle at 52% 45%, #5C2B2D 0%, #371719 54%, #19090A 100%)',
    cardBgClass: 'bg-gradient-to-br from-[#522527] via-[#311416] to-[#180809]',
    spotlightGlow: 'rgba(229, 146, 22, 0.25)',
    accentHex: '#F5C419',
    featuredInHero: true,
  },
  {
    id: 'sura-vodka',
    index: '06',
    name: 'Sura Vodka',
    serifTitle: 'Sura',
    boldTitle: 'Vodka',
    subhead: 'TRIPLE DISTILLED. SMOOTH & PURE.',
    watermark: 'SURA',
    category: 'Vodka',
    categoryLabel: 'Pineapple Flavor Vodka',
    abvLabel: '40% Alc./Vol.',
    originTag: 'Official SBL Seal · Pineapple Flavor',
    traits: ['750 ml / 200 ml', 'Triple Distilled', '40% Alc./Vol.'],
    description:
      'Triple distilled smooth and pure pineapple flavor vodka carrying the official SBL seal on label and neck.',
    image: '/images/simba/img-07.jpg',
    secondaryImage: '/images/simba/img-06.jpg',
    formats: [
      { label: '750 ml Bottle', image: '/images/simba/img-07.jpg' },
      { label: '200 ml Bottle', image: '/images/simba/img-06.jpg' },
    ],
    bgGradient: 'radial-gradient(circle at 52% 45%, #9B6F12 0%, #583E07 54%, #261A02 100%)',
    cardBgClass: 'bg-gradient-to-br from-[#8F650E] via-[#543A06] to-[#261902]',
    spotlightGlow: 'rgba(250, 204, 21, 0.30)',
    accentHex: '#F5C419',
    featuredInHero: true,
  },
  {
    id: 'mentos-gin',
    index: '07',
    name: 'Mentos Gin',
    serifTitle: 'Mentos',
    boldTitle: 'Gin',
    subhead: 'EXTRA COOL. EXTRA SMOOTH.',
    watermark: 'MENTOS',
    category: 'Gin',
    categoryLabel: 'Product of SBL • Premium Spirit',
    abvLabel: '40% ALC./VOL.',
    originTag: 'Product of SBL · Natural Herbs',
    traits: ['750 ml / 200 ml', 'Natural Herbs', '40% ALC./VOL.'],
    description:
      'Product of SBL. Extra cool and extra smooth premium quality spirit distilled with refreshing natural herbs.',
    image: '/images/simba/img-05.jpg',
    secondaryImage: '/images/simba/img-04.jpg',
    formats: [
      { label: '750 ml Bottle', image: '/images/simba/img-05.jpg' },
      { label: '200 ml Bottle', image: '/images/simba/img-04.jpg' },
    ],
    bgGradient: 'radial-gradient(circle at 52% 45%, #0D56B5 0%, #072F68 54%, #031533 100%)',
    cardBgClass: 'bg-gradient-to-br from-[#0D51AB] via-[#072B5E] to-[#03132E]',
    spotlightGlow: 'rgba(59, 130, 246, 0.30)',
    accentHex: '#F5C419',
    featuredInHero: true,
  },
  {
    id: 'simba-gold',
    index: '08',
    name: 'Simba Gold',
    serifTitle: 'Simba',
    boldTitle: 'Gold',
    subhead: 'UNMISTAKABLY TANZANIAN.',
    watermark: 'SIMBA GOLD',
    category: 'Alcoholic Beverages',
    categoryLabel: 'Alcoholic Beverage',
    abvLabel: 'Packaging Photo Unavailable',
    originTag: 'Simba Beverages Portfolio',
    traits: ['Official Brand', 'Tanzanian Market', 'Image Pending'],
    description:
      'Bold, confident, and unmistakably Tanzanian — a brand built for the market.',
    image: '/images/sbl-official-logo.webp',
    formats: [{ label: 'Official Emblem', image: '/images/sbl-official-logo.webp' }],
    bgGradient: 'radial-gradient(circle at 52% 45%, #2B2D33 0%, #141517 100%)',
    cardBgClass: 'bg-gradient-to-br from-[#23252A] to-[#121316]',
    spotlightGlow: 'rgba(245, 196, 25, 0.22)',
    accentHex: '#F5C419',
    imageMissing: true,
    featuredInHero: false,
  },
];

export const HERO_SHOWCASE_BRANDS = BRANDS_LIST.filter((b) => b.featuredInHero);

export const MANUFACTURING_SECTION_COPY = {
  eyebrow: 'Manufacturing Excellence',
  heading: 'From Production to Packaging — Under One Vision',
  pageHeroHeading: 'Manufacturing Capability. Designed for Consistency. Built for Growth.',
  paragraphs: [
    'Our manufacturing facility in Kibaha is being developed as a multi-category beverage production hub, combining beverage processing and filling capabilities with PET preform and bottle manufacturing operations.',
    'This integrated approach gives us greater control over packaging availability, bottle quality, production planning, and product presentation.',
  ],
  image: '/images/simba/img-08.jpg',
};

export const PRODUCTION_STEPS: ProcessStepEntry[] = [
  {
    step: '01',
    title: 'Raw Materials',
    description: 'Carefully selected ingredients and verified inputs entering our Kibaha facility.',
    image: '/images/simba/img-01.jpg',
  },
  {
    step: '02',
    title: 'Processing & Blending',
    description: 'Controlled processing, blending, and fermentation across beverage categories.',
    image: '/images/simba/img-11.jpg',
  },
  {
    step: '03',
    title: 'Quality Control',
    description: 'Systematic monitoring focused on consistency, taste, and finished-product standards.',
    image: '/images/simba/img-12.jpg',
  },
  {
    step: '04',
    title: 'Filling',
    description: 'Disciplined hygienic filling operations across multiple product formats.',
    image: '/images/simba/img-13.jpg',
  },
  {
    step: '05',
    title: 'Packaging',
    description: 'Integrated in-house PET bottle production and final presentation.',
    image: '/images/simba/img-05.jpg',
  },
  {
    step: '06',
    title: 'Warehousing',
    description: 'Structured storage and batch organization inside our operations hub.',
    image: '/images/simba/img-06.jpg',
  },
  {
    step: '07',
    title: 'Distribution',
    description: 'Integrated logistics moving finished products reliably to market.',
    image: '/images/simba/img-14.jpg',
  },
];

export const MANUFACTURING_PAGE_CAPABILITIES = [
  {
    step: '01',
    title: 'Beverage Processing',
    description:
      'Processing, blending, fermentation, filling and packaging capabilities across multiple beverage categories.',
    image: '/images/simba/img-11.jpg',
  },
  {
    step: '02',
    title: 'PET Manufacturing',
    description:
      'In-house PET preform and bottle manufacturing capabilities supporting our packaging requirements and product presentation.',
    image: '/images/simba/img-12.jpg',
  },
  {
    step: '03',
    title: 'Quality Control',
    description:
      'Quality systems and process controls focused on consistency, product integrity and finished-product standards.',
    image: '/images/simba/img-13.jpg',
  },
  {
    step: '04',
    title: 'Warehousing',
    description:
      'Integrated operations supporting organized storage and inventory readiness in Kibaha.',
    image: '/images/simba/img-14.jpg',
  },
  {
    step: '05',
    title: 'Distribution',
    description:
      'Supporting smooth product movement from manufacturing through to market partners.',
    image: '/images/simba/img-05.jpg',
  },
];

export const QUALITY_SECTION_COPY = {
  eyebrow: 'Quality & Consistency',
  heading: 'Quality Begins Before Production Starts.',
  pageHeroHeading: 'Better Processes. Better Products. Continuous Improvement.',
  intro:
    'From ingredient selection and formulation to process control, packaging, hygiene and finished-product inspection — our focus is consistency at every stage.',
};

export const QUALITY_PILLARS: QualityPillarEntry[] = [
  {
    index: '01',
    title: 'Process Control',
    description: 'Monitoring critical parameters throughout manufacturing and filling operations.',
  },
  {
    index: '02',
    title: 'Product Consistency',
    description: 'Ensuring every bottle meets our standards for taste, appearance and strength.',
  },
  {
    index: '03',
    title: 'Packaging Integrity',
    description: 'Maintaining packaging quality from filling through to finished product release.',
  },
  {
    index: '04',
    title: 'Hygiene',
    description: 'Disciplined hygiene procedures throughout our production environment.',
  },
  {
    index: '05',
    title: 'Traceability',
    description: 'Tracking products and materials through our manufacturing process.',
  },
  {
    index: '06',
    title: 'Continuous Improvement',
    description: 'Strengthening our systems, capabilities and quality standards over time.',
  },
];

export const QUALITY_JOURNEY_STEPS = [
  { step: '01', label: 'Source' },
  { step: '02', label: 'Develop' },
  { step: '03', label: 'Produce' },
  { step: '04', label: 'Test' },
  { step: '05', label: 'Package' },
  { step: '06', label: 'Deliver' },
];

export const INNOVATION_AREAS = [
  {
    index: '01',
    title: 'New Flavours',
    description:
      'Exploring distinctive formulations and flavour profiles tailored to evolving consumer preferences.',
  },
  {
    index: '02',
    title: 'Packaging Formats',
    description:
      'Advancing practical, resilient bottle and PET packaging formats aligned with modern retail.',
  },
  {
    index: '03',
    title: 'New Categories',
    description:
      'Expanding across complementary alcoholic and non-alcoholic beverage segments.',
  },
  {
    index: '04',
    title: 'Production Technology',
    description:
      'Strengthening manufacturing workflows, consistency, and operational precision over time.',
  },
];

export const PROUDLY_TANZANIAN = {
  eyebrow: 'Proudly Tanzanian',
  heading: 'Proudly Tanzanian. Built for Africa.',
  body: "Tanzania is more than the location of our factory. It is part of our identity. We are proud to manufacture in Tanzania, develop brands in Tanzania, create opportunities in Tanzania, and build production capabilities that contribute to the country's growing manufacturing sector.",
  image: '/images/simba/img-15.jpg',
};

export const OUR_VISION = {
  eyebrow: 'Our Vision',
  heading: 'Building a Beverage Company for Tomorrow.',
  body: 'To build Simba Beverages into a leading African beverage company, recognized for outstanding brands, dependable quality, manufacturing excellence, and continuous innovation.',
  innovationTagline: "We Don't Follow the Market. We Help Shape What Comes Next.",
};

export const CORE_VALUES: CoreValueEntry[] = [
  {
    index: '01',
    title: 'Quality',
    description:
      'Consistency earns consumer trust. We continuously work to improve our products, processes and packaging.',
  },
  {
    index: '02',
    title: 'Integrity',
    description:
      'Lasting relationships are built through honesty and accountability in everything we do.',
  },
  {
    index: '03',
    title: 'Innovation',
    description:
      'We continuously improve — from formulation and manufacturing to packaging and brand presentation.',
  },
  {
    index: '04',
    title: 'Teamwork',
    description:
      'Manufacturing excellence requires people working together across every department.',
  },
  {
    index: '05',
    title: 'Consumer Focus',
    description:
      'The consumer remains at the centre of our product and brand decisions at all times.',
  },
  {
    index: '06',
    title: 'Tanzanian Pride',
    description:
      'We are proud of where we come from and ambitious about where Tanzanian manufacturing can go.',
  },
];

export const GALLERY_ITEMS: GalleryItemEntry[] = [
  {
    id: 'gal-1',
    alt: 'Mizizi Spirit 750ml — Herbal Liquor crafted by Simba Beverages',
    caption: 'Mizizi Spirit',
    actualSubject: '750 ml • 30% Alc./Vol.',
    image: '/images/simba/img-12.jpg',
  },
  {
    id: 'gal-2',
    alt: 'Kingston Reserve 750ml — Premium Blended Whiskey',
    caption: 'Kingston Reserve',
    actualSubject: '750 ml • 43% Alc./Vol.',
    image: '/images/simba/img-11.jpg',
  },
  {
    id: 'gal-3',
    alt: 'Polar Ice Vodka 750ml — Crisp Regional Spirit',
    caption: 'Polar Ice Vodka',
    actualSubject: '750 ml • 40% Alc./Vol.',
    image: '/images/simba/img-13.jpg',
  },
  {
    id: 'gal-4',
    alt: 'Leo Waragi 750ml — Original Tanzanian Spirit',
    caption: 'Leo Waragi',
    actualSubject: '750 ml • 40% Alc./Vol.',
    image: '/images/simba/img-10.jpg',
  },
  {
    id: 'gal-5',
    alt: 'Sura Vodka 750ml — Pineapple Flavor Triple Distilled',
    caption: 'Sura Vodka',
    actualSubject: '750 ml • Official SBL Seal',
    image: '/images/simba/img-07.jpg',
  },
  {
    id: 'gal-6',
    alt: 'Mentos Gin 750ml — Extra Cool Natural Herbs Spirit',
    caption: 'Mentos Gin',
    actualSubject: '750 ml • Product of SBL',
    image: '/images/simba/img-05.jpg',
  },
];

export const CAREERS_POSITIONS: CareerPosition[] = [
  {
    id: 'production-operator',
    title: 'Production Operator',
    type: 'Full Time',
    location: 'Kibaha',
    department: 'Manufacturing',
  },
  {
    id: 'qc-technician',
    title: 'Quality Control Technician',
    type: 'Full Time',
    location: 'Kibaha',
    department: 'Quality',
  },
  {
    id: 'sales-rep',
    title: 'Sales Representative',
    type: 'Full Time',
    location: 'Tanzania',
    department: 'Sales',
  },
  {
    id: 'grad-trainee',
    title: 'Graduate Trainee Programme',
    type: 'Graduate',
    location: 'Kibaha',
    department: 'Multiple Departments',
  },
];

export const CAREER_DEPARTMENTS = [
  'Manufacturing',
  'Quality',
  'Sales & Distribution',
  'Finance',
  'Human Resources',
  'Other',
];

export const ENQUIRY_TYPES = [
  'General Enquiry',
  'Sales & Distribution',
  'Supplier Enquiry',
  'Careers',
  'Investor Relations',
  'Media & Press',
] as const;

export type EnquiryType = (typeof ENQUIRY_TYPES)[number];
