import { BASE_URL, PORTFOLIO_THUMBS, SITE_IMAGES } from './assets';
import type { PortfolioCategory, PortfolioProject } from '../types/site';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Modern Residential',
  'Waterfront',
  'Short-Form Ads',
];

/**
 * Structured portfolio catalog.
 * To add real client video projects later, append an item here and populate `videoUrl`
 * with a direct MP4/WebM stream URL. Projects without `videoUrl` automatically run
 * the interactive studio showreel preview player with chapter scrubbing and color-grade comparison.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'modern-living-showcase',
    title: 'Modern Living Showcase',
    location: 'Residential Feature',
    category: 'Modern Residential',
    durationSec: 30,
    aspectRatio: '16:9',
    deliverable: 'Modern Property Showcase',
    clientType: 'HarborLine Visuals',
    summary:
      'A crisp widescreen property showcase highlighting light-filled interiors, clean contemporary kitchen lines, architectural dusk exteriors, and evening outdoor living.',
    editingHighlights: [
      'Clean architectural pacing with refined lower-third titles',
      'Balanced daylight interiors transitioning into dusk and pool scenes',
      'Synchronized soundtrack with branded HarborLine Visuals end slate',
    ],
    thumbnail: PORTFOLIO_THUMBS.modernLiving,
    videoUrl: `${BASE_URL}assets/modern-living-30s.mp4`,
    featured: true,
    chapters: [
      {
        id: 'ch-1',
        label: 'Modern Living Exterior',
        startSec: 0,
        image: SITE_IMAGES.modernResidential,
        cameraNote: 'Exterior Opening · Modern Residential',
        motionVariant: 'zoom',
      },
      {
        id: 'ch-2',
        label: 'Interiors & Finishes',
        startSec: 8,
        image: SITE_IMAGES.luxuryInterior,
        cameraNote: 'Kitchen, Living & Refined Details',
        motionVariant: 'pan',
      },
      {
        id: 'ch-3',
        label: 'Architecture at Dusk',
        startSec: 19,
        image: SITE_IMAGES.heroWaterfront,
        cameraNote: 'Twilight Exterior & Poolside Finale',
        motionVariant: 'pull',
      },
    ],
  },
  {
    id: 'harborline-property-reel',
    title: 'Wilmington Just Listed Reel',
    location: 'Wilmington, NC',
    category: 'Short-Form Ads',
    durationSec: 20,
    aspectRatio: '9:16',
    deliverable: 'Vertical Reel · Social Media Cut',
    clientType: 'HarborLine Visuals',
    summary:
      'A crisp 20-second vertical property reel for a Wilmington, NC listing featuring upbeat music-synced room transitions, branded callout banners, and a closing slate.',
    editingHighlights: [
      'Vertical 9:16 composition tailored for Reels, TikTok, and Shorts',
      'Beat-synced interior transitions with branded navy & gold callouts',
      'Transparent HarborLine watermark with custom closing call-to-action slate',
    ],
    thumbnail: PORTFOLIO_THUMBS.wilmingtonReel,
    videoUrl: `${BASE_URL}assets/aistudio/689e9283-5864-4c0c-a618-a73632797da4_5a9685c3.mp4`,
    featured: true,
    chapters: [
      {
        id: 'ch-1',
        label: 'Living & Bedroom Hook',
        startSec: 0,
        image: PORTFOLIO_THUMBS.wilmingtonReel,
        cameraNote: '9:16 Vertical · Just Listed Opening',
        motionVariant: 'zoom',
      },
      {
        id: 'ch-2',
        label: 'Baths & Hallway Flow',
        startSec: 5,
        image: PORTFOLIO_THUMBS.wilmingtonReel,
        cameraNote: 'Upbeat Room Transitions',
        motionVariant: 'pan',
      },
      {
        id: 'ch-3',
        label: 'Dining & Branded Finale',
        startSec: 12,
        image: PORTFOLIO_THUMBS.wilmingtonReel,
        cameraNote: 'Closing Slate & CTA',
        motionVariant: 'pull',
      },
    ],
  },
  {
    id: 'bayview-bluff-estate',
    title: 'The Bayview Bluff Estate',
    location: 'Wilmington, NC',
    category: 'Waterfront',
    durationSec: 40,
    aspectRatio: '16:9',
    deliverable: '40s Coastal Twilight Feature',
    clientType: 'Luxury Brokerage Listing',
    summary:
      'A 40-second Intracoastal Waterway showcase in Wilmington, NC featuring live-oak grounds, a private timber boat dock, wide covered porches, and warm blue-hour marsh reflections.',
    editingHighlights: [
      'Balanced sunset-to-blue-hour exterior & warm porch light color grade',
      'Smooth coastal pacing highlighting bulkhead, dock, and marsh views',
      'Clean architectural lower-thirds synced to a restrained instrumental score',
    ],
    thumbnail: SITE_IMAGES.wilmingtonWaterfront,
    chapters: [
      {
        id: 'ch-1',
        label: 'Intracoastal Dock Approach',
        startSec: 0,
        image: SITE_IMAGES.wilmingtonWaterfront,
        cameraNote: 'Wilmington, NC · Waterway & Live Oak Reveal',
        motionVariant: 'zoom',
      },
      {
        id: 'ch-2',
        label: 'Porches & Coastal Living',
        startSec: 14,
        image: SITE_IMAGES.luxuryInterior,
        cameraNote: 'Bright Interior Match · Seamless Flow',
        motionVariant: 'pan',
      },
      {
        id: 'ch-3',
        label: 'Marsh & Twilight Finale',
        startSec: 28,
        image: SITE_IMAGES.wilmingtonWaterfront,
        cameraNote: 'Golden Sunset · Private Dock Reflection',
        motionVariant: 'pull',
      },
    ],
  },
  {
    id: 'wilmington-property-tour-reel',
    title: 'Wilmington 4-Bed Feature Reel',
    location: 'Wilmington, NC',
    category: 'Short-Form Ads',
    durationSec: 27,
    aspectRatio: '9:16',
    deliverable: 'Vertical Reel · Property Tour',
    clientType: 'HarborLine Visuals',
    summary:
      'A 27-second vertical listing tour in Wilmington, NC featuring animated room-by-room callouts for 4 beds, 3 baths, and 2,450 sq ft, a backyard deck reveal, and a $349,000 closing slate.',
    editingHighlights: [
      '9:16 vertical edit built for Reels, TikTok, and Shorts',
      'Animated spec callouts highlighting beds, baths, square footage, and price',
      'Branded HarborLine Visuals closing slate with tour call-to-action',
    ],
    thumbnail: PORTFOLIO_THUMBS.wilmingtonEstateReel,
    videoUrl: `${BASE_URL}assets/aistudio/a38ebb9d-8cad-4bb3-9dcf-5ae775547054_960869da.mp4`,
    chapters: [
      {
        id: 'ch-1',
        label: 'Exterior & Living Hook',
        startSec: 0,
        image: PORTFOLIO_THUMBS.wilmingtonEstateReel,
        cameraNote: '9:16 Vertical · Just Listed Opening',
        motionVariant: 'zoom',
      },
      {
        id: 'ch-2',
        label: 'Beds, Baths & Kitchen',
        startSec: 6,
        image: PORTFOLIO_THUMBS.wilmingtonEstateReel,
        cameraNote: 'Animated Spec Pills & Room Flow',
        motionVariant: 'pan',
      },
      {
        id: 'ch-3',
        label: 'Deck & Closing Slate',
        startSec: 18,
        image: PORTFOLIO_THUMBS.wilmingtonEstateReel,
        cameraNote: 'Private Outdoor Yard & Price Card',
        motionVariant: 'pull',
      },
    ],
  },
];
