import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { getColorBySlug, getAllColorSlugs } from '@/lib/inspiration/colors';
import { getCasesByColor } from '@/lib/inspiration/cases';
import { industries, styles } from '@/lib/inspiration/types-data';

interface Props {
  params: Promise<{ color: string }>;
  searchParams: Promise<{ industry?: string }>;
}

export async function generateStaticParams() {
  return getAllColorSlugs().map(slug => ({ color: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { color: colorSlug } = await params;
  const color = getColorBySlug(colorSlug);
  
  if (!color) {
    return { title: 'Color Not Found' };
  }
  
  return {
    title: color.metaTitle,
    description: color.metaDescription,
    alternates: { canonical: `https://logoreview.org/inspiration/color/${colorSlug}` },
    openGraph: {
      title: color.metaTitle,
      description: color.metaDescription,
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
      title: color.metaTitle,
      description: color.metaDescription,
      images: ['/og-image.png'],
    },
  };
}

export default async function ColorPage({ params, searchParams }: Props) {
  const { color: colorSlug } = await params;
  const { industry: industryFilter } = await searchParams;
  const color = getColorBySlug(colorSlug);
  
  if (!color) {
    notFound();
  }
  
  let cases = getCasesByColor(colorSlug);
  
  // Apply industry filter if present
  if (industryFilter) {
    cases = cases.filter(c => c.industry === industryFilter);
  }
  
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="bg-gray-50 border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <nav className="flex items-center space-x-2 text-sm">
              <Link href="/" className="text-gray-500 hover:text-gray-700">Home</Link>
              <span className="text-gray-400">/</span>
              <Link href="/inspiration" className="text-gray-500 hover:text-gray-700">Inspiration</Link>
              <span className="text-gray-400">/</span>
              <span className="text-gray-900 font-medium">Color: {color.nameEn}</span>
            </nav>
          </div>
        </div>
        
        {/* Hero Section */}
        <section className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              {color.h1}
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              {color.heroSubtitle}
            </p>
            
            {/* Filter Tags */}
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">Filter by Industry:</h3>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href={`/inspiration/color/${color.slug}`}
                    className={`px-3 py-1 rounded-full text-sm ${
                      !industryFilter
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    } transition-colors`}
                  >
                    All Industries
                  </Link>
                  {industries.map(industry => (
                    <Link
                      key={industry.slug}
                      href={`/inspiration/color/${color.slug}?industry=${industry.slug}`}
                      className={`px-3 py-1 rounded-full text-sm ${
                        industryFilter === industry.slug
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      } transition-colors`}
                    >
                      {industry.nameEn}
                    </Link>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">Filter by Style:</h3>
                <div className="flex flex-wrap gap-2">
                  {styles.map(style => (
                    <Link
                      key={style.slug}
                      href={`/inspiration/style/${style.slug}`}
                      className="px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
                    >
                      {style.nameEn}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Cases Grid */}
        <section className="py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {cases.length > 0 ? (
              <>
                <p className="text-gray-600 mb-6">
                  Showing {cases.length} logo{cases.length !== 1 ? 's' : ''} with {color.nameEn.toLowerCase()} color schemes
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {cases.map(logoCase => {
                    const industry = industries.find(i => i.slug === logoCase.industry);
                    return (
                      <Link
                        key={logoCase.id}
                        href={`/inspiration/${logoCase.industry}/${logoCase.id}`}
                        className="group bg-white rounded-lg overflow-hidden border border-gray-200 hover:shadow-lg transition-all hover:-translate-y-1"
                      >
                        <div className="aspect-square bg-gray-50 relative overflow-hidden">
                          <img
                            src={logoCase.imageUrl}
                            alt={`${logoCase.brandName} logo`}
                            className="absolute inset-0 w-full h-full object-contain p-8 group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="p-4">
                          <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                            {logoCase.brandName}
                          </h3>
                          {industry && (
                            <p className="text-sm text-gray-500 mb-2">{industry.nameEn}</p>
                          )}
                          <div className="flex flex-wrap gap-1">
                            {logoCase.styles.slice(0, 2).map(style => (
                              <span
                                key={style}
                                className="px-2 py-0.5 rounded text-xs bg-blue-50 text-blue-600"
                              >
                                {style}
                              </span>
                            ))}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </>
            ) : (
              <div className="text-center py-16">
                <p className="text-gray-500 text-lg">No logos match your filters.</p>
                <Link
                  href={`/inspiration/color/${color.slug}`}
                  className="text-blue-600 hover:underline mt-2 inline-block"
                >
                  Clear filters
                </Link>
              </div>
            )}
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
