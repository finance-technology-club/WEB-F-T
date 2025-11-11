/**
 * SEO and JSON-LD Schema utilities for Finance & Technology Club
 */

import type { SEOData } from '@/types';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://financetech.club';
const SITE_NAME = 'Finance & Technology Club';

/**
 * Generate JSON-LD schema for website
 */
export function generateWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    description: 'Student organization focused on High Frequency Trading, Quantitative Research, Financial Engineering, AI/ML in Finance, and Blockchain technology',
    sameAs: [
      'https://linkedin.com/company/finance-tech-club',
      'https://github.com/finance-tech-club',
      'https://twitter.com/financetechclub',
    ],
    foundingDate: '2023',
    keywords: [
      'quant finance club',
      'finance and technology club',
      'quantitative club',
      'HFT club India',
      'AI in finance',
      'fintech student community',
      'quant trading community',
      'algo trading club',
    ],
  };
}

/**
 * Generate JSON-LD schema for events
 */
export function generateEventSchema(event: {
  name: string;
  description: string;
  startDate: string;
  endDate?: string;
  location: string;
  image?: string;
  url?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.name,
    description: event.description,
    startDate: event.startDate,
    endDate: event.endDate || event.startDate,
    location: {
      '@type': 'Place',
      name: event.location,
    },
    image: event.image ? `${SITE_URL}${event.image}` : undefined,
    url: event.url ? `${SITE_URL}${event.url}` : undefined,
    organizer: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

/**
 * Generate JSON-LD schema for articles/resources
 */
export function generateArticleSchema(article: {
  title: string;
  description: string;
  author: string;
  publishDate: string;
  modifiedDate?: string;
  image?: string;
  url: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    author: {
      '@type': 'Person',
      name: article.author,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/logo.png`,
      },
    },
    datePublished: article.publishDate,
    dateModified: article.modifiedDate || article.publishDate,
    image: article.image ? `${SITE_URL}${article.image}` : undefined,
    url: `${SITE_URL}${article.url}`,
  };
}

/**
 * Generate default SEO metadata
 */
export function generateSEOMetadata(data: SEOData) {
  const keywords = data.keywords || [
    'quant finance club',
    'finance and technology club',
    'quantitative trading',
    'HFT club',
    'AI in finance',
    'fintech student community',
    'algo trading club',
    'quantitative research',
    'financial engineering',
  ];

  return {
    title: data.title,
    description: data.description,
    keywords: keywords.join(', '),
    authors: [{ name: SITE_NAME }],
    openGraph: {
      title: data.title,
      description: data.description,
      url: data.canonicalUrl || SITE_URL,
      siteName: SITE_NAME,
      images: [
        {
          url: data.ogImage || `${SITE_URL}/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: data.title,
        },
      ],
      locale: 'en_US',
      type: (data.ogType as any) || 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: data.title,
      description: data.description,
      images: [data.ogImage || `${SITE_URL}/og-image.jpg`],
    },
    alternates: {
      canonical: data.canonicalUrl || SITE_URL,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large' as const,
        'max-snippet': -1,
      },
    },
  };
}

/**
 * Generate breadcrumb schema
 */
export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.url}`,
    })),
  };
}
