import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { getIndustryBySlug } from '@/lib/inspiration/industries';
import { getCaseBySlug, getRelatedCases } from '@/lib/inspiration/cases';
import { ExternalLink, Calendar, Share2 } from 'lucide-react';

interface Props {
  params: Promise<{ industry: string; 'case-slug': string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { industry: industrySlug, 'case-slug': caseSlug } = await params;
  const industry = getIndustryBySlug(industrySlug);
  const logoCase = getCaseBySlug(industrySlug, caseSlug);
  
  if (!industry || !logoCase) {
    return { title: 'Case Not Found' };
  }
  
  return {
    title: `${logoCase.brandName} Logo Design Analysis | ${industry.nameEn} Logo | Logo Review`,
    description: `${logoCase.brandName} logo design breakdown: design concept, color palette, typography, and industry insights. Learn what makes this ${industry.nameEn.toLowerCase()} logo effective.`,
    alternates: { canonical: `https://logoreview.org/inspiration/${industrySlug}/${caseSlug}` },
    openGraph: {
      title: `${logoCase.brandName} Logo Design Analysis`,
      description: `${logoCase.brandName} logo design breakdown: design concept, color palette, typography, and industry insights.`,
      type: 'article',
      images: [logoCase.imageUrl],
    },
  };
}

export default async function CasePage({ params }: Props) {
  const { industry: industrySlug, 'case-slug': caseSlug } = await params;
  const industry = getIndustryBySlug(industrySlug);
  const logoCase = getCaseBySlug(industrySlug, caseSlug);
  
  if (!industry || !logoCase) {
    notFound();
  }
  
  const relatedCases = getRelatedCases(logoCase, 6);
  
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
              <Link href={`/inspiration/${industry.slug}`} className="text-gray-500 hover:text-gray-700">
                {industry.nameEn}
              </Link>
              <span className="text-gray-400">/</span>
              <span className="text-gray-900 font-medium">{logoCase.brandName}</span>
            </nav>
          </div>
        </div>
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Hero Section */}
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-4">
              <span className="px-3 py-1 rounded-full text-sm bg-blue-50 text-blue-600 font-medium">
                {industry.nameEn}
              </span>
              {logoCase.styles.map(style => (
                <span key={style} className="px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-700">
                  {style}
                </span>
              ))}
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              {logoCase.brandName} Logo Design Analysis
            </h1>
            
            {/* Logo Image */}
            <div className="bg-white rounded-lg border border-gray-200 p-8 mb-8">
              <div className="aspect-video bg-gray-50 rounded-lg flex items-center justify-center">
                <img
                  src={logoCase.imageUrl}
                  alt={`${logoCase.brandName} logo`}
                  className="max-h-80 w-auto object-contain"
                />
              </div>
            </div>
            
            {/* Color Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {logoCase.colors.map(color => (
                <span key={color} className="px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-700">
                  {color}
                </span>
              ))}
            </div>
          </div>
          
          {/* Design Concept */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Design Concept</h2>
            {logoCase.id === 'uber-logo-design' && (
              <img
                src="/images/inspiration/uber-logo-evolution@2x.png"
                alt="Uber logo evolution from the 2016-2018 circular emblem to the 2018 Uber wordmark rebrand"
                className="w-full h-auto rounded-lg border border-gray-200 mb-6"
                loading="lazy"
                width={800}
                height={400}
              />
            )}
            <p className="text-gray-700 leading-relaxed">{logoCase.designConcept}</p>
          </section>
          
          {/* Style Analysis */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Design Style Analysis</h2>
            {logoCase.id === 'uber-logo-design' && (
              <img
                src="/images/inspiration/uber-logo-scaling@2x.png"
                alt="Uber wordmark scaling across app icon, phone screen, car windshield sticker, and billboard"
                className="w-full h-auto rounded-lg border border-gray-200 mb-6"
                loading="lazy"
                width={800}
                height={400}
              />
            )}
            <p className="text-gray-700 leading-relaxed">{logoCase.styleAnalysis}</p>
          </section>
          
          {/* Color Palette */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Color Palette</h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
              {logoCase.colorPalette.map((color, index) => (
                <div key={index} className="text-center">
                  <div
                    className="aspect-square rounded-lg mb-2 shadow-sm"
                    style={{ backgroundColor: color.color }}
                  />
                  <p className="text-sm font-medium text-gray-900">{color.name}</p>
                  <p className="text-xs text-gray-500 font-mono">{color.color}</p>
                </div>
              ))}
            </div>
          </section>
          
          {/* Font Recommendation */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Typography Recommendation</h2>
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
              <div className="flex items-start gap-6">
                <div className="flex-1">
                  <p className="text-sm text-gray-500 mb-1">Primary Font</p>
                  <p className="text-2xl font-bold text-gray-900">{logoCase.fontRecommendation.primary}</p>
                </div>
                {logoCase.fontRecommendation.secondary && (
                  <div className="flex-1">
                    <p className="text-sm text-gray-500 mb-1">Secondary Font</p>
                    <p className="text-xl font-medium text-gray-900">{logoCase.fontRecommendation.secondary}</p>
                  </div>
                )}
              </div>
              <p className="text-gray-700 mt-4">{logoCase.fontRecommendation.reason}</p>
            </div>
          </section>
          
          {/* Industry Analysis */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Industry Context</h2>
            <p className="text-gray-700 leading-relaxed">{logoCase.industryAnalysis}</p>
          </section>
          
          {/* Bottom Info */}
          <div className="flex items-center justify-between py-6 border-t border-gray-200 mb-12">
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{logoCase.publishedAt}</span>
              </div>
              {logoCase.sourceUrl && (
                <a
                  href={logoCase.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 hover:text-blue-600"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Source</span>
                </a>
              )}
            </div>
            <button className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>
          </div>
          
          {/* Related Cases */}
          {relatedCases.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Logo Designs</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {relatedCases.map(relatedCase => {
                  const relatedIndustry = getIndustryBySlug(relatedCase.industry);
                  return (
                    <Link
                      key={relatedCase.id}
                      href={`/inspiration/${relatedCase.industry}/${relatedCase.id}`}
                      className="group bg-white rounded-lg overflow-hidden border border-gray-200 hover:shadow-lg transition-all"
                    >
                      <div className="aspect-square bg-gray-50 relative overflow-hidden">
                        <img
                          src={relatedCase.imageUrl}
                          alt={`${relatedCase.brandName} logo`}
                          className="absolute inset-0 w-full h-full object-contain p-6 group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-3">
                        <h3 className="font-semibold text-gray-900 text-sm group-hover:text-blue-600 transition-colors">
                          {relatedCase.brandName}
                        </h3>
                        {relatedIndustry && (
                          <p className="text-xs text-gray-500 mt-1">{relatedIndustry.nameEn}</p>
                        )}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
