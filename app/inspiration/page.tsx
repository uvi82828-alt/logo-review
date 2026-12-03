import { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { industries } from '@/lib/inspiration/industries';
import { styles } from '@/lib/inspiration/styles';
import { colors } from '@/lib/inspiration/colors';
import { getCasesByColor, getCasesByIndustry } from '@/lib/inspiration/cases';

export const metadata: Metadata = {
  title: 'Logo Design Inspiration Gallery | Curated Collection',
  description: 'Explore curated logo design inspiration across 10 industries, 8 styles, and 10 color palettes. Expert logo analysis and design insights for modern brands.',
  keywords: ['logo design inspiration', 'logo gallery', 'brand logo examples', 'logo design ideas', 'industry logo designs'],
  alternates: { canonical: 'https://logoreview.org/inspiration' },
  openGraph: {
    title: 'Logo Design Inspiration Gallery | Logo Review',
    description: 'Explore curated logo design inspiration across 10 industries, 8 styles, and 10 color palettes.',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Logo Review - Expert Logo Analysis Tool',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Logo Design Inspiration Gallery | Logo Review',
    description: 'Explore curated logo design inspiration across 10 industries, 8 styles, and 10 color palettes.',
    images: ['/og-image.png'],
  },
};

export default function InspirationPage() {
  // Get the case count for each industry
  const industriesWithCount = industries.map(industry => ({
    ...industry,
    count: getCasesByIndustry(industry.slug).length,
  }));
  const colorsWithRepresentativeHex = colors.map(color => {
    const representativeHex = getCasesByColor(color.slug)
      .flatMap(logoCase => logoCase.colorPalette)
      .map(palette => palette.color)
      .find(value => /^#[\da-f]{3}(?:[\da-f]{3})?$/i.test(value));

    return { ...color, representativeHex };
  });

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Logo Design Inspiration Gallery
            </h1>
            <p className="text-xl text-gray-600 mb-6">
              Explore curated logo designs across industries, styles, and color palettes. 
              Get professional insights on what makes effective logos.
            </p>
            <div className="flex gap-4 text-sm text-gray-500">
              <span>{industries.length} Industries</span>
              <span>•</span>
              <span>{styles.length} Styles</span>
              <span>•</span>
              <span>{colors.length} Color Palettes</span>
            </div>
          </div>
        </section>

        {/* Industries Section */}
        <section className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-900">Browse by Industry</h2>
              <span className="text-sm text-gray-500">10 industries</span>
            </div>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {industriesWithCount.map(industry => (
                <Link
                  key={industry.slug}
                  href={`/inspiration/${industry.slug}`}
                  className="group block p-6 rounded-lg border border-gray-200 hover:border-solar-amber hover:shadow-md transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-solar-amber transition-colors">
                      {industry.nameEn}
                    </h3>
                    <span className="text-sm text-gray-400 bg-gray-100 px-2 py-1 rounded">
                      {industry.count} logos
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {industry.description || `Discover ${industry.count} curated ${industry.nameEn.toLowerCase()} logo designs with analysis`}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Styles Section */}
        <section className="bg-gray-50 border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-900">Browse by Style</h2>
              <span className="text-sm text-gray-500">{styles.length} styles</span>
            </div>
            
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {styles.map(style => (
                <Link
                  key={style.slug}
                  href={`/inspiration/style/${style.slug}`}
                  className="group block p-5 rounded-lg border border-gray-200 bg-white hover:border-solar-amber hover:shadow-md transition-all"
                >
                  <h3 className="text-base font-semibold text-gray-900 group-hover:text-solar-amber transition-colors mb-1">
                    {style.name}
                  </h3>
                  <p className="text-sm text-gray-500 line-clamp-2">
                    {style.heroSubtitle || `${style.name} logo designs`}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Colors Section */}
        <section className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-900">Browse by Color</h2>
              <span className="text-sm text-gray-500">{colors.length} palettes</span>
            </div>
            
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
              {colorsWithRepresentativeHex.map(color => (
                <Link
                  key={color.slug}
                  href={`/inspiration/color/${color.slug}`}
                  className="group block p-4 rounded-lg border border-gray-200 hover:border-solar-amber hover:shadow-md transition-all"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div 
                      className="w-8 h-8 rounded-full border border-gray-200"
                      style={{ backgroundColor: color.representativeHex ?? '#f3f4f6' }}
                    />
                    <h3 className="text-base font-semibold text-gray-900 group-hover:text-solar-amber transition-colors">
                      {color.name}
                    </h3>
                  </div>
                  <p className="text-xs text-gray-500">
                    {color.representativeHex ?? color.nameEn}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-br from-graphite-ink to-gray-800 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">
              Get Your Logo Analyzed
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Upload your logo and get professional AI-powered analysis across 10 design dimensions in 30 seconds.
            </p>
            <Link
              href="/"
              className="inline-flex items-center px-8 py-4 bg-solar-amber text-graphite-ink font-semibold rounded-lg hover:bg-amber-400 transition-colors"
            >
              Analyze Your Logo
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
