export const BASE_URL = (import.meta.env?.BASE_URL ?? '/').replace(/\/?$/, '/');
const assetBase = `${BASE_URL}src/assets/images/`;

export const SITE_IMAGES = {
  heroWaterfront: `${assetBase}hero_luxury_waterfront_1797282621745.jpg`,
  luxuryInterior: `${assetBase}property_luxury_interior_1797282622318.jpg`,
  modernResidential: `${assetBase}property_modern_residential_1797282624144.jpg`,
  commercialAtrium: `${assetBase}property_commercial_atrium_1797282625184.jpg`,
  penthouseReel: `${assetBase}property_vertical_reel_1797282624722.jpg`,
  estateCourtyard: `${assetBase}luxury_estate_courtyard_1798497397852.jpg`,
  wilmingtonWaterfront: `${assetBase}wilmington_waterfront_1798508470066.jpg`,
} as const;

export const PRICING_SHEET_IMAGE = `${BASE_URL}assets/pricing-sheet-2027-no-bundles.png`;

export const BRAND_LOGO_IMAGE = `${BASE_URL}assets/aistudio/394651C9-80A4-4D86-A3AB-89A6232B021A_2f759ce1.png`;
export const BRAND_LOGO_FOOTER_DARK = `${BASE_URL}assets/logo-footer-dark.png`;
export const BRAND_LOGO_VIDEO = `${BASE_URL}assets/aistudio/authenticated_video_608f81b0a2a896735a516416df08afd6abfb8109d04cd75139f6ee5bd5474c27_a7b3faa1.mp4`;
export const VERTICAL_REEL_BACKDROP = `${BASE_URL}assets/vertical-reel-backdrop.jpg`;
export const HOME_HERO_PIER_IMAGE = `${assetBase}coastal_pier_hero_1798571257949.jpg`;
export const PORTFOLIO_THUMBS = {
  modernLiving: `${BASE_URL}assets/thumb-modern-living.jpg`,
  verticalReel: `${BASE_URL}assets/thumb-vertical-reel.jpg`,
  wilmingtonReel: `${BASE_URL}assets/thumb-wilmington-reel.jpg`,
  wilmingtonEstateReel: `${BASE_URL}assets/thumb-wilmington-estate-reel.jpg`,
} as const;

