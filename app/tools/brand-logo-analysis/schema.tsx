export function BrandLogoSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Brand Logo Analysis',
    description: 'Evaluate your brand logo across 10 professional dimensions in 30 seconds. Get actionable insights, not just scores. Free analysis, no signup required.',
    url: 'https://logoreview.org/tools/brand-logo-analysis',
    applicationCategory: 'DesignApplication',
    operatingSystem: 'Web',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    featureList: [
      'Brand logo upload',
      'Company, personal, and other brand type selection',
      '10-dimension brand logo analysis',
      'Visual clarity testing',
      'Scalability testing',
      'Color harmony review',
      'Contrast and accessibility review',
      'Typography assessment',
      'Uniqueness review',
      'Competitor differentiation assessment',
      'Actionable recommendations',
    ],
    publisher: {
      '@type': 'Organization',
      name: 'Logo Review',
      url: 'https://logoreview.org',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
