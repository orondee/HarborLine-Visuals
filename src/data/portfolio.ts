import { BASE_URL, SITE_IMAGES } from './assets';
import type { PortfolioCategory, PortfolioProject } from '../types/site';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Luxury Walkthroughs',
  'Modern Residential',
  'Waterfront',
  'Commercial',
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
    thumbnail: SITE_IMAGES.modernResidential,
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
    thumbnail: SITE_IMAGES.penthouseReel,
    videoUrl: `${BASE_URL}assets/aistudio/HarborLine_Modern_Blue_Greener_Grass_3c843535.mp4`,
    featured: true,
    chapters: [
      {
        id: 'ch-1',
        label: 'Exterior Hook & Living Space',
        startSec: 0,
        image: SITE_IMAGES.penthouseReel,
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
    location: 'Newport Coast, CA',
    category: 'Waterfront',
    durationSec: 128,
    aspectRatio: '16:9',
    deliverable: '4K Twilight Feature Film',
    clientType: 'Luxury Brokerage Listing',
    summary:
      'An architectural waterfront walkthrough cut from 6K drone and gimbal footage, balancing blue-hour exterior reflections with warm interior lighting and restrained ambient scoring.',
    editingHighlights: [
      'Balanced blue-hour exterior & tungsten interior color grade',
      'Optical gimbal stabilization and speed-ramped aerial reveals',
      'Custom architectural title cards and sound-designed transitions',
    ],
    thumbnail: SITE_IMAGES.heroWaterfront,
    chapters: [
      {
        id: 'ch-1',
        label: 'Harbor Aerial Approach',
        startSec: 0,
        image: SITE_IMAGES.heroWaterfront,
        cameraNote: '6K Drone · Slow Gimbal Push-In',
        motionVariant: 'zoom',
      },
      {
        id: 'ch-2',
        label: 'Great Room & Travertine Hearth',
        startSec: 36,
        image: SITE_IMAGES.luxuryInterior,
        cameraNote: '24mm Steadicam · Natural Daylight Match',
        motionVariant: 'pan',
      },
      {
        id: 'ch-3',
        label: 'Terrace & Dusk Horizon',
        startSec: 84,
        image: SITE_IMAGES.penthouseReel,
        cameraNote: '35mm Anamorphic · Warm Firelight Accent',
        motionVariant: 'pull',
      },
    ],
  },
  {
    id: 'cypress-pavilion-residence',
    title: 'Cypress Pavilion Residence',
    location: 'Montecito, CA',
    category: 'Luxury Walkthroughs',
    durationSec: 144,
    aspectRatio: '16:9',
    deliverable: '4K Architectural Walkthrough',
    clientType: 'Real Estate Videographer',
    summary:
      'A calm, gallery-paced walkthrough highlighting double-height steel casement windows, travertine millwork, and seamless indoor-outdoor flow.',
    editingHighlights: [
      'Highlight roll-off preservation across sunlit glass walls',
      'Beat-matched pacing with orchestral piano stems',
      'Clean architectural line straightening and micro-jitter removal',
    ],
    thumbnail: SITE_IMAGES.luxuryInterior,
    chapters: [
      {
        id: 'ch-1',
        label: 'Double-Height Living Pavilion',
        startSec: 0,
        image: SITE_IMAGES.luxuryInterior,
        cameraNote: '24mm Gimbal · Wide Reveal',
        motionVariant: 'pan',
      },
      {
        id: 'ch-2',
        label: 'Limestone Courtyard & Approach',
        startSec: 52,
        image: SITE_IMAGES.modernResidential,
        cameraNote: 'Aerial Orbit · Golden Hour',
        motionVariant: 'pull',
      },
      {
        id: 'ch-3',
        label: 'Twilight Poolside Finale',
        startSec: 102,
        image: SITE_IMAGES.heroWaterfront,
        cameraNote: 'Slow Pull-Back · Dusk Exposure Blend',
        motionVariant: 'zoom',
      },
    ],
  },
  {
    id: 'meridian-tower-atrium',
    title: 'Meridian Tower & Plaza',
    location: 'Seattle, WA',
    category: 'Commercial',
    durationSec: 112,
    aspectRatio: '16:9',
    deliverable: 'Commercial Leasing Film',
    clientType: 'Commercial Property Group',
    summary:
      'Prestige Class-A commercial leasing video showcasing architectural glass geometry, grand arrival atrium, and evening urban context for institutional tenants.',
    editingHighlights: [
      'Executive motion graphics and clean spatial callouts',
      'Perspective-corrected exterior architectural sweeps',
      'Mixed voiceover mastering with restrained modern score',
    ],
    thumbnail: SITE_IMAGES.commercialAtrium,
    chapters: [
      {
        id: 'ch-1',
        label: 'Evening Plaza & Glass Facade',
        startSec: 0,
        image: SITE_IMAGES.commercialAtrium,
        cameraNote: 'Wide Tilt-Up · Architectural Steel & Glass',
        motionVariant: 'zoom',
      },
      {
        id: 'ch-2',
        label: 'Skyline Terrace Context',
        startSec: 44,
        image: SITE_IMAGES.penthouseReel,
        cameraNote: 'Harbor Overview · Dusk Grade',
        motionVariant: 'pan',
      },
      {
        id: 'ch-3',
        label: 'Twilight Pool & Pavilion Cut',
        startSec: 80,
        image: SITE_IMAGES.estateCourtyard,
        cameraNote: 'Final Master · Twilight Exterior Finish',
        motionVariant: 'pull',
      },
    ],
  },
];
