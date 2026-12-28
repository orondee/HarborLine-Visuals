import { SITE_IMAGES } from './assets';
import type { DetailedServiceItem, ServicePreviewItem } from '../types/site';

export const HOME_SERVICE_PREVIEWS: ServicePreviewItem[] = [
  {
    id: 'real-estate-video-editing',
    index: '01',
    title: 'Real Estate Video Editing',
    projectTypeValue: 'Luxury Real Estate Video Editing',
    shortDescription:
      'Refined property walkthrough edits crafted from phone clips, listing photos, or camera footage to showcase scale, flow, and timeless appeal.',
    features: [
      'Cinematic property walkthroughs',
      'Professional transitions',
      'Color correction and grading',
      'Music synchronization',
    ],
    image: SITE_IMAGES.luxuryInterior,
    imageAlt: 'Sunlit double-height modern luxury residence living room prepared for video walkthrough',
  },
  {
    id: 'social-media-content',
    index: '02',
    title: 'Social Media Content',
    projectTypeValue: 'Social Media Property Reels',
    shortDescription:
      'Vertical short-form edits turned from phone videos, photos, or walkthrough clips for strong retention and an elevated brand look.',
    features: [
      'Instagram Reels',
      'TikTok property videos',
      'YouTube Shorts',
      'Short-form promotional content',
    ],
    image: SITE_IMAGES.penthouseReel,
    imageAlt: 'Luxury penthouse terrace overlooking a coastal harbor skyline at twilight',
  },
  {
    id: 'custom-video-projects',
    index: '03',
    title: 'Custom Video Projects',
    projectTypeValue: 'Custom Editing Packages',
    shortDescription:
      'Tailored post-production for signature estates, photo-to-video showcases, brokerage campaigns, and ongoing editing partnerships.',
    features: [
      'Luxury property showcases',
      'Promotional videos',
      'Custom editing requests',
      'Personalized video packages',
    ],
    image: SITE_IMAGES.estateCourtyard,
    imageAlt: 'Luxury coastal limestone residence courtyard and infinity pool illuminated at twilight',
  },
];

export const DETAILED_SERVICES: DetailedServiceItem[] = [
  {
    id: 'standard-walkthrough',
    index: '01',
    title: 'Standard Property Walkthrough Editing',
    subtitle: 'Clean, architectural listing films ready for MLS and brokerage portals',
    description:
      'Designed for residential agents, property photographers, and production teams who need dependable, refined walkthrough edits on every listing. We assemble your phone clips, listing photos, gimbal, tripod, or aerial footage into a fluid architectural story with balanced exposure, true-to-life white balance, and seamless pacing.',
    deliverables: [
      'Structured room-to-room narrative flow and clip curation',
      'Photo motion integration, exposure balancing, color correction, and lens cleanup',
      'Optical stabilization and clean, non-distracting transitions',
      'Licensed background music synchronized to scene changes',
      'Branded and unbranded MLS-ready 4K / 1080p master exports',
    ],
    idealFor: 'Residential real estate agents, listing photographers, and local media teams.',
    turnaroundNote: 'Dependable turnaround schedules tailored to your listing launch calendar.',
    image: SITE_IMAGES.modernResidential,
    imageAlt: 'Contemporary limestone residence captured by aerial drone at golden dusk',
    projectTypeValue: 'Standard Property Walkthrough Editing',
  },
  {
    id: 'luxury-real-estate',
    index: '02',
    title: 'Luxury Real Estate Video Editing',
    subtitle: 'Bespoke architectural cinema for premier estates and waterfront properties',
    description:
      'High-value properties demand unhurried, deliberate storytelling. Our editors craft signature listing films from phone HDR/ProRes, high-resolution photos, or raw LOG and multi-camera cinema footage—combining precision color grading, subtle speed ramping, custom architectural typography, and layered sound design.',
    deliverables: [
      'Dedicated color grading pipeline for phone HDR/ProRes, photos, and LOG/RAW files',
      'Multi-source matching across phones, cameras, drones, and FPV',
      'Layered sound design including subtle ambient foley and mastered score',
      'Minimalist bespoke opening titles and architectural lower-thirds',
      'Direct editorial revision round with frame-accurate review links',
    ],
    idealFor: 'Luxury estate specialists, prestige brokerages, and architectural filmmakers.',
    turnaroundNote: 'Custom post-production timeline scoped to footage volume and deliverables.',
    image: SITE_IMAGES.heroWaterfront,
    imageAlt: 'Waterfront luxury glass estate illuminated at twilight overlooking calm harbor water',
    projectTypeValue: 'Luxury Real Estate Video Editing',
  },
  {
    id: 'social-media-reels',
    index: '03',
    title: 'Social Media Property Reels',
    subtitle: 'Vertical 9:16 edits crafted for Instagram Reels, TikTok, and YouTube Shorts',
    description:
      'Turn vertical phone clips, listing photos, or horizontal walkthrough footage into sharp, scroll-stopping short-form videos without loud templates. We design clean hooks, rhythmic beat-matched cuts, and refined on-screen typography framed inside social safe zones so every listing looks unmistakably premium on mobile.',
    deliverables: [
      'Native 9:16 reframing from phone, photo, or widescreen camera footage',
      'High-retention 2-second visual opening hooks and precision speed ramps',
      'Clean architectural captions, property specs, and agent branding',
      'Audio mixing for trending or licensed instrumental tracks',
      'Optional companion cutdowns pulled from your main walkthrough footage',
    ],
    idealFor: 'Modern real estate agents, personal brands, and social-first property marketers.',
    turnaroundNote: 'Fast, repeatable delivery built for active weekly listing calendars.',
    image: SITE_IMAGES.penthouseReel,
    imageAlt: 'Harbor penthouse terrace with glowing fire feature framed for vertical social video',
    projectTypeValue: 'Social Media Property Reels',
  },
  {
    id: 'promotional-property',
    index: '04',
    title: 'Promotional Property Videos',
    subtitle: 'Brand films, commercial leasing showcases, and new-development launches',
    description:
      'Position commercial assets, architectural developments, or real estate teams with persuasive promotional films. We blend listing photos, phone or camera footage, lifestyle b-roll, agent or developer interviews, and clean motion graphics into a clear visual pitch designed to win listings and close buyers.',
    deliverables: [
      'Story-driven assembly integrating interviews, voiceovers, and property b-roll',
      'Clean motion graphics for site plans, neighborhood highlights, and specs',
      'Dialogue cleanup, noise reduction, and broadcast-level audio mixing',
      'Consistent brand typography, color palette, and brokerage end-cards',
      'Multi-format exports for web hero headers, presentations, and paid media',
    ],
    idealFor: 'Commercial leasing groups, real estate developers, and brokerage leadership.',
    turnaroundNote: 'Milestone-based schedule aligned with campaign launch dates.',
    image: SITE_IMAGES.commercialAtrium,
    imageAlt: 'Modern commercial glass office tower plaza and illuminated lobby atrium at twilight',
    projectTypeValue: 'Promotional Property Videos',
  },
  {
    id: 'custom-packages',
    index: '05',
    title: 'Custom Editing Packages',
    subtitle: 'Dedicated ongoing post-production for high-volume studios and brokerages',
    description:
      'If you shoot multiple properties each week or require tailored deliverables across horizontal walkthroughs, vertical reels, and teaser cuts, we build a custom editing partnership around your exact LUTs, pacing preferences, music library, and delivery workflow.',
    deliverables: [
      'Dedicated editing workflow matched to your studio style guide',
      'Combined walkthrough, photo-highlight, drone-only, and social reel bundle exports',
      'Streamlined cloud transfer intake and organized master archives',
      'Priority queue scheduling for recurring monthly volume',
      'Transparent custom quote structured around your exact project scope',
    ],
    idealFor: 'Real estate media agencies, high-volume videographers, and multi-agent teams.',
    turnaroundNote: 'Flexible monthly or per-project arrangements quoted to your volume.',
    image: SITE_IMAGES.estateCourtyard,
    imageAlt: 'Coastal modern estate pavilion and reflecting infinity pool at blue hour',
    projectTypeValue: 'Custom Editing Packages',
  },
];

export const WHY_CHOOSE_BENEFITS = [
  {
    number: '01',
    title: 'Attention to Detail',
    description:
      'Every photo and video clip is carefully edited to showcase the property—from balanced highlights in sunlit windows to smooth camera rhythm and clean vertical lines.',
  },
  {
    number: '02',
    title: 'Professional Quality',
    description:
      'Cinematic editing that enhances the presentation of every listing, pairing refined color grading with intentional pacing and sound design.',
  },
  {
    number: '03',
    title: 'Reliable Delivery',
    description:
      'Consistent communication and dependable turnaround times so agents, photographers, and videographers launch listings on schedule without stress.',
  },
  {
    number: '04',
    title: 'Client-Focused',
    description:
      'Editing tailored to each client’s vision and branding, aligning fonts, color mood, music selection, and deliverables with your market.',
  },
] as const;

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Share Your Photos & Footage',
    description:
      'Send your listing photos, phone video clips, or camera and drone files via cloud link (iCloud, Drive, Dropbox, or WeTransfer) along with any property highlights or brand preferences.',
  },
  {
    step: '02',
    title: 'Precision Edit & Color Grade',
    description:
      'Our editors curate the strongest angles, synchronize music and transitions, and apply a clean, architectural color grade.',
  },
  {
    step: '03',
    title: 'Review & Final Master Delivery',
    description:
      'Review your cut with simple feedback notes and receive polished, ready-to-publish exports across every required format.',
  },
] as const;

export const PRICING_SPECIAL = {
  label: 'First-Time Customer Special',
  price: '$60',
  subtitle: 'Your first reel',
  projectTypeValue: 'First-Time Customer Special ($60)',
} as const;

export const PRICING_INDIVIDUAL_SERVICES = [
  {
    name: 'Standard 30-second reel',
    price: '$80',
    projectTypeValue: 'Standard 30-second reel ($80)',
  },
  {
    name: 'Branded and unbranded versions',
    price: '$90',
    projectTypeValue: 'Branded and unbranded versions ($90)',
  },
  {
    name: 'Luxury coastal property reel',
    price: '$120',
    projectTypeValue: 'Luxury coastal property reel ($120)',
  },
  {
    name: 'Day-to-night transformation',
    price: '+$25',
    projectTypeValue: 'Day-to-night transformation (+$25 add-on)',
  },
] as const;

export const PRICING_BUNDLES = [
  {
    id: 'bundle-3',
    name: '3-Reel Bundle',
    price: '$220',
    savings: 'Save $20 vs. individual standard reels',
    featured: false,
    projectTypeValue: '3-Reel Bundle ($220)',
  },
  {
    id: 'bundle-5',
    name: '5-Reel Bundle',
    price: '$350',
    savings: 'Save $50 vs. individual standard reels',
    featured: true,
    projectTypeValue: '5-Reel Bundle ($350)',
  },
] as const;

export const PROJECT_TYPE_OPTIONS = [
  'First-Time Customer Special ($60)',
  'Standard 30-second reel ($80)',
  'Branded and unbranded versions ($90)',
  'Luxury coastal property reel ($120)',
  'Day-to-night transformation (+$25 add-on)',
  '3-Reel Bundle ($220)',
  '5-Reel Bundle ($350)',
  'Standard Property Walkthrough Editing',
  'Luxury Real Estate Video Editing',
  'Social Media Property Reels',
  'Promotional Property Videos',
  'Custom Editing Packages',
  'General / Multi-Listing Partnership',
] as const;
