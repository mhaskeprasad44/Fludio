import Link from 'next/link';
import { ArrowRight, CheckCircle2, MapPin, MessageSquare, Phone } from 'lucide-react';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import { EngineeringCertifications } from '@/components/EngineeringCertifications';
import { SpecifierResources } from '@/components/SpecifierResources';
import { REGIONAL_HUB_LINKS, SITE, whatsappUrl } from '@/data/siteConfig';
import { PRODUCTS, getProductSlug, type RegionalHub } from '@/lib/catalog';
import { SHARED_LOCAL_SCHEMA, SHARED_ORG_SCHEMA, breadcrumbSchema, faqPageSchema } from '@/lib/schema';

export function RegionalHubTemplate({ hub }: { hub: RegionalHub }) {
  const canonicalUrl = `${SITE.url}/${hub.path}`;
  const featuredProducts = PRODUCTS.slice(0, 6);

  const jsonLd = [
    SHARED_ORG_SCHEMA,
    SHARED_LOCAL_SCHEMA,
    breadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: hub.city, url: `/${hub.path}` },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: hub.h1,
      provider: { '@id': `${SITE.url}/#organization` },
      areaServed: { '@type': 'Place', name: hub.city },
      description: hub.desc,
      url: canonicalUrl,
    },
    faqPageSchema(hub.faqs),
  ];

  return (
    <div className="w-full bg-surface">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHeroBanner
        eyebrow={`PAN India Regional Engineering Hub • ${hub.city}`}
        title={hub.h1}
        subtitle={hub.sub}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: hub.city }]}
      />

      <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-8 py-10 md:py-14 space-y-14">
        {/* Local Coverage & Highlights */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-2xs space-y-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-secondary">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              Service Coverage: {hub.city}
            </div>
            <h2 className="font-headline text-2xl font-extrabold text-primary">
              Complete Fountain Design &amp; Installation in {hub.city}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">{hub.desc}</p>
            <div className="space-y-2.5 pt-2">
              {hub.highlights.map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl space-y-5">
            <span className="text-cyan-400 text-xs font-bold uppercase tracking-wider block">
              Direct Pune Factory Team
            </span>
            <h3 className="font-headline text-xl font-bold">
              Book Site Visit &amp; Free Quote in {hub.city}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Share your pool size or basic idea to get free design guidance, pump details, and direct factory pricing from our Pune team.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href={whatsappUrl(`Hi Fludio, I need a fountain quote for a project in ${hub.city}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold py-3 px-4 rounded-xl text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                Enquire on WhatsApp ({hub.city})
              </a>
              <a
                href={SITE.phoneHref}
                className="w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold py-3 px-4 rounded-xl text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                Call {SITE.phoneDisplay}
              </a>
            </div>
          </div>
        </section>

        {/* Featured Systems for Region */}
        <section>
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="font-headline text-2xl font-extrabold text-primary">
                Popular Fountain Systems in {hub.city}
              </h2>
            </div>
            <Link
              href="/water-fountain-products"
              className="text-xs font-bold text-secondary hover:text-primary inline-flex items-center gap-1"
            >
              All 37 Products <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((p) => (
              <Link
                key={p.id}
                href={`/water-fountain-products/${getProductSlug(p)}`}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-2xs hover:shadow-md hover:border-secondary/40 transition-all group"
              >
                <div className="h-40 bg-slate-900 overflow-hidden">
                  <img
                    src={p.imageUrl}
                    alt={p.title}
                    width={420}
                    height={220}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-headline text-sm font-bold text-primary group-hover:text-secondary mb-1">
                    {p.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2">{p.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Regional FAQs */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-2xs">
          <h2 className="font-headline text-xl sm:text-2xl font-extrabold text-primary mb-6">
            Common Questions — {hub.city} Fountains
          </h2>
          <div className="space-y-4">
            {hub.faqs.map((f, idx) => (
              <details
                key={idx}
                open={idx === 0}
                className="border border-slate-200 rounded-xl p-5 bg-slate-50/60"
              >
                <summary className="font-bold text-slate-900 text-sm sm:text-base cursor-pointer">
                  {f.question}
                </summary>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-3 pt-3 border-t border-slate-200">
                  {f.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Other PAN India Hubs */}
        <section className="bg-surface-container-low rounded-2xl border border-outline-variant/20 p-6">
          <h3 className="font-headline text-sm font-bold text-primary mb-3">
            Other Cities We Serve Across India
          </h3>
          <div className="flex flex-wrap gap-2">
            {REGIONAL_HUB_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold border transition-colors ${
                  link.href === `/${hub.path}`
                    ? 'bg-primary text-white border-primary'
                    : 'bg-white text-primary border-outline-variant/40 hover:border-secondary hover:text-secondary'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </section>

        <SpecifierResources subjectTitle={`Turnkey Fountain Systems in ${hub.city}`} />
        <EngineeringCertifications />
      </div>
    </div>
  );
}
