import type { Metadata } from 'next';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import { ProjectsPortfolioClient } from '@/components/ProjectsPortfolioClient';
import { EngineeringCertifications } from '@/components/EngineeringCertifications';
import { SITE } from '@/data/siteConfig';
import { HOMEPAGE_VIDEOS } from '@/data/homepageVideos';
import { PROJECTS } from '@/lib/catalog';
import { SHARED_LOCAL_SCHEMA, SHARED_ORG_SCHEMA, breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Water Fountain Projects Portfolio & PAN India Installations | Fludio',
  description:
    'Explore Fludio commissioned musical dancing fountains, architectural sheetfall cascades, interactive dry deck plazas, and lake aeration installations across India.',
  alternates: { canonical: `${SITE.url}/water-fountain-projects-portfolio` },
};

export default function ProjectsPortfolioPage() {
  const videoSchemas = HOMEPAGE_VIDEOS.map((v) => ({
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: v.title,
    description: v.desc,
    thumbnailUrl: `${SITE.url}${v.poster}`,
    contentUrl: `${SITE.url}${v.vid}`,
    embedUrl: `${SITE.url}/water-fountain-projects-portfolio`,
    uploadDate: '2026-12-26T00:00:00+05:30',
    inLanguage: 'en-IN',
    publisher: { '@id': `${SITE.url}/#organization` },
  }));

  const jsonLd = [
    SHARED_ORG_SCHEMA,
    SHARED_LOCAL_SCHEMA,
    breadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Projects Portfolio', url: '/water-fountain-projects-portfolio' },
    ]),
    ...videoSchemas,
  ];

  return (
    <div className="w-full bg-surface">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeroBanner
        title="Our Water Fountain Projects"
        subtitle="Real musical dancing fountains, hotel waterwalls, walk-in dry deck plazas, and lake fountains installed across India."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Projects' }]}
      />

      <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-8 py-10 md:py-14">
        <ProjectsPortfolioClient projects={PROJECTS} />
        <EngineeringCertifications />
      </div>
    </div>
  );
}
