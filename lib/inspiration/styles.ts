import { Style } from './types';

export const styles: Style[] = [
  {
    id: 'minimalist',
    name: 'Minimalist',
    nameEn: 'Minimalist',
    slug: 'minimalist',
    metaTitle: 'Minimalist Logo Design Examples & Inspiration | Logo Review',
    metaDescription: 'Browse logo designs featuring minimalist aesthetics. Filter by industry to find relevant inspiration for your clean, modern brand identity and design approach.',
    h1: 'Minimalist Logo Design Examples',
    heroSubtitle: 'Explore logos featuring minimalist design aesthetics'
  },
  {
    id: 'modern',
    name: 'Modern',
    nameEn: 'Modern',
    slug: 'modern',
    metaTitle: 'Modern Logo Design Examples & Inspiration | Logo Review',
    metaDescription: 'Browse logo designs featuring modern aesthetics. Filter by industry to find relevant inspiration for your contemporary brand identity design.',
    h1: 'Modern Logo Design Examples',
    heroSubtitle: 'Explore logos featuring modern design aesthetics'
  },
  {
    id: 'vintage',
    name: 'Vintage',
    nameEn: 'Vintage',
    slug: 'vintage',
    metaTitle: 'Vintage Logo Design Examples & Inspiration | Logo Review',
    metaDescription: 'Browse logo designs featuring vintage aesthetics. Filter by industry to find relevant inspiration for your retro brand identity and classic design approach.',
    h1: 'Vintage Logo Design Examples',
    heroSubtitle: 'Explore logos featuring vintage design aesthetics'
  },
  {
    id: 'luxury',
    name: 'Luxury',
    nameEn: 'Luxury',
    slug: 'luxury',
    metaTitle: 'Luxury Logo Design Examples & Inspiration | Logo Review',
    metaDescription: 'Browse logo designs featuring luxury aesthetics. Filter by industry to find relevant inspiration for your premium brand identity design approach.',
    h1: 'Luxury Logo Design Examples',
    heroSubtitle: 'Explore logos featuring luxury design aesthetics'
  },
  {
    id: 'playful',
    name: 'Playful',
    nameEn: 'Playful',
    slug: 'playful',
    metaTitle: 'Playful Logo Design Examples & Inspiration | Logo Review',
    metaDescription: 'Browse logo designs featuring playful aesthetics. Filter by industry to find relevant inspiration for your fun brand identity and creative design style.',
    h1: 'Playful Logo Design Examples',
    heroSubtitle: 'Explore logos featuring playful design aesthetics'
  },
  {
    id: 'geometric',
    name: 'Geometric',
    nameEn: 'Geometric',
    slug: 'geometric',
    metaTitle: 'Geometric Logo Design Examples & Inspiration | Logo Review',
    metaDescription: 'Browse logo designs featuring geometric aesthetics. Filter by industry to find relevant inspiration for structured brand identity and precise design.',
    h1: 'Geometric Logo Design Examples',
    heroSubtitle: 'Explore logos featuring geometric design aesthetics'
  },
  {
    id: 'hand-drawn',
    name: 'Hand-drawn',
    nameEn: 'Hand-drawn',
    slug: 'hand-drawn',
    metaTitle: 'Hand-drawn Logo Design Examples & Inspiration | Logo Review',
    metaDescription: 'Browse logo designs featuring hand-drawn aesthetics. Filter by industry to find relevant inspiration for artisanal brand identity and authentic style.',
    h1: 'Hand-drawn Logo Design Examples',
    heroSubtitle: 'Explore logos featuring hand-drawn design aesthetics'
  },
  {
    id: 'gradient',
    name: 'Gradient',
    nameEn: 'Gradient',
    slug: 'gradient',
    metaTitle: 'Gradient Logo Design Examples & Inspiration | Logo Review',
    metaDescription: 'Browse logo designs featuring gradient aesthetics. Filter by industry to find relevant inspiration for dynamic brand identity and modern color design.',
    h1: 'Gradient Logo Design Examples',
    heroSubtitle: 'Explore logos featuring gradient design aesthetics'
  },
  {
    id: 'dynamic',
    name: 'Dynamic',
    nameEn: 'Dynamic',
    slug: 'dynamic',
    metaTitle: 'Dynamic Logo Design Examples & Inspiration | Logo Review',
    metaDescription: 'Browse dynamic logo design examples that use motion, directional cues, energetic typography, and active visual systems for memorable brand identity design.',
    h1: 'Dynamic Logo Design Examples',
    heroSubtitle: 'Explore logos that communicate motion, energy, speed, and directional brand movement'
  }
];

export function getStyleBySlug(slug: string): Style | undefined {
  return styles.find(style => style.slug === slug);
}

export function getAllStyleSlugs(): string[] {
  return styles.map(style => style.slug);
}
