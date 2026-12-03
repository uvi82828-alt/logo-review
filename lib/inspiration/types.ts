// Logo Inspiration Types

export interface ColorPalette {
  color: string;
  name: string;
}

export interface FontRecommendation {
  primary: string;
  secondary?: string;
  reason: string;
}

export interface LogoCase {
  id: string;
  brandName: string;
  industry: string;
  styles: string[];
  colors: string[];
  imageUrl: string;
  designConcept: string;
  styleAnalysis: string;
  colorPalette: ColorPalette[];
  fontRecommendation: FontRecommendation;
  industryAnalysis: string;
  sourceUrl?: string;
  publishedAt: string;
}

export interface Industry {
  id: string;
  name: string;
  nameEn: string;
  slug: string;
  description: string;
  seoContent: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
}

export interface Style {
  id: string;
  name: string;
  nameEn: string;
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroSubtitle: string;
}

export interface Color {
  id: string;
  name: string;
  nameEn: string;
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroSubtitle: string;
}
