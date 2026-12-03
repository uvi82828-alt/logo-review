import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/api/',
        '/login',
        '/report/',
        '/share/',
        '/subscription/',
      ],
    },
    sitemap: 'https://logoreview.org/sitemap.xml',
    host: 'https://logoreview.org',
  };
}
