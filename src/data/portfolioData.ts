import type { ProfileConfig, ServiceItem } from '../types/portfolio';

export const DEFAULT_PROFILE_IMAGE =
  '/assets/aistudio/WhatsApp_Image_2026-11-14_at_4.07.33_PM_f9f182f5.jpeg';

export const DEFAULT_PROFILE: ProfileConfig = {
  name: 'Farooq Digital Studio',
  headline: 'Digital Marketing Expert | Graphic Designer | Meta Ads Specialist | E-commerce Expert',
  supportingHeadline: 'Creative Designs. Smart Marketing. Powerful Business Growth.',
  email: '[YOUR EMAIL]',
  whatsappDisplay: '+923312928261',
  whatsappNumber: '923312928261',
  facebookUrl: '[YOUR FACEBOOK LINK]',
  instagramUrl: '[YOUR INSTAGRAM LINK]',
  linkedinUrl: '[YOUR LINKEDIN LINK]',
  profileImage: DEFAULT_PROFILE_IMAGE,
};

export function isPlaceholder(value: string): boolean {
  const trimmed = value.trim();
  return trimmed.startsWith('[') && trimmed.endsWith(']');
}

export function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function buildWhatsAppUrl(profile: ProfileConfig, prefillText?: string): string {
  const raw = profile.whatsappNumber.trim();
  const base = isPlaceholder(raw)
    ? 'https://wa.me/[YOUR_NUMBER_WITH_COUNTRY_CODE]'
    : `https://wa.me/${raw.replace(/[^0-9]/g, '')}`;

  if (prefillText && prefillText.trim().length > 0) {
    return `${base}?text=${encodeURIComponent(prefillText.trim())}`;
  }
  return base;
}

export function buildMailtoUrl(profile: ProfileConfig, subject?: string): string {
  const email = profile.email.trim();
  const safeEmail = isPlaceholder(email) ? '[YOUR EMAIL]' : email;
  if (subject && subject.trim().length > 0) {
    return `mailto:${safeEmail}?subject=${encodeURIComponent(subject.trim())}`;
  }
  return `mailto:${safeEmail}`;
}

export const CORE_PILLARS = [
  {
    title: 'Visual Identity & Design',
    detail: 'Distinctive brand systems and scroll-stopping creative assets built for clarity.',
  },
  {
    title: 'Meta & Social Advertising',
    detail: 'Full-funnel Facebook and Instagram ad campaigns engineered for qualified demand.',
  },
  {
    title: 'E-Commerce Growth',
    detail: 'Storefront creative, catalog ads, and customer journey refinement that convert.',
  },
  {
    title: 'Performance Optimization',
    detail: 'Continuous creative testing, audience insights, and budget allocation discipline.',
  },
];

export const SKILLS_GROUPS = [
  {
    id: 'creative',
    label: 'Creative & Visual Craft',
    title: 'Graphic Design & Brand Systems',
    summary:
      'Cohesive visual communication across ad creatives, brand marks, packaging, and digital touchpoints designed to earn immediate trust.',
    capabilities: [
      'High-Converting Static & Carousel Ad Creatives',
      'Logo Design & Complete Brand Identity Guidelines',
      'Social Media Visual Grids & Editorial Layouts',
      'E-Commerce Product Presentation & Launch Kits',
    ],
  },
  {
    id: 'growth',
    label: 'Paid Media & Strategy',
    title: 'Meta Ads & Digital Growth Architecture',
    summary:
      'Structured campaign management combining persuasive creative angles with disciplined targeting, funnel pacing, and ongoing optimization.',
    capabilities: [
      'Meta Ads Manager Setup, Pixel & Conversion Tracking',
      'Facebook & Instagram Prospecting and Retargeting Funnels',
      'Digital Marketing Strategy & Offer Positioning',
      'Campaign Testing, Budget Scaling & Performance Reporting',
    ],
  },
];

export const WHY_WORK_WITH_ME = [
  {
    number: '01',
    title: 'Creative & Strategy Under One Roof',
    description:
      'Instead of splitting your brand between disconnected designers and ad buyers, your visuals and media strategy are crafted together from day one.',
  },
  {
    number: '02',
    title: 'Built Around Business Outcomes',
    description:
      'Every design layout, ad hook, and campaign structure serves a clear commercial objective—attracting qualified leads, inquiries, and online sales.',
  },
  {
    number: '03',
    title: 'Direct, Responsive Communication',
    description:
      'Work directly with the specialist executing your campaigns. Fast feedback cycles via WhatsApp and email keep momentum high across international time zones.',
  },
  {
    number: '04',
    title: 'Tailored to Startups & E-Commerce',
    description:
      'No recycled templates or bloated retainers—every strategy is calibrated to your brand voice, audience stage, and growth priorities.',
  },
];

export const WORK_APPROACH_STEPS = [
  {
    number: '01',
    title: 'Discovery & Brand Audit',
    description:
      'Understanding your business model, ideal customer profile, competitive landscape, and existing visual or ad account performance.',
  },
  {
    number: '02',
    title: 'Strategy & Creative Direction',
    description:
      'Mapping a focused digital marketing roadmap alongside messaging angles and visual concepts built for your target market.',
  },
  {
    number: '03',
    title: 'Design Production & Launch',
    description:
      'Crafting polished brand graphics, ad creatives, and structured Meta campaign setups ready for disciplined market deployment.',
  },
  {
    number: '04',
    title: 'Testing & Continuous Optimization',
    description:
      'Monitoring campaign signals, refreshing creative hooks, and refining targeting and landing touchpoints to sustain growth.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'graphic-design',
    number: '01',
    title: 'Graphic Design',
    category: 'design',
    categoryLabel: 'Design & Brand',
    description:
      'Purposeful visual design for digital campaigns, promotional graphics, marketing collateral, and brand communications that command attention.',
    deliverables: [
      'Campaign & promotional visuals',
      'Digital brochures & pitch decks',
      'Print-ready & web-ready assets',
    ],
    iconName: 'palette',
  },
  {
    id: 'meta-ads-management',
    number: '02',
    title: 'Meta Ads Management',
    category: 'advertising',
    categoryLabel: 'Paid Advertising',
    description:
      'End-to-end management of your Meta advertising ecosystem—from account architecture and tracking hygiene to daily budget pacing and scaling.',
    deliverables: [
      'Full-funnel campaign structure',
      'Audience segmentation & retargeting',
      'Weekly performance insights',
    ],
    iconName: 'target',
  },
  {
    id: 'facebook-instagram-advertising',
    number: '03',
    title: 'Facebook & Instagram Advertising',
    category: 'advertising',
    categoryLabel: 'Paid Advertising',
    description:
      'Platform-native ad creatives and persuasive copy tailored for Feeds, Stories, and Reels to turn passive scrolling into qualified inquiries and purchases.',
    deliverables: [
      'Scroll-stopping ad hooks & visuals',
      'A/B creative & copy testing',
      'Lead generation & traffic campaigns',
    ],
    iconName: 'megaphone',
  },
  {
    id: 'digital-marketing-strategy',
    number: '04',
    title: 'Digital Marketing Strategy',
    category: 'strategy',
    categoryLabel: 'Growth Strategy',
    description:
      'Clear, actionable growth roadmaps aligning your positioning, acquisition channels, content calendar, and conversion touchpoints.',
    deliverables: [
      'Audience & offer positioning',
      'Channel prioritization roadmap',
      'Customer journey mapping',
    ],
    iconName: 'compass',
  },
  {
    id: 'ecommerce-solutions',
    number: '05',
    title: 'E-commerce Solutions',
    category: 'strategy',
    categoryLabel: 'E-Commerce',
    description:
      'Conversion-focused creative and paid acquisition systems designed to help online stores attract buyers, showcase products clearly, and grow revenue.',
    deliverables: [
      'Product showcase & catalog creatives',
      'Dynamic retargeting ad flows',
      'Storefront visual conversion audit',
    ],
    iconName: 'shoppingBag',
  },
  {
    id: 'social-media-marketing',
    number: '06',
    title: 'Social Media Marketing',
    category: 'advertising',
    categoryLabel: 'Social Growth',
    description:
      'Strategic social campaigns built to expand brand visibility, build audience trust, and drive consistent traffic from your key social channels.',
    deliverables: [
      'Growth-focused campaign planning',
      'Audience engagement strategy',
      'Cross-platform visual alignment',
    ],
    iconName: 'share2',
  },
  {
    id: 'social-media-management',
    number: '07',
    title: 'Social Media Management',
    category: 'strategy',
    categoryLabel: 'Social Presence',
    description:
      'Consistent, cohesive day-to-day handling of your brand profiles so your business shows up professionally and reliably every week.',
    deliverables: [
      'Monthly content calendar & scheduling',
      'Visual grid consistency & copywriting',
      'Profile optimization & upkeep',
    ],
    iconName: 'calendarCheck',
  },
  {
    id: 'content-creation',
    number: '08',
    title: 'Content Creation',
    category: 'design',
    categoryLabel: 'Creative Studio',
    description:
      'Engaging branded visuals, carousel storytelling, and campaign-ready digital content crafted to educate, inspire, and convert your audience.',
    deliverables: [
      'Branded carousels & story sets',
      'Ad-ready graphic & motion briefs',
      'Consistent brand voice & messaging',
    ],
    iconName: 'clapperboard',
  },
  {
    id: 'brand-identity-design',
    number: '09',
    title: 'Brand Identity Design',
    category: 'design',
    categoryLabel: 'Design & Brand',
    description:
      'Distinctive logos, color palettes, typography systems, and brand guidelines that give startups and growing companies an unmistakable international presence.',
    deliverables: [
      'Primary & secondary logo suite',
      'Color & typography specification',
      'Brand style guide documentation',
    ],
    iconName: 'layers',
  },
  {
    id: 'marketing-campaign-optimization',
    number: '10',
    title: 'Marketing Campaign Optimization',
    category: 'advertising',
    categoryLabel: 'Performance',
    description:
      'Deep audits and iterative refinement of existing ad campaigns—improving click-through clarity, eliminating wasted spend, and sharpening conversion paths.',
    deliverables: [
      'Ad account & creative fatigue audit',
      'Budget reallocation recommendations',
      'Iterative creative & funnel testing',
    ],
    iconName: 'trendingUp',
  },
];
