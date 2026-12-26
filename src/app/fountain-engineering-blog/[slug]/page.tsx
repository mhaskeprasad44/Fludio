import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, ChevronRight, Clock, MessageSquare } from 'lucide-react';
import {
  BlogMobileToc,
  BlogReadingProgressBar,
  BlogTableOfContents,
  type TocHeading,
} from '@/components/BlogTableOfContents';
import { SITE, whatsappUrl } from '@/data/siteConfig';
import { BLOGS, getBlogBySlug, resolveCommercialUrl } from '@/lib/catalog';
import { SHARED_LOCAL_SCHEMA, SHARED_ORG_SCHEMA, breadcrumbSchema, faqPageSchema } from '@/lib/schema';

export function generateStaticParams() {
  return BLOGS.map((b) => ({ slug: b.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const b = getBlogBySlug(slug);
  if (!b) return { title: 'Article Not Found | Fludio' };

  const title = b.seoTitle || `${b.title} | Fludio Blog`;
  const rawDesc = b.metaDescription || b.description.slice(0, 155);
  const description = rawDesc.length > 160 ? `${rawDesc.slice(0, 157).trimEnd()}...` : rawDesc;

  return {
    title,
    description,
    alternates: { canonical: `${SITE.url}/fountain-engineering-blog/${b.id}` },
    openGraph: {
      type: 'article',
      title,
      description,
      url: `${SITE.url}/fountain-engineering-blog/${b.id}`,
      images: [{ url: b.imageUrl, alt: b.title }],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const b = getBlogBySlug(slug);
  if (!b) notFound();

  const canonicalUrl = `${SITE.url}/fountain-engineering-blog/${b.id}`;
  const commercialUrl = resolveCommercialUrl(b.targetCommercialUrl);
  const relatedBlogs = BLOGS.filter((item) => item.id !== b.id && item.category === b.category).slice(0, 3);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: b.h1 || b.title,
    description: b.metaDescription || b.description,
    image: `${SITE.url}${b.imageUrl}`,
    datePublished: b.publishedDate || '2026-11-28',
    dateModified: '2026-11-28',
    author: { '@type': 'Organization', name: b.author || SITE.name },
    publisher: { '@id': `${SITE.url}/#organization` },
    mainEntityOfPage: canonicalUrl,
  };

  const jsonLd: Record<string, unknown>[] = [
    SHARED_ORG_SCHEMA,
    SHARED_LOCAL_SCHEMA,
    breadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Fountain Guides', url: '/fountain-engineering-blog' },
      { name: b.title, url: `/fountain-engineering-blog/${b.id}` },
    ]),
    articleSchema,
  ];
  if (b.faqs && b.faqs.length > 0) {
    jsonLd.push(faqPageSchema(b.faqs));
  }

  const tableHeaders = b.tableData?.headers || b.tableData?.columns || [];
  const tableRows = b.tableData?.rows || [];

  // Build full Table of Contents items matching every anchor on the page
  const tocHeadings: TocHeading[] = [];
  if (b.intro) {
    tocHeadings.push({ id: 'overview', label: 'Overview' });
  }
  if (b.sections && b.sections.length > 0) {
    b.sections.forEach((sec, idx) => {
      tocHeadings.push({
        id: `section-${idx + 1}`,
        label: sec.heading || sec.title || `Section ${idx + 1}`,
      });
    });
  }
  if (tableHeaders.length > 0 && tableRows.length > 0) {
    tocHeadings.push({ id: 'comparison-table', label: 'Quick Comparison Table' });
  }
  if (b.faqs && b.faqs.length > 0) {
    tocHeadings.push({ id: 'common-questions', label: 'Common Questions' });
  }
  if (b.conclusion) {
    tocHeadings.push({ id: 'key-takeaway', label: 'Key Takeaway' });
  }

  return (
    <div className="w-full flex flex-col items-center bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Fixed Top Reading Progress Bar */}
      <BlogReadingProgressBar />

      {/* =====================================================================
          1. DEDICATED BLOG HERO: HEADING + FEATURE IMAGE SIDE-BY-SIDE
          ===================================================================== */}
      <section className="w-full max-w-[1440px] mx-auto px-3 sm:px-8 pt-2.5 sm:pt-4">
        <div
          className="w-full rounded-[22px] sm:rounded-[34px] overflow-hidden text-white"
          style={{
            background: 'linear-gradient(125deg, #082633 0%, #061c26 58%, #04131a 100%)',
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center px-6 sm:px-10 lg:px-14 py-9 sm:py-12 lg:py-14">
            {/* Left: Breadcrumbs, Meta, H1 Heading & Summary */}
            <div className="lg:col-span-7 space-y-5">
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-1.5 text-[12px] text-white/65"
              >
                <Link href="/" className="hover:text-[#9ee4ee] transition-colors">
                  Home
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-white/40" aria-hidden="true" />
                <Link href="/fountain-engineering-blog" className="hover:text-[#9ee4ee] transition-colors">
                  Fountain Guides
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-white/40" aria-hidden="true" />
                <span className="text-[#9ee4ee] font-semibold line-clamp-1">{b.category}</span>
              </nav>

              <h1 className="text-[28px] sm:text-[38px] lg:text-[44px] font-semibold text-white leading-[1.1] tracking-[-0.035em]">
                {b.h1 || b.title}
              </h1>

              <p className="text-[15px] sm:text-[16px] text-white/80 leading-[1.65] max-w-[640px]">
                {b.description}
              </p>

              {/* Clean Meta Strip */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-[13px] text-white/75 border-t border-white/15 pt-4">
                <span className="font-semibold text-[#9ee4ee]">{b.category}</span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#9ee4ee]" aria-hidden="true" />
                  <span>{b.readTime}</span>
                </span>
                {b.publishedDate && (
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#9ee4ee]" aria-hidden="true" />
                    <span>{b.publishedDate}</span>
                  </span>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={whatsappUrl(`Hi Fludio, I read your guide "${b.title}" and need fountain advice.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[8px] bg-[#d9f0f4] hover:bg-white text-[#082633] text-[13px] font-bold transition-colors"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <Link
                  href="/fountain-engineering-blog"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-[8px] bg-white/10 hover:bg-white/20 border border-white/20 text-white text-[13px] font-semibold transition-colors"
                >
                  <ArrowLeft className="w-4 h-4 text-[#9ee4ee]" aria-hidden="true" />
                  <span>All Guides</span>
                </Link>
              </div>
            </div>

            {/* Right: Crisp Feature Image inside the Hero */}
            <div className="lg:col-span-5">
              <div className="relative rounded-[18px] sm:rounded-[22px] overflow-hidden border border-white/15 bg-[#04131a] aspect-[16/11] shadow-2xl">
                <img
                  src={b.imageUrl}
                  alt={b.title}
                  width={760}
                  height={520}
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. TWO-COLUMN BLOG BODY: FIT-TO-SCREEN STICKY TOC + ARTICLE CONTENT
          ===================================================================== */}
      <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-8 py-10 sm:py-14">
        {/* Mobile Sticky TOC Bar (sticks for full article height) */}
        {tocHeadings.length > 0 && <BlogMobileToc headings={tocHeadings} />}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Desktop Sticky Fit-to-Screen Table of Contents Column */}
          {tocHeadings.length > 0 && (
            <div className="hidden lg:block lg:col-span-4 xl:col-span-3 lg:order-1">
              <BlogTableOfContents
                headings={tocHeadings}
                articleTitle={b.title}
                readTime={b.readTime}
              />
            </div>
          )}

          {/* Main Article Reading Column */}
          <article
            id="blog-article-content"
            className={`${
              tocHeadings.length > 0 ? 'lg:col-span-8 xl:col-span-9' : 'lg:col-span-12 max-w-4xl mx-auto'
            } lg:order-2 space-y-8`}
          >
            {/* Intro / Overview */}
            {b.intro && (
              <section
                id="overview"
                className="bg-[#f3f6f7] border border-[#dde3e6] rounded-[18px] p-6 sm:p-8 scroll-mt-28"
              >
                <p className="text-[15px] sm:text-[17px] text-[#101713] leading-[1.75]">
                  {b.intro}
                </p>
              </section>
            )}

            {/* Article Sections */}
            {b.sections && b.sections.length > 0 && (
              <div className="space-y-6">
                {b.sections.map((sec, idx) => {
                  const heading = sec.heading || sec.title || `Section ${idx + 1}`;
                  const bullets = sec.bullets || sec.list || [];
                  return (
                    <section
                      key={idx}
                      id={`section-${idx + 1}`}
                      className="bg-white border border-[#dde3e6] rounded-[18px] p-6 sm:p-8 space-y-4 scroll-mt-28"
                    >
                      <h2 className="text-[22px] sm:text-[26px] font-semibold text-[#101713] tracking-[-0.025em] leading-[1.2]">
                        {heading}
                      </h2>
                      {sec.content && (
                        <p className="text-[15px] sm:text-[16px] text-[#455156] leading-[1.75] whitespace-pre-line">
                          {sec.content}
                        </p>
                      )}
                      {sec.paragraphs &&
                        sec.paragraphs.map((para, pIdx) => (
                          <p key={pIdx} className="text-[15px] sm:text-[16px] text-[#455156] leading-[1.75]">
                            {para}
                          </p>
                        ))}
                      {bullets.length > 0 && (
                        <ul className="space-y-2.5 pt-2">
                          {bullets.map((item, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-2.5 text-[15px] text-[#101713] leading-[1.6]">
                              <CheckCircle2 className="w-4 h-4 text-[#006876] shrink-0 mt-1" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </section>
                  );
                })}
              </div>
            )}

            {/* Quick Comparison Table */}
            {tableHeaders.length > 0 && tableRows.length > 0 && (
              <section
                id="comparison-table"
                className="bg-white border border-[#dde3e6] rounded-[18px] overflow-hidden scroll-mt-28"
              >
                <div className="px-6 py-4 bg-[#082633] text-white">
                  <h2 className="text-[18px] sm:text-[20px] font-semibold tracking-[-0.02em]">
                    Quick Comparison Table
                  </h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-[13px] sm:text-[14px]">
                    <thead className="bg-[#f3f6f7] text-[#101713] font-semibold border-b border-[#dde3e6]">
                      <tr>
                        {tableHeaders.map((h, i) => (
                          <th key={i} className="px-5 py-3.5">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#dde3e6]">
                      {tableRows.map((row, rIdx) => (
                        <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-[#f3f6f7]/50'}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-5 py-3.5 ${
                                cIdx === 0 ? 'font-semibold text-[#101713]' : 'text-[#5a676c]'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Direct Pune Factory CTA */}
            {commercialUrl && (
              <section className="bg-[#082633] text-white rounded-[18px] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="space-y-1.5">
                  <span className="text-[#9ee4ee] text-[11px] font-bold uppercase tracking-[0.12em] block">
                    Direct From Our Pune Factory
                  </span>
                  <h2 className="text-[20px] sm:text-[22px] font-semibold tracking-[-0.02em]">
                    {b.targetCommercialAnchor || 'Explore Fludio Fountain Products'}
                  </h2>
                  <p className="text-[14px] text-white/75 leading-[1.6]">
                    Direct Pune factory prices, clear layout drawings, and complete installation across India.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <Link
                    href={commercialUrl}
                    className="bg-[#d9f0f4] hover:bg-white text-[#082633] font-bold px-5 py-3 rounded-[8px] text-[13px] inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>View Product Details</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={whatsappUrl(`Hi Fludio, I read "${b.title}" and would like a project quote.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-4 py-3 rounded-[8px] text-[13px] inline-flex items-center gap-1.5 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </section>
            )}

            {/* Common Questions */}
            {b.faqs && b.faqs.length > 0 && (
              <section
                id="common-questions"
                className="bg-white border border-[#dde3e6] rounded-[18px] p-6 sm:p-8 space-y-4 scroll-mt-28"
              >
                <h2 className="text-[22px] sm:text-[24px] font-semibold text-[#101713] tracking-[-0.025em]">
                  Common Questions Answered
                </h2>
                <div className="space-y-3">
                  {b.faqs.map((faq, idx) => (
                    <details
                      key={idx}
                      open={idx === 0}
                      className="border border-[#dde3e6] rounded-[12px] p-4 sm:p-5 bg-[#f3f6f7]/60"
                    >
                      <summary className="font-semibold text-[#101713] text-[15px] cursor-pointer">
                        {faq.question}
                      </summary>
                      <p className="text-[14px] sm:text-[15px] text-[#5a676c] leading-[1.65] mt-3 pt-3 border-t border-[#dde3e6]">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* Key Takeaway */}
            {b.conclusion && (
              <section
                id="key-takeaway"
                className="bg-[#f3f6f7] border border-[#dde3e6] rounded-[18px] p-6 sm:p-8 scroll-mt-28 space-y-2.5"
              >
                <h2 className="text-[20px] sm:text-[22px] font-semibold text-[#101713] tracking-[-0.02em]">
                  Key Takeaway
                </h2>
                <p className="text-[15px] sm:text-[16px] text-[#455156] leading-[1.75]">
                  {b.conclusion}
                </p>
              </section>
            )}

            {/* Related Guides */}
            {relatedBlogs.length > 0 && (
              <section className="space-y-4 pt-6 border-t border-[#dde3e6]">
                <h2 className="text-[20px] sm:text-[22px] font-semibold text-[#101713] tracking-[-0.02em]">
                  More Guides in {b.category}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {relatedBlogs.map((rel) => (
                    <Link
                      key={rel.id}
                      href={`/fountain-engineering-blog/${rel.id}`}
                      className="bg-white border border-[#dde3e6] hover:border-[#006876] rounded-[14px] p-5 transition-colors flex flex-col justify-between gap-3 group"
                    >
                      <h3 className="text-[15px] font-semibold text-[#101713] group-hover:text-[#006876] line-clamp-2 leading-snug transition-colors">
                        {rel.title}
                      </h3>
                      <span className="text-[12px] font-bold text-[#006876] inline-flex items-center gap-1">
                        <span>Read Guide</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </article>
        </div>
      </div>
    </div>
  );
}
