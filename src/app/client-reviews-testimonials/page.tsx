import type { Metadata } from 'next';
import { ExternalLink, Star } from 'lucide-react';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import { EngineeringCertifications } from '@/components/EngineeringCertifications';
import { SITE } from '@/data/siteConfig';
import { REVIEWS } from '@/lib/catalog';
import { SHARED_LOCAL_SCHEMA, SHARED_ORG_SCHEMA, breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Client Reviews & Testimonials (5.0 / 5.0 Verified) | Fludio India',
  description:
    'Read verified 5.0-star Google and Justdial reviews from commercial developers, landscape architects, resort owners, and municipal clients of Fludio Water Solutions.',
  alternates: { canonical: `${SITE.url}/client-reviews-testimonials` },
};

export default function ReviewsPage() {
  const jsonLd = [
    SHARED_ORG_SCHEMA,
    SHARED_LOCAL_SCHEMA,
    breadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Client Reviews', url: '/client-reviews-testimonials' },
    ]),
  ];

  return (
    <div className="w-full bg-surface">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeroBanner
        title="Client Reviews & Feedback"
        subtitle="Trusted by builders, hotel owners, architects, housing societies, and municipal corporations across Pune, Mumbai, Bengaluru, and India."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Client Reviews' }]}
      />

      <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-8 py-10 md:py-14 space-y-12">
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={SITE.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-white border border-slate-200 shadow-xs hover:shadow-md text-sm font-bold text-primary transition-all"
          >
            <span className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" aria-hidden="true" />
              ))}
            </span>
            <span>5.0 / 5.0 on Google Maps</span>
            <ExternalLink className="w-4 h-4 text-secondary" aria-hidden="true" />
          </a>

          <a
            href={SITE.justdialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-white border border-slate-200 shadow-xs hover:shadow-md text-sm font-bold text-primary transition-all"
          >
            <span className="px-2 py-0.5 rounded bg-[#ff5300] text-white text-xs font-extrabold">jd</span>
            <span>5.0 / 5.0 Justdial Verified</span>
            <ExternalLink className="w-4 h-4 text-secondary" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((r) => (
            <article
              key={r.id}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-slate-400">{r.date}</span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed mb-4">&ldquo;{r.text}&rdquo;</p>
                {r.projectTag && (
                  <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#006876] mb-4">
                    {r.projectTag}
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary text-white font-headline font-bold text-xs flex items-center justify-center shrink-0">
                  {r.avatarText}
                </div>
                <div>
                  <div className="font-headline font-bold text-sm text-slate-900">{r.author}</div>
                  <div className="text-xs text-slate-500">
                    {r.role} • {r.location}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <EngineeringCertifications />
      </div>
    </div>
  );
}
