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
    durationSec: 45,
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
    videoUrl: `${BASE_URL}assets/aistudio/HarborLine_45s_Clean_End_29e0be54.mp4`,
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
        startSec: 12,
        image: SITE_IMAGES.luxuryInterior,
        cameraNote: 'Kitchen, Living & Refined Details',
        motionVariant: 'pan',
      },
      {
        id: 'ch-3',
        label: 'Architecture at Dusk',
        startSec: 28,
        image: SITE_IMAGES.heroWaterfront,
        cameraNote: 'Twilight Exterior & Poolside Finale',
        motionVariant: 'pull',
      },
    ],
  },
  {
    id: 'harborline-property-reel',
    title: 'Your Listings, In Motion',
    location: 'Vertical Social Showcase',
    category: 'Short-Form Ads',
    durationSec: 35,
    aspectRatio: '9:16',
    deliverable: 'Vertical Reel · Social Media Cut',
    clientType: 'HarborLine Visuals',
    summary:
      'A 9:16 real estate editing showcase featuring interior walkthrough pacing, crisp property feature callouts, a day-to-dusk exterior transition, and a branded closing slate.',
    editingHighlights: [
      'Vertical 9:16 composition tailored for Reels, TikTok, and Shorts',
      'Dynamic room transitions with bed/bath and feature callouts',
      'Day-to-twilight exterior transformation with music sync',
    ],
    thumbnail: PORTFOLIO_THUMBS.verticalReel,
    videoUrl: `${BASE_URL}assets/aistudio/HarborLine_Modern_Blue_Greener_Grass_3c843535.mp4`,
    featured: true,
    chapters: [
      {
        id: 'ch-1',
        label: 'Exterior Hook & Living Space',
        startSec: 0,
        image: PORTFOLIO_THUMBS.verticalReel,
        cameraNote: '9:16 Vertical · First Impression Opening',
        motionVariant: 'zoom',
      },
      {
        id: 'ch-2',
        label: 'Bedrooms, Bath & Yard',
        startSec: 11,
        image: SITE_IMAGES.luxuryInterior,
        cameraNote: 'Room Highlights & Outdoor View',
        motionVariant: 'pan',
      },
      {
        id: 'ch-3',
        label: 'Day-to-Dusk Transformation',
        startSec: 25,
        image: SITE_IMAGES.heroWaterfront,
        cameraNote: 'Sunset-to-Twilight Finale',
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
];
