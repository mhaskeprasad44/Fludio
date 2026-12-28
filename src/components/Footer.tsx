import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { PillActionLink } from '@/components/ClearflowPrimitives';
import { REGIONAL_HUB_LINKS, SITE } from '@/data/siteConfig';

export function Footer() {
  return (
    <footer className="w-full bg-[#101713] text-white mt-14 sm:mt-20 pb-[72px] md:pb-0">
      {/* Top Editorial Pre-Footer Banner */}
      <div className="w-full px-3 sm:px-8 flex justify-center">
        <div className="w-full max-w-[1376px] border-b border-[#303a33] py-14 sm:py-16 flex flex-col items-center text-center gap-5">
          <h2 className="text-[32px] sm:text-[42px] font-semibold tracking-[-0.035em] leading-[1.12] max-w-[760px] text-white">
            Water fountains built strong to last for years.
          </h2>
          <p className="text-[16px] sm:text-[18px] text-[#a6b5b0] leading-[1.6] max-w-[700px]">
            From musical dancing fountains to stainless steel waterwalls and waterproof IP68 LED lights—talk directly to our Pune factory team for free design help and All-India installation.
          </p>
          <div className="pt-2">
            <PillActionLink
              href="/contact-water-fountain-experts"
              label="Get Free Quote in 24 Hours"
              variant="light"
            />
          </div>
        </div>
      </div>

      {/* Main 4-Column Dark Footer (Aligned to exact 1376px header width) */}
      <div className="w-full px-3 sm:px-8 pb-8 flex flex-col items-center">
        <div className="w-full max-w-[1376px] py-14 sm:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Col 1: Brand + Socials */}
          <div className="lg:col-span-5 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center bg-white rounded-[10px] px-3 py-1.5"
            >
              <img
                src={SITE.logo}
                alt="Fludio Water Solutions Logo"
                width={1329}
                height={423}
                className="w-[120px] h-auto object-contain"
                loading="lazy"
              />
            </Link>
            <p className="text-[14px] text-white/65 leading-[1.65] max-w-[360px] pt-1">
              India&apos;s trusted musical fountain manufacturer based in Pune. ISO 9001:2015 certified stainless steel fountains, waterproof IP68 lights, and All-India installation.
            </p>
            <div className="flex items-center gap-2.5 pt-2">
              {[
                { label: 'IG', name: 'Instagram', href: SITE.socials.instagram },
                { label: 'IN', name: 'LinkedIn', href: SITE.socials.linkedin },
                { label: 'FB', name: 'Facebook', href: SITE.socials.facebook },
              ].map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={soc.name}
                  className="w-10 h-10 rounded-[8px] border border-white/15 hover:border-[#9ee4ee] hover:text-[#9ee4ee] text-white/80 text-[11px] font-bold flex items-center justify-center transition-colors"
                >
                  {soc.label}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.13em] text-white/50 pb-1">
              Navigation
            </p>
            <ul className="space-y-2.5 text-[14px] text-white/65">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/fountain-design-installation-services" className="hover:text-white transition-colors">Solutions</Link></li>
              <li><Link href="/water-fountain-products" className="hover:text-white transition-colors">All 37 Products</Link></li>
              <li><Link href="/water-fountain-projects-portfolio" className="hover:text-white transition-colors">Projects</Link></li>
              <li><Link href="/fountain-engineering-blog" className="hover:text-white transition-colors">Fountain Guides</Link></li>
              <li><Link href="/about-water-fountain-engineers" className="hover:text-white transition-colors">About Us</Link></li>
            </ul>
          </div>

          {/* Col 3: PAN India Hubs */}
          <div className="lg:col-span-2 space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.13em] text-white/50 pb-1">
              Service Hubs
            </p>
            <ul className="space-y-2.5 text-[14px] text-white/65">
              {REGIONAL_HUB_LINKS.map((hub) => (
                <li key={hub.href}>
                  <Link href={hub.href} className="hover:text-white transition-colors">
                    {hub.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div className="lg:col-span-3 space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.13em] text-white/50 pb-1">
              Pune Factory &amp; HQ
            </p>
            <div className="space-y-2.5 text-[14px] text-white/65">
              <p>
                <a href={SITE.phoneHref} className="text-white hover:text-[#9ee4ee] font-semibold transition-colors">
                  {SITE.phoneDisplay}
                </a>
              </p>
              <p>
                <a href={`mailto:${SITE.email}`} className="hover:text-white transition-colors">
                  {SITE.email}
                </a>
              </p>
              <p className="leading-[1.6]">
                {SITE.address.street}, {SITE.address.city} - {SITE.address.postalCode}, {SITE.address.state}, India
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="w-full max-w-[1376px] border-t border-[#2a312c] pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-white/55">
          <p>© 2026 Fludio Water Solutions. Musical &amp; Architectural Water Fountains, Pune.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/client-reviews-testimonials" className="hover:text-white transition-colors">
              Reviews (5.0 ★)
            </Link>
            <Link href="/water-fountain-faqs" className="hover:text-white transition-colors">
              FAQs
            </Link>
            <span className="inline-flex items-center gap-1 text-white/65">
              <span>Designed and developed by</span>
              <a
                href="https://inranktech.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#9ee4ee] hover:text-white font-medium transition-colors"
              >
                <span>Inrank Tech</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
