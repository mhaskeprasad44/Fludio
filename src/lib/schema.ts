import { SITE } from '@/data/siteConfig';

export const SHARED_ORG_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE.url}/#organization`,
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}${SITE.logo}`,
  image: `${SITE.url}${SITE.logo}`,
  description:
    "Fludio Water Solutions is India's leading fountain solutions company and musical fountain manufacturer specializing in DMX 512 automated musical fountains, static architectural water features, and certified IP68 304L underwater lighting.",
  email: SITE.email,
  telephone: '+918530753091',
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.state,
    postalCode: SITE.address.postalCode,
    addressCountry: SITE.address.countryCode,
  },
  sameAs: [SITE.socials.facebook, SITE.socials.instagram, SITE.socials.linkedin],
};

export const SHARED_LOCAL_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE.url}/#localbusiness`,
  name: SITE.name,
  url: SITE.url,
  image: `${SITE.url}${SITE.logo}`,
  telephone: '+918530753091',
  email: SITE.email,
  priceRange: '₹₹₹',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5.0',
    reviewCount: '24',
    bestRating: '5',
    worstRating: '1',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.state,
    postalCode: SITE.address.postalCode,
    addressCountry: SITE.address.countryCode,
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: SITE.geo.lat,
    longitude: SITE.geo.lng,
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '09:00',
    closes: '18:00',
  },
  areaServed: [
    { '@type': 'Country', name: 'India' },
    { '@type': 'State', name: 'Maharashtra' },
    { '@type': 'City', name: 'Pune' },
    { '@type': 'City', name: 'Mumbai' },
    { '@type': 'City', name: 'Thane' },
    { '@type': 'City', name: 'Navi Mumbai' },
    { '@type': 'City', name: 'Bengaluru' },
    { '@type': 'City', name: 'New Delhi' },
    { '@type': 'City', name: 'Hyderabad' },
    { '@type': 'City', name: 'Udaipur' },
    { '@type': 'City', name: 'Jaipur' },
  ],
  knowsAbout: [
    'Fountain Solutions',
    'Musical Fountain',
    'Musical Fountain Manufacturer India',
    'Indoor and Outdoor Fountain Solutions',
    'DMX 512 Musical Fountain Automation',
    'IP68 304L Stainless Steel Underwater LED Lights',
    'Dry Deck Plaza Fountains',
    'Floating Lake Aerators',
    'Digital Water Curtains',
    'Architectural Waterfall Sheetfall Blades',
    'Laminar Flow Jumping Jets',
    'Turnkey Fountain Contractor PAN India',
  ],
};

export const WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  name: SITE.name,
  url: SITE.url,
  publisher: { '@id': `${SITE.url}/#organization` },
  inLanguage: 'en-IN',
};

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => {
      const full = item.url.startsWith('http') ? item.url : `${SITE.url}${item.url}`;
      const canonical = full.endsWith('/') ? full : `${full}/`;
      return {
        '@type': 'ListItem',
        position: idx + 1,
        name: item.name,
        item: canonical,
      };
    }),
  };
}

export function faqPageSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };
}
