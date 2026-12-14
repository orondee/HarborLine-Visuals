import { SITE_IMAGES } from './assets';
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
    featured: true,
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
    featured: true,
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
    id: 'solstice-ridge-modern',
    title: 'Solstice Ridge Modern',
    location: 'Malibu, CA',
    category: 'Modern Residential',
    durationSec: 96,
    aspectRatio: '16:9',
    deliverable: '4K Listing Walkthrough + Aerial Cut',
    clientType: 'Architectural Photography Studio',
    summary:
      'Crisp daylight-to-dusk residential listing edit built around limestone geometry, sculpted olive courtyards, and coastal canyon sightlines.',
    editingHighlights: [
      'Seamless drone-to-interior match cuts',
      'Consistent cedar and limestone color fidelity across 3 cameras',
      'MLS-compliant branded and unbranded master exports',
    ],
    thumbnail: SITE_IMAGES.modernResidential,
    chapters: [
      {
        id: 'ch-1',
        label: 'Ridge Drone Elevation',
        startSec: 0,
        image: SITE_IMAGES.modernResidential,
        cameraNote: 'Drone 4K60 · Descending Orbit',
        motionVariant: 'zoom',
      },
      {
        id: 'ch-2',
        label: 'Main Living Gallery',
        startSec: 34,
        image: SITE_IMAGES.luxuryInterior,
        cameraNote: 'Gimbal Tracking · Soft Shadow Lift',
        motionVariant: 'pan',
      },
      {
        id: 'ch-3',
        label: 'Evening Courtyard Reflection',
        startSec: 68,
        image: SITE_IMAGES.heroWaterfront,
        cameraNote: 'Twilight Cut · Subtle Ambient Audio',
        motionVariant: 'pull',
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
        label: 'Color & Finishing Suite Cut',
        startSec: 80,
        image: SITE_IMAGES.studioGrading,
        cameraNote: 'Final Master · 16:9 Broadcast Rec.709',
        motionVariant: 'pull',
      },
    ],
  },
  {
    id: 'harbor-penthouse-reel',
    title: 'Harbor Skyline Penthouse',
    location: 'San Diego, CA',
    category: 'Short-Form Ads',
    durationSec: 45,
    aspectRatio: '9:16',
    deliverable: 'Vertical Reel · Instagram & TikTok',
    clientType: 'Luxury Real Estate Agent',
    summary:
      'High-retention 9:16 social campaign engineered to stop scrolls in the first two seconds while preserving luxury restraint and refined typography.',
    editingHighlights: [
      'First-2-second architectural hook and precision speed ramps',
      'Vertical 9:16 reframing with safe-zone title placement',
      'Synchronized percussive cuts for Reels, TikTok & Shorts',
    ],
    thumbnail: SITE_IMAGES.penthouseReel,
    chapters: [
      {
        id: 'ch-1',
        label: '00:00 — Harbor Firepit Hook',
        startSec: 0,
        image: SITE_IMAGES.penthouseReel,
        cameraNote: '9:16 Vertical Reframe · High-Retention Open',
        motionVariant: 'zoom',
      },
      {
        id: 'ch-2',
        label: '00:15 — Interior Architectural Reveal',
        startSec: 15,
        image: SITE_IMAGES.luxuryInterior,
        cameraNote: 'Speed-Ramped Transition · Beat Sync',
        motionVariant: 'pan',
      },
      {
        id: 'ch-3',
        label: '00:30 — Waterfront Signature Close',
        startSec: 30,
        image: SITE_IMAGES.heroWaterfront,
        cameraNote: 'End Slate · Agent Brand Lockup',
        motionVariant: 'pull',
      },
    ],
  },
];
