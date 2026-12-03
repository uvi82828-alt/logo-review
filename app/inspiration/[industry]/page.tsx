import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { getIndustryBySlug, getAllIndustrySlugs, industries } from '@/lib/inspiration/industries';
import { getCasesByIndustry } from '@/lib/inspiration/cases';
import { styles, colors } from '@/lib/inspiration/types-data';

interface Props {
  params: Promise<{ industry: string }>;
}

export async function generateStaticParams() {
  return getAllIndustrySlugs().map(slug => ({ industry: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { industry: industrySlug } = await params;
  const industry = getIndustryBySlug(industrySlug);
  
  if (!industry) {
    return { title: 'Industry Not Found' };
  }
  
  return {
    title: industry.metaTitle,
    description: industry.metaDescription,
    alternates: { canonical: `https://logoreview.org/inspiration/${industrySlug}` },
    openGraph: {
      title: industry.metaTitle,
      description: industry.metaDescription,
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
      title: industry.metaTitle,
      description: industry.metaDescription,
      images: ['/og-image.png'],
    },
  };
}

export default async function IndustryPage({ params }: Props) {
  const { industry: industrySlug } = await params;
  const industry = getIndustryBySlug(industrySlug);
  
  if (!industry) {
    notFound();
  }
  
  const cases = getCasesByIndustry(industrySlug);
  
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
              <span className="text-gray-900 font-medium">{industry.nameEn}</span>
            </nav>
          </div>
        </div>
        
        {/* Hero Section */}
        <section className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              {industry.h1}
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Explore {cases.length} curated {industry.nameEn.toLowerCase()} logos with design insights
            </p>
            
            {/* Filter Tags */}
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">Filter by Style:</h3>
                <div className="flex flex-wrap gap-2">
                  {styles.map(style => (
                    <Link
                      key={style.slug}
                      href={`/inspiration/style/${style.slug}?industry=${industry.slug}`}
                      className="px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
                    >
                      {style.nameEn}
                    </Link>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">Filter by Color:</h3>
                <div className="flex flex-wrap gap-2">
                  {colors.map(color => (
                    <Link
                      key={color.slug}
                      href={`/inspiration/color/${color.slug}?industry=${industry.slug}`}
                      className="px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
                    >
                      {color.nameEn}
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
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {cases.map(logoCase => (
                  <Link
                    key={logoCase.id}
                    href={`/inspiration/${industry.slug}/${logoCase.id}`}
                    className="group bg-white rounded-lg overflow-hidden border border-gray-200 hover:shadow-lg transition-all hover:-translate-y-1"
                  >
                    <div className="aspect-square bg-gray-50 relative overflow-hidden">
                      <img
                        src={logoCase.imageUrl}
                        alt={`${logoCase.brandName} logo design`}
                        className="absolute inset-0 w-full h-full object-contain p-8 group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                        {logoCase.brandName}
                      </h3>
                      <div className="flex flex-wrap gap-1">
                        {logoCase.styles.slice(0, 2).map(style => (
                          <span
                            key={style}
                            className="px-2 py-0.5 rounded text-xs bg-blue-50 text-blue-600"
                          >
                            {style}
                          </span>
                        ))}
                        {logoCase.colors.slice(0, 2).map(color => (
                          <span
                            key={color}
                            className="px-2 py-0.5 rounded text-xs bg-gray-100 text-gray-600"
                          >
                            {color}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-gray-500 text-lg">No logos found for this industry.</p>
              </div>
            )}
          </div>
        </section>
        
        {/* SEO Content Section */}
        <section className="bg-gray-50 border-t">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <div 
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: industry.seoContent.replace(/\n/g, '<br/>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>') }}
            />
          </div>
        </section>
        
        {/* Related Industries */}
        <section className="py-12 border-t">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Explore Other Industries</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {industries
                .filter(i => i.slug !== industry.slug)
                .slice(0, 4)
                .map(i => (
                  <Link
                    key={i.slug}
                    href={`/inspiration/${i.slug}`}
                    className="p-4 bg-white rounded-lg border hover:border-blue-300 hover:shadow-sm transition-all"
                  >
                    <h3 className="font-semibold text-gray-900">{i.nameEn}</h3>
                    <p className="text-sm text-gray-500 mt-1">{i.description}</p>
                  </Link>
                ))}
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
