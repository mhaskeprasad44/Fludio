import type { Metadata } from 'next';
import { Clock, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import { ContactFormClient } from '@/components/ContactFormClient';
import { EngineeringCertifications } from '@/components/EngineeringCertifications';
import { SITE, whatsappUrl } from '@/data/siteConfig';
import { SHARED_LOCAL_SCHEMA, SHARED_ORG_SCHEMA, breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Contact Fludio Water Fountain Experts Pune | Request 24h CAD & BOQ',
  description:
    'Contact Fludio Water Solutions Pune (+91 85307 53091) for turnkey musical fountain BOQ, AutoCAD hydraulic sizing, IP68 underwater LED lights, and PAN India execution.',
  alternates: { canonical: `${SITE.url}/contact-water-fountain-experts` },
};

export default function ContactPage() {
  const jsonLd = [
    SHARED_ORG_SCHEMA,
    SHARED_LOCAL_SCHEMA,
    breadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Contact Us', url: '/contact-water-fountain-experts' },
    ]),
  ];

  return (
    <div className="w-full bg-surface">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeroBanner
        title="Contact Fludio Water Fountain Experts"
        subtitle="Share your pool size, photo, or fountain idea to get free design guidance and a clear price quote within 24 hours."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
      />

      <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-8 py-10 md:py-14 space-y-14 sm:space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
              <span className="text-cyan-700 text-xs font-bold uppercase tracking-wider block mb-2">
                Pune Factory &amp; Office
              </span>
              <h2 className="font-headline text-xl sm:text-2xl font-bold text-slate-900 mb-4">
                Fludio Water Solutions, Pune
              </h2>

              <div className="space-y-4 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-cyan-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong className="text-slate-900 block">Manufacturing Facility Address:</strong>
                    <span>
                      {SITE.address.street}, {SITE.address.city} - {SITE.address.postalCode}, {SITE.address.state},{' '}
                      {SITE.address.country}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-cyan-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong className="text-slate-900 block">Phone Numbers:</strong>
                    <span>
                      <a href={SITE.phoneHref} className="hover:text-secondary font-semibold">
                        {SITE.phoneDisplay}
                      </a>{' '}
                      / {SITE.phoneSecondary}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-cyan-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong className="text-slate-900 block">Direct Email:</strong>
                    <a href={`mailto:${SITE.email}`} className="text-cyan-700 font-semibold hover:underline">
                      {SITE.email}
                    </a>{' '}
                    /{' '}
                    <a href={`mailto:${SITE.emailSecondary}`} className="text-cyan-700 font-semibold hover:underline">
                      {SITE.emailSecondary}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-cyan-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong className="text-slate-900 block">Working Hours:</strong>
                    <span>Mon - Sat: 9:00 AM - 6:30 PM (24/7 Emergency Support for AMC Clients)</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col gap-3">
                <a
                  href={whatsappUrl('Hi Fludio, I would like to discuss a water fountain project.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-4 rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 text-xs sm:text-sm"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                  WhatsApp Instant Chat
                </a>
                <a
                  href={SITE.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-bold py-3 px-4 rounded-xl shadow-2xs transition-all flex items-center justify-center gap-2 text-xs sm:text-sm"
                >
                  <MapPin className="w-4 h-4 text-cyan-700 shrink-0" aria-hidden="true" />
                  Open Google Maps Location
                </a>
              </div>
            </div>

            <div className="bg-cyan-50 border border-cyan-200 rounded-2xl p-6">
              <h3 className="font-bold text-cyan-950 text-base mb-2">Have a Site Photo or Drawing?</h3>
              <p className="text-xs text-cyan-900 leading-relaxed mb-3">
                For a faster quote, simply share your pool size, water depth, or site photo with our Pune team on WhatsApp or email.
              </p>
              <span className="text-[11px] font-mono text-cyan-700 font-bold">
                Accepted Files: Photo, PDF, AutoCAD (DWG/DXF), Revit
              </span>
            </div>
          </div>

          {/* Interactive Enquiry Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-xs">
            <span className="text-cyan-700 text-xs font-bold uppercase tracking-wider block mb-2">
              Free Quote Enquiry
            </span>
            <h2 className="font-headline text-2xl font-bold text-slate-900 mb-2">
              Get a Free Fountain Quote &amp; Design Plan
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mb-6">
              Fill in your project details below and our Pune fountain expert will get back to you within 24 hours.
            </p>
            <ContactFormClient />
          </div>
        </div>

        <EngineeringCertifications />
      </div>
    </div>
  );
}
