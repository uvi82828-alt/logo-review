import { Color } from './types';

export const colors: Color[] = [
  {
    id: 'blue',
    name: 'Blue',
    nameEn: 'Blue',
    slug: 'blue',
    metaTitle: 'Blue Logo Design Examples & Inspiration | Logo Review',
    metaDescription: 'Browse logo designs featuring blue color palettes. Filter by industry to find relevant inspiration for brands conveying trust, stability, and professionalism.',
    h1: 'Blue Logo Design Examples',
    heroSubtitle: 'Explore logos featuring blue color schemes'
  },
  {
    id: 'red',
    name: 'Red',
    nameEn: 'Red',
    slug: 'red',
    metaTitle: 'Red Logo Design Examples & Inspiration | Logo Review',
    metaDescription: 'Browse logo designs featuring red color palettes. Filter by industry to find relevant inspiration for brands conveying energy, passion, and bold excitement.',
    h1: 'Red Logo Design Examples',
    heroSubtitle: 'Explore logos featuring red color schemes'
  },
  {
    id: 'green',
    name: 'Green',
    nameEn: 'Green',
    slug: 'green',
    metaTitle: 'Green Logo Design Examples & Inspiration | Logo Review',
    metaDescription: 'Browse logo designs featuring green color palettes. Filter by industry to find relevant inspiration for brands conveying growth, nature, and sustainability.',
    h1: 'Green Logo Design Examples',
    heroSubtitle: 'Explore logos featuring green color schemes'
  },
  {
    id: 'yellow',
    name: 'Yellow',
    nameEn: 'Yellow',
    slug: 'yellow',
    metaTitle: 'Yellow Logo Design Examples & Inspiration | Logo Review',
    metaDescription: 'Browse logo designs featuring yellow color palettes. Filter by industry to find relevant inspiration for brands conveying optimism, warmth, and creativity.',
    h1: 'Yellow Logo Design Examples',
    heroSubtitle: 'Explore logos featuring yellow color schemes'
  },
  {
    id: 'orange',
    name: 'Orange',
    nameEn: 'Orange',
    slug: 'orange',
    metaTitle: 'Orange Logo Design Examples & Inspiration | Logo Review',
    metaDescription: 'Browse logo designs featuring orange color palettes. Filter by industry to find relevant inspiration for brands conveying enthusiasm, energy, and friendliness.',
    h1: 'Orange Logo Design Examples',
    heroSubtitle: 'Explore logos featuring orange color schemes'
  },
  {
    id: 'purple',
    name: 'Purple',
    nameEn: 'Purple',
    slug: 'purple',
    metaTitle: 'Purple Logo Design Examples & Inspiration | Logo Review',
    metaDescription: 'Browse logo designs featuring purple color palettes. Filter by industry to find relevant inspiration for brands conveying creativity, luxury, and imagination.',
    h1: 'Purple Logo Design Examples',
    heroSubtitle: 'Explore logos featuring purple color schemes'
  },
  {
    id: 'pink',
    name: 'Pink',
    nameEn: 'Pink',
    slug: 'pink',
    metaTitle: 'Pink Logo Design Examples & Inspiration | Logo Review',
    metaDescription: 'Browse logo designs featuring pink color palettes. Filter by industry to find relevant inspiration for brands conveying playfulness, romance, and modern charm.',
    h1: 'Pink Logo Design Examples',
    heroSubtitle: 'Explore logos featuring pink color schemes'
  },
  {
    id: 'black',
    name: 'Black',
    nameEn: 'Black',
    slug: 'black',
    metaTitle: 'Black Logo Design Examples & Inspiration | Logo Review',
    metaDescription: 'Browse logo designs featuring black color palettes. Filter by industry to find relevant inspiration for brands conveying elegance, power, and sophistication.',
    h1: 'Black Logo Design Examples',
    heroSubtitle: 'Explore logos featuring black color schemes'
  },
  {
    id: 'brown',
    name: 'Brown',
    nameEn: 'Brown',
    slug: 'brown',
    metaTitle: 'Brown Logo Design Examples & Inspiration | Logo Review',
    metaDescription: 'Browse logo designs featuring brown color palettes. Filter by industry to find relevant inspiration for brands conveying warmth, reliability, and authenticity.',
    h1: 'Brown Logo Design Examples',
    heroSubtitle: 'Explore logos featuring brown color schemes'
  },
  {
    id: 'gold',
    name: 'Gold',
    nameEn: 'Gold',
    slug: 'gold',
    metaTitle: 'Gold Logo Design Examples & Inspiration | Logo Review',
    metaDescription: 'Browse logo designs featuring gold color palettes. Filter by industry to find relevant inspiration for brands conveying luxury, prestige, and premium quality.',
    h1: 'Gold Logo Design Examples',
    heroSubtitle: 'Explore logos featuring gold color schemes'
  },
  {
    id: 'gray',
    name: 'Gray',
    nameEn: 'Gray',
    slug: 'gray',
    metaTitle: 'Gray Logo Design Examples & Inspiration | Logo Review',
    metaDescription: 'Browse logo designs featuring gray color palettes. Filter by industry to find relevant inspiration for brands conveying balance, neutrality, and professionalism.',
    h1: 'Gray Logo Design Examples',
    heroSubtitle: 'Explore logos featuring gray color schemes'
  },
  {
    id: 'white',
    name: 'White',
    nameEn: 'White',
    slug: 'white',
    metaTitle: 'White Logo Design Examples & Inspiration | Logo Review',
    metaDescription: 'Browse logo designs featuring white color palettes. Filter by industry to find relevant inspiration for brands conveying purity, minimalism, and clean design.',
    h1: 'White Logo Design Examples',
    heroSubtitle: 'Explore logos featuring white color schemes'
  },
  {
    id: 'multi-color',
    name: 'Multi-color',
    nameEn: 'Multi-color',
    slug: 'multi-color',
    metaTitle: 'Multi-color Logo Design Examples & Inspiration | Logo Review',
    metaDescription: 'Browse logo designs featuring multi-color palettes. Filter by industry to find relevant inspiration for brands using vibrant, diverse color combinations.',
    h1: 'Multi-color Logo Design Examples',
    heroSubtitle: 'Explore logos featuring multi-color schemes'
  }
];

export function getColorBySlug(slug: string): Color | undefined {
  return colors.find(color => color.slug === slug);
}

export function getAllColorSlugs(): string[] {
  return colors.map(color => color.slug);
}
