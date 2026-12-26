import type { Metadata } from 'next';
import { ArrowUpRight, Download } from 'lucide-react';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import { EngineeringCertifications } from '@/components/EngineeringCertifications';
import { SITE, whatsappUrl } from '@/data/siteConfig';
import { SERVICES } from '@/lib/catalog';
import { SHARED_LOCAL_SCHEMA, SHARED_ORG_SCHEMA, breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Turnkey Fountain Design, Engineering & Installation Services India | Fludio',
  description:
    '5-stage turnkey water fountain EPC services in India: AutoCAD hydraulic sizing, BIM Revit modeling, SS304L fabrication in Pune, site commissioning & lifetime AMC.',
  alternates: { canonical: `${SITE.url}/fountain-design-installation-services` },
};

export default function ServicesPage() {
  const jsonLd = [
    SHARED_ORG_SCHEMA,
    SHARED_LOCAL_SCHEMA,
    breadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Solutions & Services', url: '/fountain-design-installation-services' },
    ]),
  ];

  const stages = [
    {
      num: '01',
      title: 'Site Visit & Water Planning',
      desc: 'We check your pool size, calculate pump power and spray height, ensure zero water splash outside, and share a clear power and budget plan.',
      tag: 'Week 1: Site Check & Plan',
    },
    {
      num: '02',
      title: 'Drawings & 3D Design Preview',
      desc: 'Complete 2D civil and plumbing drawings, 3D layout view, simple electrical wiring diagrams, and a preview of your dancing water show.',
      tag: 'Week 2: Design Drawings',
    },
    {
      num: '03',
      title: 'Manufacturing at Pune Factory',
      desc: 'We craft stainless steel nozzles and pipe rings in-house, seal waterproof IP68 LED lights, assemble control panels, and water-test everything.',
      tag: 'Week 3–4: Factory Build',
    },
    {
      num: '04',
      title: 'Site Installation & Testing',
      desc: 'Our team fits all pipes and nozzles on site, runs safe low-voltage cables, programs your music and lighting shows, and trains your staff.',
      tag: 'Week 5–6: Final Handover',
    },
    {
      num: '05',
      title: 'Regular Care & Spare Parts',
      desc: 'Yearly maintenance plans with regular nozzle cleaning, water quality checks, and fast 24–48 hour technician support anywhere in India.',
      tag: 'Long-Term Support Across India',
    },
  ];

  const scopeRows = [
    {
      pkg: 'Fountain Design & Pipe Layout',
      fludio: 'Complete water flow planning, pump sizing, pipe layout drawings, and electrical load details.',
      client: 'Share basic site map, pool space dimensions, and architectural approval.',
    },
    {
      pkg: 'Civil Pool Basin & Pump Room',
      fludio: 'Provide exact civil cutout drawings, water tank sizes, and pipe entry markings.',
      client: 'Build the RCC water pool, waterproofing, tile work, and pump room.',
    },
    {
      pkg: 'Fountain Parts & Supply',
      fludio: 'Make and supply stainless steel nozzles, pipe rings, waterproof IP68 LED lights, pumps, and control panels.',
      client: 'Provide safe unloading and lockable storage space at site before fitting.',
    },
    {
      pkg: 'Electricity & Water Connection',
      fludio: 'Provide wiring diagram, cable list, panel connections, and safe low-voltage power drivers.',
      client: 'Provide 3-phase power supply, earthing, fresh water refill pipe, and drain outlet.',
    },
    {
      pkg: 'Fitting, Setup & Training',
      fludio: 'Complete on-site fitting, accurate water jet alignment, music & light programming, and staff training.',
      client: 'Fill pool with clean filtered water and provide ladder/scaffolding if needed.',
    },
  ];

  return (
    <div className="w-full bg-surface">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeroBanner
        title="Fountain Design, Manufacturing & Installation Services"
        subtitle="Complete start-to-finish fountain work—design drawings, Pune factory manufacturing, All-India installation, and reliable maintenance."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Solutions & Services' }]}
      />

      <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-8 py-10 md:py-14 space-y-14 sm:space-y-16">
        {/* All 6 Core Fountain Solutions & Services */}
        <section className="space-y-8">
          <div className="max-w-3xl space-y-2">
            <h2 className="font-headline text-2xl sm:text-3xl font-extrabold text-[#101713] tracking-tight">
              Our Core Fountain Solutions &amp; Services
            </h2>
            <p className="text-[#5a676c] text-sm sm:text-base leading-relaxed">
              Complete fountain solutions across India—musical dancing fountains, walk-in dry decks, lake aerators, waterproof lights, and smart DMX 512 controls.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((svc) => (
              <div
                key={svc.id}
                className="bg-white border border-[#dde3e6] hover:border-[#006876] rounded-[16px] overflow-hidden transition-colors flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-48 bg-[#082633] overflow-hidden">
                    <img
                      src={svc.imageUrl}
                      alt={svc.title}
                      width={480}
                      height={300}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 space-y-2.5">
                    <h3 className="text-[19px] font-semibold text-[#101713] group-hover:text-[#006876] tracking-[-0.02em] leading-snug transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-[14px] text-[#5a676c] leading-[1.6]">
                      {svc.description}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 border-t border-[#dde3e6]/70">
                  <a
                    href={whatsappUrl(`Hi Fludio, I would like to inquire about ${svc.title}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.08em] text-[#006876] hover:text-[#101713] transition-colors"
                  >
                    <span>Enquire for Quote</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-xs">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="font-headline text-2xl sm:text-3xl font-extrabold text-slate-900">
              Our 5-Step Fountain Setup Process
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Simple, clear steps from your first idea to drawings, Pune factory manufacturing, installation, and long-term maintenance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
            {stages.map((st) => (
              <div
                key={st.num}
                className="p-5 bg-slate-50 border border-slate-200 rounded-xl flex flex-col justify-between"
              >
                <div>
                  <span className="block w-8 h-[2px] bg-[#006876] mb-4" aria-hidden="true" />
                  <h3 className="font-bold text-slate-900 text-base mb-2">{st.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-3">{st.desc}</p>
                </div>
                <span className="text-[11px] font-bold text-[#006876]">
                  {st.tag}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Scope Matrix */}
        <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
          <div className="px-6 py-5 bg-gradient-to-r from-slate-900 to-cyan-950 text-white">
            <span className="text-cyan-400 text-xs font-bold uppercase tracking-wider block mb-1">
              Clear Work Division
            </span>
            <h2 className="font-headline text-xl sm:text-2xl font-bold">
              Who Does What (Fludio Team vs. Your Civil Contractor)
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm mt-1">
              Clear responsibility sharing so your site work runs smoothly without confusion or delays.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-700">
              <thead className="bg-slate-100 text-slate-800 font-bold uppercase text-xs">
                <tr>
                  <th className="px-6 py-4">Work Area</th>
                  <th className="px-6 py-4 bg-cyan-50 text-cyan-950 border-x border-cyan-200">
                    What Fludio Handles
                  </th>
                  <th className="px-6 py-4">What Client / Civil Contractor Handles</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {scopeRows.map((row) => (
                  <tr key={row.pkg} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-semibold text-slate-900">{row.pkg}</td>
                    <td className="px-6 py-4 bg-cyan-50/50 font-semibold text-cyan-950 border-x border-cyan-100">
                      {row.fludio}
                    </td>
                    <td className="px-6 py-4 text-slate-600">{row.client}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Consultation CTA */}
        <section className="bg-gradient-to-br from-slate-900 via-slate-950 to-cyan-950 text-white rounded-2xl p-6 sm:p-10 border border-cyan-800/40 shadow-xl">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-8 pb-6 border-b border-white/10">
            <div>
              <span className="text-cyan-400 text-xs font-bold uppercase tracking-wider block mb-1">
                Free Design &amp; Price Consultation
              </span>
              <h2 className="font-headline text-xl sm:text-2xl lg:text-3xl font-extrabold text-white">
                Need Fountain Drawings or a Complete Cost Estimate?
              </h2>
              <p className="text-slate-300 text-sm mt-1 max-w-2xl">
                Our Pune team shares free layout drawings, power details, and a clear item-by-item price quote within 24 hours.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={whatsappUrl('Hi Fludio, I have a project and need fountain design and pricing details.')}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold px-5 py-3 rounded-xl shadow-md transition-all inline-flex items-center gap-2"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </a>
              <a
                href={`mailto:${SITE.email}?subject=Fountain%20Project%20Enquiry`}
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-semibold px-4 py-3 rounded-xl transition-all"
              >
                Email Project Details
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 bg-white/5 border border-white/10 rounded-xl">
              <h3 className="font-bold text-white text-base mb-2">Malls, Parks &amp; Smart City Plazas</h3>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                Walk-in dry deck fountains and musical dancing shows that attract families and make public spaces lively.
              </p>
              <span className="text-xs font-semibold text-cyan-300">
                • Attracts more visitors • Safe walk-in floor design
              </span>
            </div>
            <div className="p-5 bg-white/5 border border-white/10 rounded-xl">
              <h3 className="font-bold text-white text-base mb-2">Hotels, Resorts &amp; Farmhouses</h3>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                Smooth glass-like jumping water jets, stainless steel waterfalls, and warm underwater LED lights for a luxury look.
              </p>
              <span className="text-xs font-semibold text-cyan-300">
                • Natural cooling feel • Calm, relaxing water sound
              </span>
            </div>
            <div className="p-5 bg-white/5 border border-white/10 rounded-xl">
              <h3 className="font-bold text-white text-base mb-2">Township Lakes &amp; Ponds</h3>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                Floating lake aerators, tall center fountains, and solar aerators that keep lake water fresh, clean, and algae-free.
              </p>
              <span className="text-xs font-semibold text-cyan-300">
                • Adds fresh oxygen • Stops green algae &amp; odour
              </span>
            </div>
          </div>
        </section>

        <EngineeringCertifications />
      </div>
    </div>
  );
}
