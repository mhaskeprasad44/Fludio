'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, ChevronDown, Menu, Phone, X } from 'lucide-react';
import { ABOUT_SUBLINKS, NAV_LINKS, SITE } from '@/data/siteConfig';

export function Navbar() {
  const pathname = usePathname() || '/';
  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/$/, '');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setAboutOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return normalizedPath === '/';
    return normalizedPath === href || normalizedPath.startsWith(`${href}/`);
  };

  const isAboutActive = ABOUT_SUBLINKS.some((s) => isActive(s.href));

  return (
    <>
      {/* Top Dark Utility Bar (Single clean row on mobile & desktop) */}
      <div className="w-full bg-[#082633] text-[#d9ecee] min-h-[34px] px-3 sm:px-8 flex items-center justify-center">
        <div className="w-full max-w-[1376px] flex items-center justify-between gap-2 py-1 text-[12px]">
          <a
            href={SITE.phoneHref}
            className="inline-flex items-center gap-1.5 sm:gap-2 hover:text-white transition-colors font-medium truncate"
          >
            <Phone className="w-3 h-3 text-[#9ee4ee] shrink-0" aria-hidden="true" />
            <span className="sm:hidden">Pune Factory • {SITE.phoneDisplay}</span>
            <span className="hidden sm:inline">
              Pune Factory &amp; All-India Fountain Installation • {SITE.phoneDisplay}
            </span>
          </a>
          <a
            href={`mailto:${SITE.email}`}
            className="sm:hidden text-[11px] font-medium text-[#9ee4ee] shrink-0"
          >
            {SITE.email}
          </a>
          <div className="hidden sm:flex items-center gap-4 text-[11px] font-medium text-[#c5dfe2] shrink-0">
            <a href={SITE.socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              Instagram
            </a>
            <a href={SITE.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              LinkedIn
            </a>
            <a href={SITE.socials.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              Facebook
            </a>
            <a href={`mailto:${SITE.email}`} className="hover:text-white transition-colors">
              {SITE.email}
            </a>
          </div>
        </div>
      </div>

      {/* Crisp Sticky White Header (Exact Clearflow framer-WGHFO: 64px) */}
      <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#dde3e6]/70 px-3 sm:px-8">
        <nav
          aria-label="Primary Navigation"
          className="w-full max-w-[1376px] mx-auto h-[60px] sm:h-[68px] flex items-center justify-between relative"
        >
          {/* Logo */}
          <Link
            href="/"
            aria-label="Fludio Water Solutions Home"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center shrink-0"
          >
            <img
              src={SITE.logo}
              alt="Fludio Water Solutions Logo"
              width={1329}
              height={423}
              className="w-[108px] sm:w-[122px] h-auto object-contain"
              loading="eager"
              decoding="async"
            />
          </Link>

          {/* Desktop Center Links (Exact gap-[36px]–[43px], 15px, #273029 -> #006876) */}
          <div className="hidden lg:flex items-center gap-8 xl:gap-10">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[15px] font-medium transition-colors ${
                  isActive(item.href)
                    ? 'text-[#006876] font-semibold'
                    : 'text-[#273029] hover:text-[#006876]'
                }`}
              >
                {item.label}
              </Link>
            ))}

            {/* About Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setAboutOpen((o) => !o)}
                aria-expanded={aboutOpen}
                className={`inline-flex items-center gap-1 text-[15px] font-medium transition-colors cursor-pointer ${
                  isAboutActive
                    ? 'text-[#006876] font-semibold'
                    : 'text-[#273029] hover:text-[#006876]'
                }`}
              >
                About
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${aboutOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
              {aboutOpen && (
                <div className="absolute right-0 mt-3 w-56 rounded-[14px] bg-white border border-[#dde3e6] shadow-xl py-2 z-50">
                  {ABOUT_SUBLINKS.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      onClick={() => setAboutOpen(false)}
                      className={`block px-4 py-2.5 text-[14px] font-medium transition-colors ${
                        isActive(sub.href)
                          ? 'text-[#006876] bg-[#f3f6f7] font-semibold'
                          : 'text-[#273029] hover:text-[#006876] hover:bg-[#f3f6f7]'
                      }`}
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/contact-water-fountain-experts"
              className={`text-[15px] font-medium transition-colors ${
                isActive('/contact-water-fountain-experts')
                  ? 'text-[#006876] font-semibold'
                  : 'text-[#273029] hover:text-[#006876]'
              }`}
            >
              Contact
            </Link>
          </div>

          {/* Right Signature Pill Button + Mobile Trigger */}
          <div className="flex items-center gap-2">
            <Link
              href="/contact-water-fountain-experts"
              className="hidden sm:inline-flex group items-center gap-3 pl-4 pr-1.5 py-1.5 rounded-[10px] bg-[#101713] hover:bg-[#082633] text-white text-[13px] font-semibold transition-colors"
            >
              <span>Get Free Quote</span>
              <span className="w-8 h-8 rounded-[6px] bg-[#d9f0f4] text-[#082633] flex items-center justify-center">
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              className="lg:hidden w-11 h-11 rounded-[8px] border border-[#dde3e6] text-[#101713] flex items-center justify-center cursor-pointer active:bg-[#f3f6f7]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile Drawer with Click-Outside Backdrop & Scroll Safety */}
          {mobileOpen && (
            <>
              <div
                aria-hidden="true"
                onClick={() => setMobileOpen(false)}
                className="lg:hidden fixed inset-0 top-[94px] bg-[#04131a]/45 backdrop-blur-[2px] z-40"
              />
              <div className="lg:hidden absolute top-[62px] sm:top-[70px] right-0 w-[min(92vw,340px)] max-h-[calc(100vh-110px)] overflow-y-auto bg-white rounded-[16px] border border-[#dde3e6] shadow-2xl p-4 z-50">
                <div className="divide-y divide-[#dde3e6]">
                  {[
                    ...NAV_LINKS,
                    { href: '/about-water-fountain-engineers', label: 'About Us' },
                    { href: '/client-reviews-testimonials', label: 'Client Reviews (5.0 ★)' },
                    { href: '/water-fountain-faqs', label: 'FAQs' },
                    { href: '/contact-water-fountain-experts', label: 'Contact' },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between min-h-[48px] px-2 text-[15px] transition-colors ${
                        isActive(item.href)
                          ? 'font-bold text-[#006876]'
                          : 'font-medium text-[#101713] hover:text-[#006876]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive(item.href) && (
                        <span className="w-1.5 h-1.5 bg-[#006876]" aria-hidden="true" />
                      )}
                    </Link>
                  ))}
                </div>
                <div className="pt-4 space-y-2.5 border-t border-[#dde3e6] mt-2">
                  <Link
                    href="/contact-water-fountain-experts"
                    onClick={() => setMobileOpen(false)}
                    className="w-full inline-flex items-center justify-between pl-4 pr-1.5 py-1.5 rounded-[10px] bg-[#101713] text-white text-[13px] font-semibold"
                  >
                    <span>Get Free Quote</span>
                    <span className="w-9 h-9 rounded-[6px] bg-[#d9f0f4] text-[#082633] flex items-center justify-center">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </Link>
                  <a
                    href={SITE.phoneHref}
                    className="w-full h-11 rounded-[10px] border border-[#dde3e6] bg-[#f3f6f7] text-[#101713] text-[13px] font-semibold inline-flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-[#006876]" aria-hidden="true" />
                    <span>Call {SITE.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </>
          )}
        </nav>
      </header>
    </>
  );
}
