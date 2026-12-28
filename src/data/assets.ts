export const BASE_URL = (import.meta.env?.BASE_URL ?? '/').replace(/\/?$/, '/');
const assetBase = `${BASE_URL}src/assets/images/`;

export const SITE_IMAGES = {
  heroWaterfront: `${assetBase}hero_luxury_waterfront_1797282621745.jpg`,
  luxuryInterior: `${assetBase}property_luxury_interior_1797282622318.jpg`,
  modernResidential: `${assetBase}property_modern_residential_1797282624144.jpg`,
  commercialAtrium: `${assetBase}property_commercial_atrium_1797282625184.jpg`,
  penthouseReel: `${assetBase}property_vertical_reel_1797282624722.jpg`,
  estateCourtyard: `${assetBase}luxury_estate_courtyard_1798497397852.jpg`,
} as const;

export const PRICING_SHEET_IMAGE = `${BASE_URL}assets/aistudio/IMG_7743_6a4a1f04.PNG`;
