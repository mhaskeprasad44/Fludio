import type { Metadata } from 'next';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import { ProductsCatalogClient, type CatalogProductCard } from '@/components/ProductsCatalogClient';
import { EngineeringCertifications } from '@/components/EngineeringCertifications';
import { SITE } from '@/data/siteConfig';
import {
  PRODUCTS,
  getCategoryLabel,
  getNormalizedCategory,
  getProductCardImages,
  getProductSlug,
} from '@/lib/catalog';
import { SHARED_LOCAL_SCHEMA, SHARED_ORG_SCHEMA, breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Water Fountain Products, Nozzles, IP68 Lights & DMX Panels India | Fludio',
  description:
    'Browse 37 factory-direct water fountain systems, SS304L nozzles, IP68 underwater LED spotlights, DMX 512 panels, dry deck jets & lake aerators by Fludio Pune.',
  alternates: { canonical: `${SITE.url}/water-fountain-products` },
};

export default function ProductsHubPage() {
  const cards: CatalogProductCard[] = PRODUCTS.map((p) => {
    const cat = getNormalizedCategory(p);
    const { images, videoCount } = getProductCardImages(p);
    return {
      id: p.id,
      slug: getProductSlug(p),
      title: p.title,
      description: p.description,
      category: cat,
      categoryLabel: getCategoryLabel(cat),
      images,
      videoCount,
    };
  });

  const jsonLd = [
    SHARED_ORG_SCHEMA,
    SHARED_LOCAL_SCHEMA,
    breadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Water Fountain Products', url: '/water-fountain-products' },
    ]),
  ];

  return (
    <div className="w-full bg-surface">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeroBanner
        title="Water Fountain Products, Nozzles & LED Lights"
        subtitle="Rust-proof SS304L fountain nozzles, musical dancing fountains, walk-in dry deck jets, waterproof IP68 underwater LED lights, and solar lake aerators made in Pune."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Products' }]}
      />

      <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-8 py-10 md:py-14">
        <ProductsCatalogClient products={cards} />
        <EngineeringCertifications />
      </div>
    </div>
  );
}
