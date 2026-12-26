import type { Metadata } from 'next';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import { BlogCatalogClient, type BlogListCard } from '@/components/BlogCatalogClient';
import { SITE } from '@/data/siteConfig';
import { BLOGS } from '@/lib/catalog';
import { SHARED_LOCAL_SCHEMA, SHARED_ORG_SCHEMA, breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Water Fountain & Musical Fountain Guides India | Fludio Blog',
  description:
    '95 practical guides on musical fountains in India, dry deck plazas, SS304L fountain nozzles, IP68 underwater LED lights, floating lake aerators, and maintenance.',
  alternates: { canonical: `${SITE.url}/fountain-engineering-blog` },
};

export default function BlogHubPage() {
  const cards: BlogListCard[] = BLOGS.map((b) => ({
    id: b.id,
    title: b.title,
    description: b.description,
    category: b.category,
    readTime: b.readTime,
    imageUrl: b.imageUrl,
  }));

  const jsonLd = [
    SHARED_ORG_SCHEMA,
    SHARED_LOCAL_SCHEMA,
    breadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Engineering Blog', url: '/fountain-engineering-blog' },
    ]),
  ];

  return (
    <div className="w-full bg-surface">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeroBanner
        title="Fountain Planning Guides & Articles"
        subtitle="Simple, helpful guides on fountain cost planning, choosing nozzles, waterproof LED light safety, and maintaining musical fountains—written by our Pune team."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Guides & Blog' }]}
      />

      <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-8 py-10 md:py-14">
        <BlogCatalogClient blogs={cards} />
      </div>
    </div>
  );
}
