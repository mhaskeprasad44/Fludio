import type { Metadata } from 'next';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import { EngineeringCertifications } from '@/components/EngineeringCertifications';
import { SITE, whatsappUrl } from '@/data/siteConfig';
import { SHARED_LOCAL_SCHEMA, SHARED_ORG_SCHEMA, breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'About Fludio Water Solutions | Pune Fountain Engineering Works',
  description:
    'Discover Fludio Water Solutions in Pune: in-house CNC SS304L/316L fountain manufacturing, IP68 hydrostatic immersion testing, and 300+ PAN India installations.',
  alternates: { canonical: `${SITE.url}/about-water-fountain-engineers` },
};

export default function AboutPage() {
  const jsonLd = [
    SHARED_ORG_SCHEMA,
    SHARED_LOCAL_SCHEMA,
    breadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'About Fludio Works', url: '/about-water-fountain-engineers' },
    ]),
  ];

  return (
    <div className="w-full bg-surface">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeroBanner
        title="About Fludio Water Solutions"
        subtitle="Pune-based water fountain manufacturer building rust-proof stainless steel fountains, waterproof IP68 LED lights, and musical dancing shows for 300+ projects across India."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About Us' }]}
      />

      <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-8 py-10 md:py-14 space-y-14 sm:space-y-16">
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="font-headline text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight mb-4">
                Trusted Fountain Manufacturing from Pune, Maharashtra
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4">
                Based at Khedekar Industrial Estate, Narhe Dhayari Road, Pune, Fludio Water Solutions is one of India&apos;s trusted musical and decorative fountain manufacturers.
              </p>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                Our Pune workshop has CNC machines, stainless steel welding setups, and deep underwater testing tanks. Unlike traders who resell cheap imported parts, we build and test our fountain nozzles, lights, and control panels in-house so they last long in Indian water and weather conditions.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-3 border-t border-slate-100">
                <div>
                  <div className="text-2xl font-extrabold text-cyan-700">10+</div>
                  <div className="text-xs text-slate-500 font-medium">Years Experience</div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-cyan-700">300+</div>
                  <div className="text-xs text-slate-500 font-medium">PAN India Projects</div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-cyan-700">100%</div>
                  <div className="text-xs text-slate-500 font-medium">SS304L/316L Steel</div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-cyan-700">5.0 ★</div>
                  <div className="text-xs text-slate-500 font-medium">Client Rating</div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                <h3 className="font-bold text-slate-900 text-base mb-2">
                  100% Rust-Proof Stainless Steel (SS304L &amp; SS316L)
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  We use genuine stainless steel for every pipe and nozzle, properly finished to prevent rust even in chlorinated pools, hard borewell water, and coastal cities.
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                <h3 className="font-bold text-slate-900 text-base mb-2">
                  Easy DMX 512 Music Control (Zero Lock-In)
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  We never use locked or proprietary controllers. Our musical fountains use standard DMX 512 with Siemens and Schneider parts—so spare parts are easy to get and there are no yearly software fees.
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                <h3 className="font-bold text-slate-900 text-base mb-2">
                  Waterproof IP68 Underwater Testing
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Every underwater LED light and cable box is water-tested in our Pune pressure tank up to 10 meters depth so there is never any water leakage.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-r from-slate-900 to-cyan-950 text-white rounded-2xl p-8 sm:p-12 shadow-xl">
          <div className="max-w-3xl">
            <span className="text-cyan-400 text-xs font-bold uppercase tracking-wider block mb-2">
              Factory Visit &amp; Live Demo
            </span>
            <h2 className="font-headline text-2xl sm:text-3xl font-extrabold mb-4">
              Visit Our Pune Factory
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
              Architects, builders, hotel owners, and municipal officers are welcome to visit our Narhe Dhayari workshop in Pune. Check our stainless steel quality, watch live fountain nozzle demos, and see how our musical control panels are built.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href={whatsappUrl('Hi Fludio, I would like to schedule a visit to your Pune factory.')}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-6 py-3 rounded-lg shadow transition-all text-xs sm:text-sm"
              >
                Book Factory Visit on WhatsApp
              </a>
              <a
                href={SITE.phoneHref}
                className="border border-slate-600 hover:border-slate-400 text-white font-semibold px-6 py-3 rounded-lg transition-all text-xs sm:text-sm"
              >
                Call Pune Office: {SITE.phoneDisplay}
              </a>
            </div>
          </div>
        </section>

        <EngineeringCertifications />
      </div>
    </div>
  );
}
