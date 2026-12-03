const PAGE_URL = "https://logoreview.org/inspiration/finance/visa-logo-design";
const HERO_IMAGE = "https://logoreview.org/images/inspiration/finance/visa/visa-logo-hero.png";
const SEO_TITLE = "Visa Logo Design Analysis - How Blue and Gold Built the World's Most Trusted Payment Symbol";
const SEO_DESCRIPTION =
  "Visa logo design analysis: explore the blue and gold color psychology, sans-serif typography, and historical evolution from BankAmericard to the modern gradient wordmark. Learn how Visa turned simplicity, trust, and global consistency into a financial identity recognized in over 200 countries.";

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: `${SEO_TITLE} | Logo Review`,
  description: SEO_DESCRIPTION,
  image: [HERO_IMAGE],
  author: {
    "@type": "Organization",
    name: "Logo Review",
    url: "https://logoreview.org",
  },
  publisher: {
    "@type": "Organization",
    name: "Logo Review",
    url: "https://logoreview.org",
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": PAGE_URL,
  },
  about: "Visa logo design",
  keywords:
    "visa logo, visa logo design, visa logo history, BankAmericard logo, payment logo, financial logo design, blue and gold logo",
  datePublished: "2026-09-02",
  dateModified: "2026-09-02",
};

export default function Head() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
    />
  );
}
