import { MetadataRoute } from 'next';
import { getAllIndustrySlugs } from '@/lib/inspiration/industries';
import { styles } from '@/lib/inspiration/styles';
import { colors } from '@/lib/inspiration/colors';

const BASE_URL = 'https://logoreview.org';
const LAST_MODIFIED = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const sitemapEntries: MetadataRoute.Sitemap = [
    // Homepage - highest priority
    {
      url: BASE_URL,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 1,
    },

    // Main service pages
    {
      url: `${BASE_URL}/pricing`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },

    // Tools pages - high priority
    {
      url: `${BASE_URL}/tools`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    
    // Inspiration gallery - high priority
    {
      url: `${BASE_URL}/inspiration`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/tools/logo-analysis`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/tools/brand-logo-analysis`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/tools/asset-preparation`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/tools/favicon-generator`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/tools/logo-trim`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/tools/file-resolution-readiness`, 
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },

    // Content page (canonical points to itself)
    {
      url: `${BASE_URL}/evaluation-criteria`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/guides/louis-vuitton-logo/`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },

    // About page
    {
      url: `${BASE_URL}/about`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.7,
    },

    // Feedback page
    {
      url: `${BASE_URL}/feedback`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.6,
    },

    // Blog and case pages
    {
      url: `${BASE_URL}/blog`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/examples`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/logo-review-examples`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/blog/logo-file-formats-delivery-guide`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/organize-logo-files-for-handoff`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/logo-handoff-package-contents`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/when-to-use-an-svg-logo`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/prepare-logo-for-social-media-profiles`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/how-to-know-if-your-logo-is-good`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/logo-evaluation-criteria-explained`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/how-to-critique-a-logo`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/how-to-evaluate-a-logo-before-you-launch`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/logo-design-checklist`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/what-makes-a-good-logo`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/why-your-logo-looks-generic`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/why-your-logo-looks-cheap`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/why-your-logo-looks-outdated`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/how-to-review-a-logo-design`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/serif-vs-sans-serif-for-logos`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/what-makes-a-bad-logo`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/inspect-logo-before-printing`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/review-logo-on-real-packaging`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/review-logo-in-website-header`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/test-logo-on-app-store-listing`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/review-logo-on-business-cards`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/is-my-logo-too-complicated`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/test-logo-in-a-crowded-marketplace`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/review-logo-on-outdoor-signage`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/test-logo-in-email-signatures`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/review-logo-across-light-and-dark-ui`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/should-a-logo-work-without-color`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/check-logo-contrast-for-accessibility`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/how-to-give-feedback-on-a-logo`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/why-your-logo-is-hard-to-read`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/common-logo-design-mistakes`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/why-does-my-logo-look-unprofessional`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/how-to-choose-a-font-for-your-logo`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/why-logo-typography-matters`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/how-to-test-a-logo-before-launch`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/check-logo-transparent-background`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    // Example detail pages (manually maintained — see note above)
    {
      url: `${BASE_URL}/examples/saas-startup-logo-review`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/examples/ai-startup-logo-review`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/examples/coffee-shop-logo-review`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/examples/ecommerce-logo-review`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/examples/restaurant-logo-review`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/examples/app-logo-review`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/examples/logo-too-complicated-review`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/examples/poor-logo-typography-review`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.7,
    },

    // Legal pages - lower priority
    {
      url: `${BASE_URL}/privacy`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/terms`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  // Add inspiration industry pages
  const industrySlugs = getAllIndustrySlugs();
  for (const slug of industrySlugs) {
    sitemapEntries.push({
      url: `${BASE_URL}/inspiration/${slug}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.8,
    });
  }

  // Add inspiration style pages
  for (const style of styles) {
    sitemapEntries.push({
      url: `${BASE_URL}/inspiration/style/${style.slug}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.7,
    });
  }

  // Add inspiration color pages
  for (const color of colors) {
    sitemapEntries.push({
      url: `${BASE_URL}/inspiration/color/${color.slug}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.7,
    });
  }

  // Add inspiration case study pages (specific logo design articles)
  // NOTE: This list is manually maintained. When deploying a new case page,
  // add it here. Do NOT use fs scanning — OpenNext runs sitemap.xml as a
  // dynamic route on Cloudflare Workers where fs is unavailable.
  const caseStudies = [
    'tech/spotify-logo-analysis',
    'tech/notion-logo-design',
    'tech/zoom-logo-design',
    'tech/stripe-logo-design',
    'tech/airbnb-logo-design',
    'tech/uber-logo-design',
    'tech/under-armour-logo-design',
    'food-beverage/starbucks-logo-design',
    'food-beverage/coca-cola-logo-design',
    'food-beverage/dunkin-logo-design',
    'food-beverage/mcdonalds-logo-design',
    'food-beverage/chipotle-logo-design',
    'food-beverage/subway-logo-design',
    'food-beverage/kfc-logo-design',
    'fashion/nike-logo-design',
    'fashion/adidas-logo-design',
    'fashion/chanel-logo-design',
    'fashion/gucci-logo-design',
    'fashion/louis-vuitton-logo-design',
    'fashion/prada-logo-design',
    'health-beauty/loreal-logo-design',
    'health-beauty/clinique-logo-design',
    'health-beauty/maybelline-logo-design',
    'health-beauty/nivea-logo-design',
    'health-beauty/dove-logo-design',
    'finance/visa-logo-design',
    'finance/mastercard-logo-design',
    'finance/paypal-logo-design',
    'finance/chase-logo-design',
    'finance/american-express-logo-design',
    'education/coursera-logo-design',
    'education/duolingo-logo-design',
    'education/khan-academy-logo-design',
    'education/edx-logo-design',
    'education/udemy-logo-design',
    'entertainment/disney-logo-design',
    'entertainment/spotify-logo-music',
    'entertainment/youtube-logo-design',
    'entertainment/twitch-logo-design',
    'entertainment/netflix-logo-design',
    'retail/amazon-logo-design',
    'retail/walmart-logo-design',
    'retail/ikea-logo-design',
    'retail/ebay-logo-design',
    'retail/target-logo-design',
    'tech/slack-logo-design',
  ];

  for (const casePath of caseStudies) {
    sitemapEntries.push({
      url: `${BASE_URL}/inspiration/${casePath}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    });
  }

  return sitemapEntries;
}
