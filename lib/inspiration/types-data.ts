// Re-export all data for convenience
export { industries, getIndustryBySlug, getAllIndustrySlugs } from './industries';
export { styles, getStyleBySlug, getAllStyleSlugs } from './styles';
export { colors, getColorBySlug, getAllColorSlugs } from './colors';
export {
  allCases,
  getCasesByIndustry,
  getCasesByStyle,
  getCasesByColor,
  getCaseBySlug,
  getRelatedCases,
} from './cases';
export type { Industry, Style, Color, LogoCase } from './types';
