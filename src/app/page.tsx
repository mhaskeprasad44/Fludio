import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Droplets,
  ShieldCheck,
  Star,
  Wrench,
  Zap,
} from 'lucide-react';
import { GoogleLogoMark, PillActionLink, SectionPill } from '@/components/ClearflowPrimitives';
import { HomeVideoCarousel } from '@/components/HomeVideoCarousel';
import { HomeProductsCarousel, type HomeProductCardItem } from '@/components/HomeProductsCarousel';
import { HomeFaqAccordion } from '@/components/HomeFaqAccordion';
import { HomeQuickQuoteForm } from '@/components/HomeQuickQuoteForm';
import { ZaiwterProcessSlider, type ProcessStageItem } from '@/components/ZaiwterProcessSlider';
import { SITE } from '@/data/siteConfig';
import { HOMEPAGE_VIDEOS } from '@/data/homepageVideos';
import {
  BLOGS,
  FAQS,
  PRODUCTS,
  REVIEWS,
  getCategoryLabel,
  getNormalizedCategory,
  getProductSlug,
} from '@/lib/catalog';
import { SHARED_LOCAL_SCHEMA, SHARED_ORG_SCHEMA, WEBSITE_SCHEMA } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Musical Fountain Manufacturer & Solutions India | Fludio',
  description:
    'Fludio Pune engineers turnkey DMX 512 musical fountains, IP68 304L LED lights, dry deck plazas & fountain nozzles PAN India. Request CAD & BOQ in 24h.',
  alternates: {
    canonical: `${SITE.url}/`,
  },
};

export default function HomePage() {
  const productItems: HomeProductCardItem[] = PRODUCTS.map((p) => {
    const cat = getNormalizedCategory(p);
    return {
      id: p.id,
      slug: getProductSlug(p),
      title: p.title,
      description: p.description,
      imageUrl: p.imageUrl,
      category: cat,
      categoryLabel: getCategoryLabel(cat),
    };
  });

  const videoSchemas = HOMEPAGE_VIDEOS.map((v) => ({
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: v.title,
    description: v.desc,
    thumbnailUrl: `${SITE.url}${v.poster}`,
    contentUrl: `${SITE.url}${v.vid}`,
    embedUrl: `${SITE.url}/#hero-video-showcase-slider`,
    uploadDate: '2026-12-26T00:00:00+05:30',
    inLanguage: 'en-IN',
    publisher: { '@id': `${SITE.url}/#organization` },
  }));

  const jsonLd = [SHARED_ORG_SCHEMA, SHARED_LOCAL_SCHEMA, WEBSITE_SCHEMA, ...videoSchemas];

  const coreSolutions = [
    {
      num: '01',
      tag: 'Complete Setup • Musical Fountains',
      span: 'lg:col-span-7',
      title: 'Complete Fountain Projects',
      desc: 'End-to-end fountain design, piping, waterproof LED lighting, and music-synced dancing water shows built from start to finish.',
      href: '/fountain-design-installation-services',
      image: '/images/realtime-products/fludio-high-volume-aerator-fountain-nozzle-06.jpeg',
    },
    {
      num: '02',
      tag: 'IP68 304L • All-India Delivery',
      span: 'lg:col-span-5',
      title: 'Material Supply & Installation',
      desc: 'Rust-proof stainless steel nozzles, waterproof IP68 underwater lights, pumps, and fittings supplied and installed across India.',
      href: '/water-fountain-products',
      image: '/images/realtime-products/fludio-fountain-engineering-on-site-installation-pune-06.jpeg',
    },
    {
      num: '03',
      tag: 'Design Drawings • Govt & Private Projects',
      span: 'lg:col-span-5',
      title: 'Government & Private Fountain Consultancy',
      desc: 'Complete water layout drawings, pump sizing, and technical planning for government projects, builders, architects, and municipal gardens.',
      href: '/fountain-design-installation-services',
      image: '/images/realtime-products/fludio-fountain-engineering-on-site-installation-pune-01.jpeg',
    },
    {
      num: '04',
      tag: 'Safe 24V • Walk-In Floor Fountains',
      span: 'lg:col-span-7',
      title: 'Dry Deck Fountains',
      desc: 'Walk-in floor fountains where water jets rise directly from the ground—safe for kids and public plazas, with zero standing water.',
      href: '/water-fountain-products/interactive-dry-deck-solenoid-jet',
      image: '/images/video-posters/interactive-sub-surface-jets.webp',
    },
    {
      num: '05',
      tag: 'DMX 512 • Easy Music Control',
      span: 'lg:col-span-7',
      title: 'Musical Fountain Control Panels & Software',
      desc: 'Smart DMX 512 control panels built with trusted Siemens and Schneider parts so your fountain water and lights dance smoothly to any music.',
      href: '/water-fountain-products/dmx512-musical-fountain-control-panel',
      image: '/images/realtime-products/fludio-fountain-electrical-automation-panel-plc-vfd-01.jpeg',
    },
    {
      num: '06',
      tag: 'Clean Water • Solar & Floating',
      span: 'lg:col-span-5',
      title: 'Lake Aeration Systems',
      desc: 'Floating and solar-powered lake aerators that add fresh oxygen to lakes and ponds, keeping water clean, clear, and odour-free.',
      href: '/water-fountain-products/floating-lake-aerator-series',
      image: '/images/realtime-products/fludio-high-volume-aerator-fountain-nozzle-03.jpeg',
    },
  ];

  const fivePillars = [
    {
      num: '1',
      title: 'ISO Quality Certified',
      desc: 'Every stainless steel fountain part is carefully checked and tested at our Pune factory before dispatch.',
      href: '/about-water-fountain-engineers',
    },
    {
      num: '2',
      title: 'Rust-Proof SS304L Steel',
      desc: 'Heavy-duty stainless steel pipes and nozzles made to last for years without rusting, even in hard or salty water.',
      href: '/water-fountain-products',
    },
    {
      num: '3',
      title: 'Complete Start-to-Finish Work',
      desc: 'One trusted team handles everything—design drawings, factory manufacturing in Pune, installation, and final testing.',
      href: '/fountain-design-installation-services',
    },
    {
      num: '4',
      title: 'Direct Factory Pricing',
      desc: 'Buy directly from our Pune factory with zero middleman margin—get a clear price estimate within 24 hours.',
      href: '/contact-water-fountain-experts',
    },
    {
      num: '5',
      title: 'Easy Open-System Controls',
      desc: 'Standard DMX 512 controls using Siemens and Schneider parts—easy to maintain with no yearly software charges.',
      href: '/water-fountain-products/musical-dancing-fountain',
    },
  ];

  const fiveStages: ProcessStageItem[] = [
    {
      num: '01',
      tag: 'Week 1 • Site Visit & Planning',
      title: 'Site Survey & Water Planning',
      desc: 'We check your pool size, plan water height and pump power, prevent water splashing outside, and share a clear budget plan.',
      deliverables: [
        'Water flow & pump sizing plan',
        'Splash & wind safety spacing',
        'Pump room & water tank sizing',
        'Power requirement estimate',
      ],
      image: '/images/process/step-1-site-survey-planning.webp',
      imageAlt: 'Fludio engineers performing site survey and laser water planning at a courtyard fountain basin',
    },
    {
      num: '02',
      tag: 'Week 2 • Drawings & 3D Preview',
      title: 'Design Drawings & 3D Preview',
      desc: 'We provide clear civil and plumbing drawings, electrical wiring layouts, and a 3D preview of how your fountain will look and move.',
      deliverables: [
        'Civil & pipe cutout drawings',
        '3D design layout for approval',
        'Simple electrical wiring diagram',
        'Musical show light & water preview',
      ],
      image: '/images/process/step-2-design-3d-preview.webp',
      imageAlt: '3D musical fountain preview on studio monitor with 2D layout blueprints and stainless steel nozzles',
    },
    {
      num: '03',
      tag: 'Week 3–4 • Pune Factory',
      title: 'Manufacturing at Our Pune Factory',
      desc: 'We make stainless steel nozzles and pipes in-house, assemble control panels, and test every underwater light deep inside water before shipping.',
      deliverables: [
        'Precision SS304L stainless steel nozzles',
        'Rust-proof welded pipe rings',
        '10m underwater leak-proof light test',
        'Pre-tested musical control panel',
      ],
      image: '/images/process/step-3-pune-factory-manufacturing.webp',
      imageAlt: 'Fludio technician measuring CNC-machined SS304L stainless steel fountain ring manifold at Pune factory',
    },
    {
      num: '04',
      tag: 'Week 5–6 • Installation',
      title: 'All-India Installation & Handover',
      desc: 'Our engineers visit your site anywhere in India to fit all pipes, align water jets, program music shows, and train your staff.',
      deliverables: [
        'Accurate water jet alignment',
        'Safe 12V/24V underwater wiring',
        'Live music & light show setup',
        'Hands-on training for your staff',
      ],
      image: '/images/process/step-4-installation-handover.webp',
      imageAlt: 'Fludio installation technicians aligning stainless steel fountain jets and underwater LEDs during live testing',
    },
    {
      num: '05',
      tag: 'Long-Term Care • All India',
      title: 'Regular Maintenance & Spare Parts',
      desc: 'Yearly service plans with regular nozzle cleaning, water quality checks, ready spare parts from Pune, and fast 24–48 hour technician support.',
      deliverables: [
        'Regular cleaning & checkups',
        'Water quality & salt buildup care',
        'Ready original spare parts in Pune',
        '24–48h technician support across India',
      ],
      image: '/images/process/step-5-maintenance-spare-parts.webp',
      imageAlt: 'Fludio service engineer inspecting DMX 512 fountain control panel beside spare stainless steel nozzles and IP68 lights',
    },
  ];

  const latestBlogs = BLOGS.slice(0, 4);
  const homeFaqs = FAQS.slice(0, 8);

  return (
    <div className="w-full flex flex-col items-center bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* =====================================================================
          1. CLEARFLOW ROUNDED-34PX HERO WITH INVERTED BOTTOM-RIGHT CORNER NOTCH
             (Zero-overlap mobile stack -> desktop corner notch, fluid typography)
          ===================================================================== */}
      <section className="w-full max-w-[1440px] mx-auto px-3 sm:px-8 pt-2.5 sm:pt-4">
        <div className="relative w-full min-h-[520px] sm:min-h-[600px] lg:h-[78vh] lg:min-h-[580px] lg:max-h-[690px] rounded-[22px] sm:rounded-tl-[34px] sm:rounded-tr-[34px] sm:rounded-bl-[34px] sm:rounded-br-none overflow-hidden bg-[#082633] flex flex-col sm:flex-row sm:items-center justify-between">
          {/* Custom Brand-Matched Architectural Fountain Hero Visual (Ultra-fast LCP WebP) */}
          <img
            src="/images/hero-fountain-brand.webp"
            alt="Fludio Architectural Musical Dancing Fountain with SS304L Concentric Ring and IP68 Cyan-Teal Underwater LED Lighting"
            width={1920}
            height={1080}
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-center z-0"
          />

          {/* Clearflow Left-to-Right Editorial Scrim tuned to keep right-side fountain luminous */}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-10 pointer-events-none"
            style={{
              background:
                'linear-gradient(105deg, rgba(4,16,22,0.88) 0%, rgba(4,16,22,0.58) 48%, rgba(4,16,22,0.16) 85%)',
            }}
          />

          {/* Left-Aligned Editorial Content */}
          <div className="relative z-20 w-full px-5 sm:px-10 lg:px-[68px] pt-10 pb-8 sm:py-16 max-w-[780px]">
            <h1 className="text-[31px] sm:text-[46px] lg:text-[56px] font-semibold uppercase text-white leading-[1.05] tracking-[-0.04em]">
              <span className="block sm:whitespace-nowrap">Precision in flow.</span>
              <span className="block sm:whitespace-nowrap text-[#d9f0f4]">Brilliance in light.</span>
            </h1>

            <p className="text-[14px] sm:text-[16px] text-white/85 leading-[1.6] mt-3.5 sm:mt-4 max-w-[510px]">
              Complete musical dancing fountains, walk-in dry deck plazas, stainless steel waterwalls, and waterproof IP68 LED lights—made in Pune and installed across India.
            </p>

            {/* Quick Action Link Row */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mt-5 sm:mt-6">
              <Link
                href="/water-fountain-products"
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-[8px] bg-white/12 hover:bg-white/20 border border-white/20 text-white text-[13px] font-semibold backdrop-blur-xs transition-colors"
              >
                <span>Explore 37 Products</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#9ee4ee]" aria-hidden="true" />
              </Link>
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 min-h-[42px] rounded-[8px] bg-transparent hover:bg-white/10 text-white/90 hover:text-white text-[13px] font-semibold transition-colors"
              >
                <span>Call {SITE.phoneDisplay}</span>
              </a>
            </div>

            {/* 3-Column Hero Metrics Strip (Neat 3-col grid on mobile, hairline dividers on sm+) */}
            <div className="grid grid-cols-3 gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-0 border-t border-white/15 pt-4 sm:pt-5 mt-6 sm:mt-7 max-w-[540px]">
              <div className="sm:pr-7">
                <p className="text-[19px] sm:text-[26px] font-semibold text-white tracking-[-0.03em] leading-none tabular-nums">
                  300+
                </p>
                <p className="text-[10px] sm:text-[11px] text-white/65 mt-1.5 font-medium">
                  PAN India Projects
                </p>
              </div>
              <div className="border-l border-white/25 pl-3 sm:px-7">
                <p className="text-[19px] sm:text-[26px] font-semibold text-white tracking-[-0.03em] leading-none tabular-nums">
                  10+ Yrs
                </p>
                <p className="text-[10px] sm:text-[11px] text-white/65 mt-1.5 font-medium">
                  Years Experience
                </p>
              </div>
              <a
                href={SITE.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/google border-l border-white/25 pl-3 sm:pl-7 inline-flex items-center gap-2 sm:gap-3"
                aria-label="Read verified 5.0 star Google Reviews for Fludio Water Solutions"
              >
                <span className="hidden sm:flex w-9 h-9 rounded-[7px] bg-white items-center justify-center shadow-sm shrink-0">
                  <GoogleLogoMark className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-[19px] sm:text-[26px] font-semibold text-white tracking-[-0.03em] leading-none tabular-nums inline-flex items-center gap-1">
                    <span>5.0</span>
                    <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#f1b928] text-[#f1b928]" aria-hidden="true" />
                  </p>
                  <p className="text-[10px] sm:text-[11px] text-white/70 group-hover/google:text-[#9ee4ee] mt-1 font-medium transition-colors">
                    Google Reviews
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Mobile Bottom Bar -> Desktop Signature Inverted White Corner Notch (Zero Overlap!) */}
          <div className="relative sm:absolute sm:bottom-0 sm:right-0 z-30 w-full sm:w-auto bg-white sm:rounded-tl-[22px] px-5 sm:px-6 py-4 flex flex-col items-start gap-1.5 border-t border-[#dde3e6] sm:border-t-0">
            {/* Concave Top-Right Scoop */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-[22px] right-0 w-[22px] h-[22px] notch-scoop-top pointer-events-none"
            />
            {/* Concave Bottom-Left Scoop */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute bottom-0 -left-[22px] w-[22px] h-[22px] notch-scoop-left pointer-events-none"
            />
            <PillActionLink
              href="#contact-rfq"
              label="Get Free Quote in 24h"
              variant="dark"
              className="w-full sm:w-auto"
            />
            <p className="text-[11px] text-[#5a676c] pl-0.5 sm:pl-1">
              Free design guidance • Direct Pune factory prices
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. EDITORIAL MISSION STATEMENT BAND + 5-COLUMN ENGINEERING PILLARS
          ===================================================================== */}
      <section className="w-full max-w-[1440px] mx-auto px-3 sm:px-8 pt-14 sm:pt-20 lg:pt-24 pb-10 sm:pb-12 flex flex-col items-center text-center gap-5">
        <h2 className="text-[24px] sm:text-[36px] lg:text-[42px] font-semibold text-[#101713] tracking-[-0.035em] leading-[1.18] max-w-[920px]">
          We don&apos;t resell cheap imported parts. Every nozzle, stainless steel pipe, underwater LED light, and music control panel is made and water-tested at our Pune factory.
        </h2>
      </section>

      {/* Clean 5-Column Engineering Pillars Strip (No Number Boxes) */}
      <section className="w-full max-w-[1440px] mx-auto px-3 sm:px-8 pb-14 sm:pb-20 lg:pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-y border-[#dde3e6] divide-y sm:divide-y-0 lg:divide-x divide-[#dde3e6]">
          {fivePillars.map((pillar) => (
            <div
              key={pillar.title}
              className="group py-6 sm:py-8 lg:py-10 px-2 sm:px-4 lg:px-6 flex flex-col justify-between gap-5 sm:gap-6 transition-colors hover:bg-[#f3f6f7]/70"
            >
              <div className="space-y-4">
                <span
                  aria-hidden="true"
                  className="block w-8 h-[2px] bg-[#006876] group-hover:w-12 transition-all"
                />
                <div className="space-y-2">
                  <h3 className="text-[18px] font-semibold text-[#101713] tracking-[-0.02em] leading-[1.25]">
                    {pillar.title}
                  </h3>
                  <p className="text-[13px] text-[#5a676c] leading-[1.6]">
                    {pillar.desc}
                  </p>
                </div>
              </div>
              <Link
                href={pillar.href}
                className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.08em] text-[#082633] group-hover:text-[#006876] transition-colors"
              >
                <span>Explore More</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          3. ARCHITECTURAL BENTO GRID — OUR CORE FOUNTAIN SOLUTIONS & SERVICES (ALL 6)
          ===================================================================== */}
      <section className="w-full max-w-[1440px] mx-auto px-3 sm:px-8 pb-14 sm:pb-20 lg:pb-28 space-y-8 sm:space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-4 max-w-[700px]">
            <SectionPill label="Engineered Turnkey Solutions" />
            <h2 className="text-[32px] sm:text-[40px] font-semibold text-[#101713] tracking-[-0.035em] leading-[1.12]">
              Our Core Fountain Solutions &amp; Services.
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#5a676c] leading-[1.6]">
              Complete fountain solutions across India—musical dancing fountains, walk-in dry decks, lake aerators, waterproof lights, and smart DMX 512 controls.
            </p>
          </div>
          <PillActionLink href="/fountain-design-installation-services" label="View All Services" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {coreSolutions.map((item) => (
            <Link
              key={item.num}
              href={item.href}
              className={`${item.span} group relative min-h-[300px] sm:min-h-[390px] lg:min-h-[410px] rounded-[20px] overflow-hidden bg-[#082633] border border-[#dde3e6] flex flex-col justify-between p-5 sm:p-8`}
            >
              <img
                src={item.image}
                alt={item.title}
                width={780}
                height={480}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#061820]/95 via-[#061820]/45 to-[#061820]/25 transition-opacity duration-300 group-hover:from-[#061820]/98"
              />

              {/* Top Row: Clean Corner Action Arrow (No Number Boxes or Tag Pills) */}
              <div className="relative z-10 flex items-center justify-end">
                <span className="w-10 h-10 rounded-[8px] bg-white/95 group-hover:bg-[#d9f0f4] text-[#101713] flex items-center justify-center transition-colors shadow-sm shrink-0">
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </div>

              {/* Bottom Architectural Caption */}
              <div className="relative z-10 space-y-2 max-w-xl pt-20">
                <h3 className="text-[24px] sm:text-[28px] font-semibold text-white tracking-[-0.03em] leading-[1.15]">
                  {item.title}
                </h3>
                <p className="text-[14px] sm:text-[15px] text-white/80 leading-[1.6]">
                  {item.desc}
                </p>
                <div className="pt-2 inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.1em] text-[#9ee4ee] group-hover:text-white transition-colors">
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* =====================================================================
          4. ZAIWTER STAGGERED 3+2 "WHY CHOOSE FLUDIO" ASYMMETRIC GRID
             (Row 1: Dark #082633 + 2 White | Row 2: 2014 Watermark + White + Teal #006876)
          ===================================================================== */}
      <section className="w-full max-w-[1440px] mx-auto px-3 sm:px-8 py-12 sm:py-16 lg:py-24 space-y-10 sm:space-y-12">
        {/* Split Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-[32px] sm:text-[40px] lg:text-[44px] font-semibold text-[#101713] tracking-[-0.035em] leading-[1.1]">
              Built to run smoothly for years with zero hassle.
            </h2>
          </div>
          <div className="lg:col-span-6 space-y-5 lg:pl-8">
            <p className="text-[15px] sm:text-[16px] text-[#5a676c] leading-[1.65]">
              Many fountains break down within 1–2 years because of rusting pipes, leaking underwater lights, or locked controllers. At our Pune factory, we build every part strong so your fountain runs smoothly for years.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <PillActionLink href="#contact-rfq" label="Get Free Quote" variant="dark" />
              <PillActionLink href="/about-water-fountain-engineers" label="Visit Our Pune Factory" variant="light" />
            </div>
          </div>
        </div>

        {/* Row 1: 3 Cards (Dark Hero Card #1 + 2 White Architectural Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-[20px] bg-[#082633] text-white p-7 sm:p-8 flex flex-col justify-between gap-7 shadow-lg">
            <div className="space-y-5">
              <div className="w-12 h-12 rounded-[10px] bg-white/12 border border-white/15 flex items-center justify-center text-[#9ee4ee]">
                <ShieldCheck className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-2.5">
                <h3 className="text-[22px] font-semibold tracking-[-0.025em] leading-[1.2]">
                  100% Rust-Proof SS304L &amp; 316L
                </h3>
                <p className="text-[14px] text-white/75 leading-[1.65]">
                  Pure grade stainless steel pipes and nozzles treated to stop rust—built to handle chlorinated pool water and coastal air.
                </p>
              </div>
            </div>
            <Link
              href="/about-water-fountain-engineers"
              className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.1em] text-[#9ee4ee] hover:text-white transition-colors"
            >
              <span>About Our Quality</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-[20px] bg-white border border-[#dde3e6] hover:border-[#006876]/60 p-7 sm:p-8 flex flex-col justify-between gap-7 transition-colors">
            <div className="space-y-5">
              <div className="w-12 h-12 rounded-[10px] bg-[#d9f0f4] text-[#006876] flex items-center justify-center">
                <Droplets className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-2.5">
                <h3 className="text-[22px] font-semibold text-[#101713] tracking-[-0.025em] leading-[1.2]">
                  100% Waterproof IP68 Lights
                </h3>
                <p className="text-[14px] text-[#5a676c] leading-[1.65]">
                  Every underwater LED spotlight is fully sealed and tested up to 10 meters deep in water so it never leaks or fogs up.
                </p>
              </div>
            </div>
            <Link
              href="/water-fountain-products/ip68-underwater-led-spotlight"
              className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.1em] text-[#082633] hover:text-[#006876] transition-colors"
            >
              <span>See Underwater Lights</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-[20px] bg-white border border-[#dde3e6] hover:border-[#006876]/60 p-7 sm:p-8 flex flex-col justify-between gap-7 transition-colors">
            <div className="space-y-5">
              <div className="w-12 h-12 rounded-[10px] bg-[#d9f0f4] text-[#006876] flex items-center justify-center">
                <Wrench className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-2.5">
                <h3 className="text-[22px] font-semibold text-[#101713] tracking-[-0.025em] leading-[1.2]">
                  All-India Service &amp; Maintenance
                </h3>
                <p className="text-[14px] text-[#5a676c] leading-[1.65]">
                  Regular nozzle cleaning, water quality checks, ready Pune spare parts stock, and 24–48 hour technician visits anywhere in India.
                </p>
              </div>
            </div>
            <Link
              href="/fountain-design-installation-services"
              className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.1em] text-[#082633] hover:text-[#006876] transition-colors"
            >
              <span>View Service Plans</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Row 2: Staggered Asymmetric Row (Left Giant Watermark + Card #4 White + Card #5 Accent Teal) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {/* Zaiwter Signature Left Architectural Year Watermark */}
          <div className="rounded-[20px] bg-[#f3f6f7] border border-[#dde3e6] p-7 sm:p-8 flex flex-col justify-between overflow-hidden relative min-h-[220px]">
            <div className="space-y-1.5 relative z-10">
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#006876]">
                Trusted Since 2014
              </span>
              <p className="text-[15px] font-semibold text-[#101713] max-w-[240px] leading-snug">
                Over 10 years making landmark fountains for gardens, hotels &amp; townships.
              </p>
            </div>
            <div
              aria-hidden="true"
              className="text-[88px] lg:text-[108px] font-bold tracking-[-0.06em] leading-[0.85] text-[#082633]/12 select-none pt-6"
            >
              2014
            </div>
          </div>

          <div className="rounded-[20px] bg-white border border-[#dde3e6] hover:border-[#006876]/60 p-7 sm:p-8 flex flex-col justify-between gap-7 transition-colors">
            <div className="space-y-5">
              <div className="w-12 h-12 rounded-[10px] bg-[#d9f0f4] text-[#006876] flex items-center justify-center">
                <Cpu className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-2.5">
                <h3 className="text-[22px] font-semibold text-[#101713] tracking-[-0.025em] leading-[1.2]">
                  Smart DMX 512 Music Control
                </h3>
                <p className="text-[14px] text-[#5a676c] leading-[1.65]">
                  Built with standard Siemens &amp; Schneider control parts—easy to service anywhere with zero yearly software fees.
                </p>
              </div>
            </div>
            <Link
              href="/water-fountain-products/musical-dancing-fountain"
              className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.1em] text-[#082633] hover:text-[#006876] transition-colors"
            >
              <span>See Musical Fountains</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-[20px] bg-[#006876] text-white p-7 sm:p-8 flex flex-col justify-between gap-7 shadow-lg">
            <div className="space-y-5">
              <div className="w-12 h-12 rounded-[10px] bg-white/15 border border-white/20 flex items-center justify-center text-white">
                <Zap className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-2.5">
                <h3 className="text-[22px] font-semibold tracking-[-0.025em] leading-[1.2]">
                  100% Shock-Free 12V / 24V Safety
                </h3>
                <p className="text-[14px] text-white/85 leading-[1.65]">
                  Low-voltage 12V and 24V power systems ensure complete shock-free safety—perfect for children&apos;s play plazas and public dry decks.
                </p>
              </div>
            </div>
            <Link
              href="/water-fountain-products/interactive-dry-deck-solenoid-jet"
              className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.1em] text-[#d9f0f4] hover:text-white transition-colors"
            >
              <span>See Dry Deck Fountains</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. ZAIWTER INTERACTIVE 5-STAGE PROCESS SLIDER (Dark Band)
          ===================================================================== */}
      <section className="w-full bg-[#082633] text-white py-14 sm:py-20 lg:py-28 px-3 sm:px-8 my-6 sm:my-8">
        <div className="w-full max-w-[1376px] mx-auto space-y-10">
          {/* Split Section Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-[32px] sm:text-[40px] lg:text-[44px] font-semibold text-white tracking-[-0.035em] leading-[1.1]">
                How we build your fountain, step by step.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15px] sm:text-[16px] text-white/75 leading-[1.65]">
                Simple, transparent work from start to finish—clear drawings for your civil contractor, factory-tested parts from Pune, and dependable service across India.
              </p>
            </div>
          </div>

          <ZaiwterProcessSlider stages={fiveStages} />
        </div>
      </section>

      {/* =====================================================================
          6. FEATURE SPLIT: IP68 UNDERWATER ILLUMINATION (Light Visual Breather)
          ===================================================================== */}
      <section className="w-full max-w-[1440px] mx-auto px-3 sm:px-8 py-12 sm:py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-6 space-y-6 order-2 lg:order-1">
          <SectionPill label="IP68 Underwater Lighting" />
          <h2 className="text-[32px] sm:text-[40px] font-semibold text-[#101713] tracking-[-0.035em] leading-[1.12]">
            Waterproof stainless steel LED lights made for Indian water.
          </h2>
          <p className="text-[16px] sm:text-[18px] text-[#5a676c] leading-[1.65]">
            Heavy-duty SS304L &amp; SS316L steel body with double waterproof seals, toughened glass, and bright color-changing RGBW LEDs tested up to 10 meters underwater.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className="p-5 rounded-[18px] bg-[#f3f6f7] border border-[#dde3e6]">
              <p className="text-[15px] font-semibold text-[#101713] mb-1">100% Leak-Proof (IP68)</p>
              <p className="text-[13px] text-[#5a676c] leading-[1.55]">
                Fully sealed body stops water leakage and inside glass fogging completely.
              </p>
            </div>
            <div className="p-5 rounded-[18px] bg-[#f3f6f7] border border-[#dde3e6]">
              <p className="text-[15px] font-semibold text-[#101713] mb-1">Music &amp; Color Sync</p>
              <p className="text-[13px] text-[#5a676c] leading-[1.55]">
                Millions of bright color effects that change in perfect rhythm with water jets and music.
              </p>
            </div>
          </div>
          <div className="pt-2">
            <PillActionLink
              href="/water-fountain-products/ip68-underwater-led-spotlight"
              label="See Underwater Lights"
            />
          </div>
        </div>

        <div className="lg:col-span-6 order-1 lg:order-2">
          <div className="rounded-[24px] sm:rounded-[34px] overflow-hidden bg-[#082633] h-[360px] sm:h-[480px] lg:h-[520px]">
            <img
              src="/images/video-posters/interactive-sub-surface-jets.webp"
              alt="Fludio Interactive Dry Deck Plaza Fountain with Waterproof IP68 Stainless Steel RGBW Underwater LED Lights"
              width={680}
              height={540}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. LUMIVANTA CINEMATIC SHOWREEL — TURNKEY WATER FEATURES IN MOTION
             (Click-to-Play WebP Poster Stage + 3-Col Works Reel Selector — 0 KB video on load)
          ===================================================================== */}
      <HomeVideoCarousel />

      {/* =====================================================================
          8. FILTERABLE 37-PRODUCT HARDWARE CATALOG
          ===================================================================== */}
      <HomeProductsCarousel items={productItems} />

      {/* =====================================================================
          9. STICKY-LEFT 2-COLUMN REVIEWS GRID (Exact Clearflow framer-i1ylv9)
          ===================================================================== */}
      <section className="w-full max-w-[1440px] mx-auto px-3 sm:px-8 py-14 sm:py-20 lg:py-28 flex flex-col lg:flex-row items-start gap-10 sm:gap-12 lg:gap-24">
        <div className="w-full lg:w-[372px] lg:sticky lg:top-24 space-y-5 shrink-0">
          <SectionPill label="5.0 / 5.0 Verified Reviews" />
          <h2 className="text-[32px] sm:text-[40px] font-semibold text-[#101713] tracking-[-0.035em] leading-[1.12]">
            Trusted by developers, resorts &amp; municipalities across India.
          </h2>
          <p className="text-[16px] text-[#5a676c] leading-[1.6]">
            Rated 5.0 out of 5.0 on Google Maps and Justdial for honest pricing, on-time installation, and reliable after-sales service.
          </p>
          <div className="flex flex-wrap gap-2.5 pt-1">
            <a
              href={SITE.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-[8px] bg-[#f3f6f7] border border-[#dde3e6] hover:border-[#006876] text-[13px] font-semibold text-[#101713]"
            >
              <Star className="w-3.5 h-3.5 fill-[#f1b928] text-[#f1b928]" aria-hidden="true" />
              <span>Google 5.0</span>
            </a>
            <a
              href={SITE.justdialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-[8px] bg-[#f3f6f7] border border-[#dde3e6] hover:border-[#006876] text-[13px] font-semibold text-[#101713]"
            >
              <span className="px-1.5 py-0.5 rounded bg-[#ff5300] text-white text-[10px] font-extrabold leading-none">
                jd
              </span>
              <span>Justdial 5.0</span>
            </a>
          </div>
          <div className="pt-2">
            <PillActionLink href="/client-reviews-testimonials" label="Read All Reviews" />
          </div>
        </div>

        <div className="flex-1 w-full grid grid-cols-1 md:grid-cols-2 gap-4">
          {REVIEWS.slice(0, 6).map((rev) => (
            <article
              key={rev.id}
              className="bg-white border border-[#dde3e6] rounded-[20px] p-6 min-h-[235px] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#f1b928] text-[#f1b928]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-[#5a676c]">{rev.date}</span>
                </div>
                <p className="text-[14px] text-[#101713] leading-[1.6] line-clamp-5">
                  &ldquo;{rev.text}&rdquo;
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-[#dde3e6]/70 flex items-center justify-between gap-2">
                <div>
                  <p className="text-[14px] font-semibold text-[#101713]">{rev.author}</p>
                  <p className="text-[12px] text-[#5a676c]">{rev.location}</p>
                </div>
                {rev.projectTag && (
                  <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#006876] shrink-0">
                    Verified
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* =====================================================================
          10. ZAIWTER EDITORIAL INSIGHTS ROWS WITH HOVER IMAGE REVEAL
          ===================================================================== */}
      <section className="w-full max-w-[1440px] mx-auto px-3 sm:px-8 py-12 sm:py-16 lg:py-24 border-t border-[#dde3e6] space-y-8 sm:space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-[32px] sm:text-[40px] lg:text-[44px] font-semibold text-[#101713] tracking-[-0.035em] leading-[1.1]">
              Helpful fountain planning guides &amp; articles.
            </h2>
          </div>
          <div className="lg:col-span-6 space-y-5 lg:pl-8">
            <p className="text-[15px] sm:text-[16px] text-[#5a676c] leading-[1.65]">
              Practical guides written by our Pune team—covering fountain cost planning, nozzle choices, underwater light safety, and garden setup tips.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <PillActionLink
                href="/fountain-engineering-blog"
                label={`Read All ${BLOGS.length} Guides`}
                variant="dark"
              />
              <PillActionLink href="#contact-rfq" label="Ask Our Team" variant="light" />
            </div>
          </div>
        </div>

        {/* Zaiwter Interactive Hover-Reveal Article Rows */}
        <div className="border-t border-[#dde3e6] divide-y divide-[#dde3e6]">
          {latestBlogs.map((b) => (
            <Link
              key={b.id}
              href={`/fountain-engineering-blog/${b.id}`}
              className="group relative block overflow-hidden bg-white transition-colors"
            >
              {/* Zaiwter Signature Slide-In Background Cover Reveal on Hover */}
              <div
                aria-hidden="true"
                className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out pointer-events-none"
              >
                <img
                  src={b.imageUrl}
                  alt=""
                  width={1320}
                  height={240}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[#082633]/82" />
              </div>

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center py-7 sm:py-9 px-3 sm:px-6">
                {/* Left Column: Index & Author/Desk */}
                <div className="lg:col-span-3 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-[10px] overflow-hidden border border-[#dde3e6] group-hover:border-white/25 bg-[#082633] shrink-0">
                    <img
                      src={b.imageUrl}
                      alt={b.title}
                      width={64}
                      height={64}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold text-[#101713] group-hover:text-white transition-colors truncate">
                      Fludio Engineering Desk
                    </p>
                    <p className="text-[12px] text-[#5a676c] group-hover:text-white/70 transition-colors">
                      {b.readTime}
                    </p>
                  </div>
                </div>

                {/* Middle Column: Category + Date + Bold Title */}
                <div className="lg:col-span-6 space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.1em]">
                    <span className="text-[#006876] group-hover:text-[#9ee4ee] transition-colors">
                      {b.category}
                    </span>
                    <span className="text-[#ccd3cd] group-hover:text-white/40" aria-hidden="true">•</span>
                    <span className="text-[#5a676c] group-hover:text-white/70 font-medium normal-case transition-colors">
                      {b.publishedDate || 'Fountain Guide'}
                    </span>
                  </div>
                  <h3 className="text-[20px] sm:text-[23px] font-semibold text-[#101713] group-hover:text-white tracking-[-0.025em] leading-[1.25] transition-colors">
                    {b.title}
                  </h3>
                </div>

                {/* Right Column: Action Button */}
                <div className="lg:col-span-3 flex lg:justify-end">
                  <span className="inline-flex items-center gap-2 px-5 py-3 rounded-[8px] border border-[#dde3e6] bg-[#f3f6f7] text-[#101713] group-hover:bg-white group-hover:border-white group-hover:text-[#082633] text-[13px] font-semibold transition-colors">
                    <span>Read Guide</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* =====================================================================
          11. ZAIWTER SPLIT-HEADER + 2-COLUMN NUMBERED FAQ GRID
          ===================================================================== */}
      <section className="w-full max-w-[1440px] mx-auto px-3 sm:px-8 py-14 sm:py-20 lg:py-24 border-t border-[#dde3e6] space-y-8 sm:space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-[32px] sm:text-[40px] lg:text-[44px] font-semibold text-[#101713] tracking-[-0.035em] leading-[1.1]">
              Common questions answered simply.
            </h2>
          </div>
          <div className="lg:col-span-6 space-y-5 lg:pl-8">
            <p className="text-[15px] sm:text-[16px] text-[#5a676c] leading-[1.65]">
              Simple, clear answers about fountain prices, rust-proof stainless steel quality, waterproof light safety, and All-India service.
            </p>
            <div>
              <PillActionLink href="/water-fountain-faqs" label={`View All ${FAQS.length} FAQs`} variant="dark" />
            </div>
          </div>
        </div>

        <HomeFaqAccordion faqs={homeFaqs} />
      </section>

      {/* =====================================================================
          12. SPLIT DARK CONTACT CARD + SOFT ROUNDED-34PX UNDERLINE FORM CARD
              (Exact Clearflow framer-i182ka + framer-okts2k + framer-1y3j1jg)
          ===================================================================== */}
      <section
        id="contact-rfq"
        className="w-full max-w-[1440px] mx-auto px-3 sm:px-8 pt-8 pb-10 grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-stretch"
      >
        {/* Left Dark Photo Contact Card (framer-okts2k) */}
        <div className="relative rounded-[22px] overflow-hidden min-h-[400px] sm:min-h-[480px] lg:min-h-[600px] p-6 sm:p-10 flex flex-col justify-between text-white bg-[#082633]">
          <img
            src="/images/realtime-products/fludio-amenora-township-pune-water-fountain-project-17.jpeg"
            alt="Fludio Water Solutions Turnkey Musical Fountain Installation in Pune"
            width={600}
            height={640}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(120deg, rgba(6,22,28,0.88) 0%, rgba(6,22,28,0.62) 100%)',
            }}
          />

          <div className="relative z-10 space-y-4 max-w-[420px]">
            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#9ee4ee]">
              Talk to Our Pune Team
            </p>
            <h2 className="text-[32px] sm:text-[36px] font-semibold tracking-[-0.035em] leading-[1.08]">
              Speak directly with our fountain experts.
            </h2>
            <p className="text-[15px] text-white/80 leading-[1.6]">
              Share your pool size, photo, or basic idea to get free design guidance and a clear price quote within 24 hours.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-end justify-between gap-6 pt-10">
            <div className="space-y-4 text-[13px]">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-white/55 mb-1">
                  Phone / WhatsApp
                </p>
                <a href={SITE.phoneHref} className="text-[15px] font-semibold text-white hover:text-[#9ee4ee]">
                  {SITE.phoneDisplay}
                </a>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-white/55 mb-1">
                  Email
                </p>
                <a href={`mailto:${SITE.email}`} className="text-[14px] font-medium text-white/90 hover:text-[#9ee4ee]">
                  {SITE.email}
                </a>
              </div>
              <div className="max-w-[230px]">
                <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-white/55 mb-1">
                  Pune Works
                </p>
                <p className="text-[12px] text-white/80 leading-[1.5]">
                  Narhe Dhayari Industrial Estate, Pune 411041, Maharashtra
                </p>
              </div>
            </div>

            {/* White Certification Badge Square (Exact Clearflow framer-v0rfas 112x112) */}
            <div className="bg-white text-[#101713] border border-[#006876] rounded-[14px] w-[116px] h-[116px] p-3 flex flex-col items-center justify-center text-center shadow-lg shrink-0">
              <ShieldCheck className="w-7 h-7 text-[#006876] mb-1.5" aria-hidden="true" />
              <span className="text-[11px] font-extrabold leading-tight">ISO 9001</span>
              <span className="text-[9px] font-bold uppercase tracking-wider text-[#5a676c] mt-0.5">
                IP68 • SS304L
              </span>
            </div>
          </div>
        </div>

        {/* Right Soft Rounded-34px Underline-Input RFQ Card (framer-1y3j1jg) */}
        <HomeQuickQuoteForm />
      </section>
    </div>
  );
}
