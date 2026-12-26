import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2, ChevronRight, ShieldCheck, Star } from 'lucide-react';
import { GoogleLogoMark } from '@/components/ClearflowPrimitives';
import { ProductMediaGallery } from '@/components/ProductMediaGallery';
import { ProductEcommerceActions } from '@/components/ProductEcommerceActions';
import { SpecifierResources } from '@/components/SpecifierResources';
import { EngineeringCertifications } from '@/components/EngineeringCertifications';
import { SITE } from '@/data/siteConfig';
import {
  BLOGS,
  PRODUCTS,
  getAllProductStaticSlugs,
  getCategoryLabel,
  getNormalizedCategory,
  getProductBySlugOrAlias,
  getProductMedia,
  getProductSlug,
} from '@/lib/catalog';
import { SHARED_LOCAL_SCHEMA, SHARED_ORG_SCHEMA, breadcrumbSchema, faqPageSchema } from '@/lib/schema';

export function generateStaticParams() {
  return getAllProductStaticSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resolved = getProductBySlugOrAlias(slug);
  if (!resolved) return { title: 'Product Not Found | Fludio' };

  const { product, canonicalSlug } = resolved;
  const title = product.metaTitle || `${product.title} | Fludio India`;
  const description =
    product.metaDescription ||
    `${product.title} in SS304L by Fludio Pune. IP68 certified, DMX 512 compatible, turnkey installation PAN India.`;

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE.url}/water-fountain-products/${canonicalSlug}`,
    },
    openGraph: {
      title,
      description,
      url: `${SITE.url}/water-fountain-products/${canonicalSlug}`,
      images: [{ url: product.imageUrl, alt: product.title }],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resolved = getProductBySlugOrAlias(slug);
  if (!resolved) notFound();

  const { product: p, canonicalSlug } = resolved;
  const media = getProductMedia(p.id, p.imageUrl, p.title);
  const normCat = getNormalizedCategory(p);
  const catLabel = getCategoryLabel(normCat);

  const specsList: { label: string; value: string }[] = Array.isArray(p.specifications)
    ? p.specifications.map((s) => ({
        label: s.label || s.key || s.parameter || 'Specification',
        value: s.value,
      }))
    : p.specifications && typeof p.specifications === 'object'
      ? Object.entries(p.specifications).map(([label, value]) => ({ label, value: String(value) }))
      : [];

  // Dedicated & related blogs for this product
  const matchingBlogs = BLOGS.filter((b) => {
    const rawTarget = (b.targetCommercialUrl || '')
      .replace(/^\//, '')
      .replace(/^water-fountain-products\//, '')
      .replace(/^products\//, '')
      .toLowerCase();
    return (
      rawTarget === p.id.toLowerCase() ||
      rawTarget === canonicalSlug.toLowerCase() ||
      b.title.toLowerCase().includes(p.title.split(' ').slice(0, 2).join(' ').toLowerCase())
    );
  }).slice(0, 3);

  // Related e-commerce products in the same category
  const relatedProducts = PRODUCTS.filter(
    (item) => item.id !== p.id && getNormalizedCategory(item) === normCat
  ).slice(0, 4);

  const productVideos = media.filter((m) => m.type === 'video' && m.src);
  const videoSchemas = productVideos.slice(0, 3).map((vid, idx) => ({
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: vid.title || `${p.title} Live Site Demo ${idx + 1}`,
    description: `${p.title} live site demonstration by Fludio Water Solutions, Pune.`,
    thumbnailUrl: `${SITE.url}${vid.poster || p.imageUrl}`,
    contentUrl: `${SITE.url}${vid.src}`,
    embedUrl: `${SITE.url}/water-fountain-products/${canonicalSlug}`,
    uploadDate: '2026-12-26T00:00:00+05:30',
    inLanguage: 'en-IN',
    publisher: { '@id': `${SITE.url}/#organization` },
  }));

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.title,
    description: p.description,
    image: `${SITE.url}${p.imageUrl}`,
    sku: `FLUDIO-${p.id.toUpperCase()}`,
    brand: { '@type': 'Brand', name: 'Fludio Water Solutions' },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5.0',
      reviewCount: '24',
    },
  };

  const jsonLd: Record<string, unknown>[] = [
    SHARED_ORG_SCHEMA,
    SHARED_LOCAL_SCHEMA,
    breadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Products', url: '/water-fountain-products' },
      { name: p.title, url: `/water-fountain-products/${canonicalSlug}` },
    ]),
    productSchema,
    ...videoSchemas,
  ];
  if (p.faqs && p.faqs.length > 0) {
    jsonLd.push(faqPageSchema(p.faqs));
  }

  // Quick Jump Links for E-Commerce Details Navigation
  const jumpTabs: { id: string; label: string }[] = [];
  if (p.aeoDefinition) jumpTabs.push({ id: 'overview', label: 'Overview' });
  if (specsList.length > 0) jumpTabs.push({ id: 'specifications', label: 'Specifications' });
  if (p.subproducts && p.subproducts.length > 0) jumpTabs.push({ id: 'models', label: 'Models & Variants' });
  if ((p.advantages && p.advantages.length > 0) || (p.applications && p.applications.length > 0)) {
    jumpTabs.push({ id: 'benefits', label: 'Benefits & Uses' });
  }
  if (p.faqs && p.faqs.length > 0) jumpTabs.push({ id: 'faqs', label: 'FAQs' });
  if (matchingBlogs.length > 0) jumpTabs.push({ id: 'guides', label: 'Buying Guides' });

  return (
    <div className="w-full flex flex-col items-center bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* =====================================================================
          1. COMPACT E-COMMERCE BREADCRUMB BAR (Aligned to Header Width)
          ===================================================================== */}
      <div className="w-full border-b border-[#dde3e6] bg-[#f3f6f7]/60">
        <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-8 py-3">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-[12px] sm:text-[13px] text-[#5a676c]"
          >
            <Link href="/" className="hover:text-[#006876] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#9ca8ad]" aria-hidden="true" />
            <Link href="/water-fountain-products" className="hover:text-[#006876] transition-colors">
              Products
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#9ca8ad]" aria-hidden="true" />
            <span className="text-[#5a676c] hidden sm:inline">{catLabel}</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#9ca8ad] hidden sm:inline" aria-hidden="true" />
            <span className="text-[#101713] font-semibold line-clamp-1">{p.title}</span>
          </nav>
        </div>
      </div>

      {/* =====================================================================
          2. ABOVE-THE-FOLD E-COMMERCE PRODUCT SHOWCASE (Gallery + Buy/Enquiry Box)
          ===================================================================== */}
      <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-8 pt-6 sm:pt-8 pb-12 sm:pb-16 space-y-12 sm:space-y-16">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Sticky Interactive Product Media Gallery */}
          <div className="lg:col-span-7 lg:sticky lg:top-[92px]">
            <ProductMediaGallery media={media} fallbackImage={p.imageUrl} productTitle={p.title} />
          </div>

          {/* Right: Clean E-Commerce Product Info & Enquiry Panel */}
          <div className="lg:col-span-5 bg-white border border-[#dde3e6] rounded-[18px] p-5 sm:p-8 shadow-xs space-y-5">
            {/* Top Status & Verified Rating Row (Clean Typographic Meta — Zero Tag Boxes) */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-[#dde3e6]">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px]">
                <span className="font-bold uppercase tracking-[0.1em] text-[#006876]">
                  {catLabel}
                </span>
                <span className="text-[#ccd3cd]" aria-hidden="true">/</span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#101713]">
                  <span className="w-1.5 h-1.5 bg-emerald-600 shrink-0" aria-hidden="true" />
                  <span>In Stock &bull; Made in Pune</span>
                </span>
              </div>

              <a
                href={SITE.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#101713] hover:text-[#006876] transition-colors"
                aria-label="5.0 star Google Rating"
              >
                <GoogleLogoMark className="w-3.5 h-3.5" />
                <span className="inline-flex items-center gap-0.5">
                  <span>5.0</span>
                  <Star className="w-3.5 h-3.5 fill-[#f1b928] text-[#f1b928]" aria-hidden="true" />
                </span>
                <span className="text-[#5a676c]">(24)</span>
              </a>
            </div>

            {/* Product H1 Title & Model Code */}
            <div className="space-y-2">
              <p className="text-[11px] font-mono font-semibold text-[#5a676c] uppercase">
                Model Code: FLUDIO-{p.id.toUpperCase()}
              </p>
              <h1 className="text-[26px] sm:text-[32px] font-semibold text-[#101713] tracking-[-0.03em] leading-[1.14]">
                {p.title}
              </h1>
              <p className="text-[14px] sm:text-[15px] text-[#5a676c] leading-[1.65]">
                {p.description}
              </p>
            </div>

            {/* Interactive Variants + Highlights + WhatsApp/Call Enquiry + Delivery Strip */}
            <ProductEcommerceActions
              productTitle={p.title}
              variants={p.subproducts || []}
              features={p.features || []}
              datasheetUrl={p.datasheetUrl}
            />
          </div>
        </section>

        {/* =====================================================================
            3. E-COMMERCE SECTION JUMP BAR (Swipeable on Mobile)
            ===================================================================== */}
        {jumpTabs.length > 0 && (
          <nav
            aria-label="Product Sections"
            className="flex overflow-x-auto no-scrollbar items-center gap-2 border-y border-[#dde3e6] py-3.5"
          >
            {jumpTabs.map((tab) => (
              <a
                key={tab.id}
                href={`#${tab.id}`}
                className="shrink-0 whitespace-nowrap px-4 py-2 rounded-[8px] bg-[#f3f6f7] hover:bg-[#082633] text-[#101713] hover:text-white text-[13px] font-semibold transition-colors"
              >
                {tab.label}
              </a>
            ))}
          </nav>
        )}

        {/* =====================================================================
            4. PRODUCT OVERVIEW & DETAILS
            ===================================================================== */}
        {p.aeoDefinition && (
          <section
            id="overview"
            className="bg-[#f3f6f7] border border-[#dde3e6] rounded-[18px] p-6 sm:p-8 scroll-mt-24 space-y-2.5"
          >
            <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.1em] text-[#006876]">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Quick Product Overview</span>
            </div>
            <p className="text-[15px] sm:text-[16px] text-[#101713] leading-[1.75]">
              {p.aeoDefinition}
            </p>
          </section>
        )}

        {/* =====================================================================
            5. TECHNICAL SPECIFICATIONS TABLE (E-Commerce Spec Grid)
            ===================================================================== */}
        {specsList.length > 0 && (
          <section
            id="specifications"
            className="bg-white border border-[#dde3e6] rounded-[18px] overflow-hidden scroll-mt-24"
          >
            <div className="px-6 py-4 bg-[#082633] text-white flex items-center justify-between gap-4">
              <h2 className="text-[18px] sm:text-[20px] font-semibold tracking-[-0.02em]">
                Product Specifications
              </h2>
              <span className="text-[11px] font-mono text-[#9ee4ee] hidden sm:inline">
                FLUDIO-{p.id.toUpperCase()}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[14px]">
                <tbody className="divide-y divide-[#dde3e6]">
                  {specsList.map((s, idx) => (
                    <tr key={`${s.label}-${idx}`} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#f3f6f7]/60'}>
                      <th className="px-5 sm:px-6 py-3.5 font-semibold text-[#101713] w-2/5 sm:w-1/3">
                        {s.label}
                      </th>
                      <td className="px-5 sm:px-6 py-3.5 text-[#5a676c]">{s.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* =====================================================================
            6. AVAILABLE MODELS & VARIANTS
            ===================================================================== */}
        {p.subproducts && p.subproducts.length > 0 && (
          <section id="models" className="space-y-5 scroll-mt-24">
            <h2 className="text-[24px] sm:text-[28px] font-semibold text-[#101713] tracking-[-0.03em]">
              Available Models &amp; Variants
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {p.subproducts.map((sub, idx) => (
                <div
                  key={`${sub.name}-${idx}`}
                  className="bg-white border border-[#dde3e6] hover:border-[#006876] rounded-[16px] p-5 transition-colors space-y-2"
                >
                  <h3 className="font-semibold text-[#101713] text-[16px]">{sub.name}</h3>
                  {sub.spec && (
                    <p className="text-[12px] font-semibold text-[#006876]">
                      {sub.spec}
                    </p>
                  )}
                  {sub.description && (
                    <p className="text-[13px] sm:text-[14px] text-[#5a676c] leading-[1.6]">
                      {sub.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* =====================================================================
            7. KEY BENEFITS & BEST PLACES TO INSTALL
            ===================================================================== */}
        {((p.advantages && p.advantages.length > 0) || (p.applications && p.applications.length > 0)) && (
          <section id="benefits" className="grid grid-cols-1 md:grid-cols-2 gap-6 scroll-mt-24">
            {p.advantages && p.advantages.length > 0 && (
              <div className="bg-white border border-[#dde3e6] rounded-[18px] p-6 sm:p-7">
                <h2 className="text-[20px] font-semibold text-[#101713] tracking-[-0.02em] mb-4">
                  Key Benefits
                </h2>
                <ul className="space-y-2.5">
                  {p.advantages.map((adv) => (
                    <li key={adv} className="flex items-start gap-2.5 text-[14px] text-[#455156] leading-[1.6]">
                      <CheckCircle2 className="w-4 h-4 text-[#006876] shrink-0 mt-1" aria-hidden="true" />
                      <span>{adv}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {p.applications && p.applications.length > 0 && (
              <div className="bg-white border border-[#dde3e6] rounded-[18px] p-6 sm:p-7">
                <h2 className="text-[20px] font-semibold text-[#101713] tracking-[-0.02em] mb-4">
                  Best Places to Install
                </h2>
                <ul className="space-y-2.5">
                  {p.applications.map((app) => (
                    <li key={app} className="flex items-start gap-2.5 text-[14px] text-[#455156] leading-[1.6]">
                      <CheckCircle2 className="w-4 h-4 text-[#006876] shrink-0 mt-1" aria-hidden="true" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        )}

        {/* =====================================================================
            8. PRODUCT FAQS
            ===================================================================== */}
        {p.faqs && p.faqs.length > 0 && (
          <section
            id="faqs"
            className="bg-white border border-[#dde3e6] rounded-[18px] p-6 sm:p-8 scroll-mt-24 space-y-4"
          >
            <h2 className="text-[22px] sm:text-[26px] font-semibold text-[#101713] tracking-[-0.025em]">
              Common Questions — {p.title}
            </h2>
            <div className="space-y-3">
              {p.faqs.map((faq, idx) => (
                <details
                  key={idx}
                  open={idx === 0}
                  className="border border-[#dde3e6] rounded-[12px] p-4 sm:p-5 bg-[#f3f6f7]/60"
                >
                  <summary className="font-semibold text-[#101713] text-[15px] cursor-pointer">
                    {faq.question}
                  </summary>
                  <p className="text-[14px] text-[#5a676c] leading-[1.65] mt-3 pt-3 border-t border-[#dde3e6]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* =====================================================================
            9. CUSTOMERS ALSO VIEWED / RELATED PRODUCTS (E-Commerce Cross-Sell)
            ===================================================================== */}
        {relatedProducts.length > 0 && (
          <section className="space-y-5 pt-4 border-t border-[#dde3e6]">
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-[22px] sm:text-[26px] font-semibold text-[#101713] tracking-[-0.025em]">
                Related {catLabel}
              </h2>
              <Link
                href="/water-fountain-products"
                className="text-[13px] font-semibold text-[#006876] hover:text-[#101713] inline-flex items-center gap-1 shrink-0"
              >
                <span>View All 37 Products</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedProducts.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/water-fountain-products/${getProductSlug(rel)}`}
                  className="group bg-white border border-[#dde3e6] hover:border-[#006876] rounded-[16px] overflow-hidden transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3] bg-[#082633] overflow-hidden">
                      <img
                        src={rel.imageUrl}
                        alt={rel.title}
                        width={400}
                        height={300}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4 space-y-1.5">
                      <h3 className="text-[15px] font-semibold text-[#101713] group-hover:text-[#006876] line-clamp-2 leading-snug transition-colors">
                        {rel.title}
                      </h3>
                      <p className="text-[12px] text-[#5a676c] line-clamp-2 leading-relaxed">
                        {rel.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-4 pb-4 text-[12px] font-bold text-[#006876] inline-flex items-center gap-1">
                    <span>View Product</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* =====================================================================
            10. PRODUCT BUYING GUIDES & RELATED ARTICLES
            ===================================================================== */}
        {matchingBlogs.length > 0 && (
          <section id="guides" className="space-y-5 pt-4 border-t border-[#dde3e6] scroll-mt-24">
            <h2 className="text-[22px] sm:text-[26px] font-semibold text-[#101713] tracking-[-0.025em]">
              Related Buying Guides &amp; Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {matchingBlogs.map((b) => (
                <Link
                  key={b.id}
                  href={`/fountain-engineering-blog/${b.id}`}
                  className="bg-white border border-[#dde3e6] hover:border-[#006876] rounded-[16px] p-5 transition-colors flex flex-col justify-between group"
                >
                  <div>
                    <span className="text-[11px] font-bold text-[#006876] uppercase tracking-[0.06em]">
                      {b.category}
                    </span>
                    <h3 className="text-[15px] font-semibold text-[#101713] group-hover:text-[#006876] mt-1.5 mb-2 line-clamp-2 leading-snug transition-colors">
                      {b.title}
                    </h3>
                    <p className="text-[13px] text-[#5a676c] line-clamp-2 leading-relaxed">
                      {b.description}
                    </p>
                  </div>
                  <span className="text-[12px] font-bold text-[#006876] inline-flex items-center gap-1 mt-4">
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        <SpecifierResources subjectTitle={p.title} />
        <EngineeringCertifications />
      </div>
    </div>
  );
}
