import type { Metadata } from 'next';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import { FaqsCatalogClient } from '@/components/FaqsCatalogClient';
import { SITE, whatsappUrl } from '@/data/siteConfig';
import { FAQS } from '@/lib/catalog';
import { SHARED_LOCAL_SCHEMA, SHARED_ORG_SCHEMA, breadcrumbSchema, faqPageSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Water Fountain Engineering FAQs — Pricing, DMX 512, IP68 & AMC | Fludio',
  description:
    'Answers to 24 technical and commercial questions on turnkey musical fountain costs, SS304L vs 316L durability, IP68 lighting safety, civil scope, and PAN India AMC.',
  alternates: { canonical: `${SITE.url}/water-fountain-faqs` },
};

export default function FaqsPage() {
  const jsonLd = [
    SHARED_ORG_SCHEMA,
    SHARED_LOCAL_SCHEMA,
    breadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Engineering FAQs', url: '/water-fountain-faqs' },
    ]),
    faqPageSchema(FAQS),
  ];

  return (
    <div className="w-full bg-surface">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeroBanner
        title="Common Water Fountain Questions (FAQs)"
        subtitle="Simple, honest answers about fountain prices, rust-proof steel quality, safe underwater lights, civil work, and installation timelines."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'FAQs' }]}
      />

      <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-8 py-10 md:py-14 space-y-12">
        <FaqsCatalogClient faqs={FAQS} />

        <section className="bg-gradient-to-r from-slate-900 to-cyan-950 text-white rounded-2xl p-8 sm:p-10 text-center max-w-3xl mx-auto shadow-xl">
          <h2 className="font-headline text-xl sm:text-2xl font-bold mb-2">
            Still Have a Question About Your Fountain?
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm mb-6 max-w-xl mx-auto">
            Talk directly to our Pune team for free fountain advice, budget ideas, and nozzle recommendations.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={whatsappUrl('Hi Fludio, I have a question about a fountain project.')}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-5 py-2.5 rounded-lg text-xs sm:text-sm shadow transition-all"
            >
              Chat on WhatsApp ({SITE.phoneDisplay})
            </a>
            <a
              href={SITE.phoneHref}
              className="border border-slate-600 hover:border-slate-400 text-white font-semibold px-5 py-2.5 rounded-lg text-xs sm:text-sm transition-all"
            >
              Call Our Pune Team
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
