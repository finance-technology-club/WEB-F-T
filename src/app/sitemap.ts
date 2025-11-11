import { MetadataRoute } from 'next';

/**
 * Generate sitemap for SEO
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://financetech.club';
  
  const routes = [
    '',
    '/about',
    '/domains',
    '/projects',
    '/events',
    '/resources',
    '/team',
    '/contact',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  return routes;
}
