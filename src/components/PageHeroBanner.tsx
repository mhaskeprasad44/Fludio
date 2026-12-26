import Link from 'next/link';
import { ArrowRight, ChevronRight, Star } from 'lucide-react';
import { GoogleLogoMark, PillActionLink } from '@/components/ClearflowPrimitives';
import { SITE } from '@/data/siteConfig';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroBannerProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  breadcrumbs: BreadcrumbItem[];
  bgImage?: string;
  ctaLabel?: string;
  ctaHref?: string;
  ctaCaption?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  showMetrics?: boolean;
  uppercaseTitle?: boolean;
}

export function PageHeroBanner({
  title,
  subtitle,
  breadcrumbs,
  bgImage = '/images/hero-fountain-brand.webp',
  ctaLabel = 'Get Free Quote in 24h',
  ctaHref = '/contact-water-fountain-experts',
  ctaCaption = 'Free design guidance • Direct Pune factory prices',
  secondaryLabel = 'Explore 37 Products',
  secondaryHref = '/water-fountain-products',
  showMetrics = true,
  uppercaseTitle = true,
}: PageHeroBannerProps) {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-3 sm:px-8 pt-2.5 sm:pt-4">
      <div className="relative w-full min-h-[380px] sm:min-h-[460px] lg:min-h-[500px] rounded-[22px] sm:rounded-tl-[34px] sm:rounded-tr-[34px] sm:rounded-bl-[34px] sm:rounded-br-none overflow-hidden bg-[#082633] flex flex-col sm:flex-row sm:items-center justify-between">
        {/* Background Visual matching Homepage Hero */}
        <img
          src={bgImage}
          alt=""
          aria-hidden="true"
          width={1500}
          height={640}
          loading="eager"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover z-0 scale-[1.01]"
        />

        {/* Editorial Left-to-Right Scrim matching Homepage Hero */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              'linear-gradient(95deg, rgba(4,16,22,0.86) 0%, rgba(4,16,22,0.56) 46%, rgba(4,16,22,0.14) 84%)',
          }}
        />

        {/* Left-Aligned Editorial Content */}
        <div className="relative z-20 w-full px-5 sm:px-10 lg:px-[68px] pt-8 pb-7 sm:py-14 lg:pb-16 max-w-[820px]">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-[12px] text-white/65 mb-4"
          >
            {breadcrumbs.map((b, i) => (
              <span key={b.label} className="inline-flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="w-3.5 h-3.5 text-white/40" aria-hidden="true" />}
                {b.href ? (
                  <Link href={b.href} className="hover:text-[#9ee4ee] transition-colors">
                    {b.label}
                  </Link>
                ) : (
                  <span className="text-[#9ee4ee] font-semibold line-clamp-1">{b.label}</span>
                )}
              </span>
            ))}
          </nav>

          {/* Editorial Heading */}
          <h1
            className={`text-[26px] sm:text-[40px] lg:text-[50px] font-semibold text-white leading-[1.08] tracking-[-0.035em] ${
              uppercaseTitle ? 'uppercase' : ''
            }`}
          >
            {title}
          </h1>

          {subtitle && (
            <p className="text-[14px] sm:text-[16px] text-white/80 leading-[1.6] mt-3.5 max-w-[560px]">
              {subtitle}
            </p>
          )}

          {/* Quick Action Row */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mt-5 sm:mt-6">
            <Link
              href={secondaryHref}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-[8px] bg-white/12 hover:bg-white/20 border border-white/20 text-white text-[13px] font-semibold backdrop-blur-xs transition-colors"
            >
              <span>{secondaryLabel}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#9ee4ee]" aria-hidden="true" />
            </Link>
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 min-h-[42px] rounded-[8px] bg-transparent hover:bg-white/10 text-white/90 hover:text-white text-[13px] font-semibold transition-colors"
            >
              <span>Call {SITE.phoneDisplay}</span>
            </a>
          </div>

          {/* 3-Column Metrics Strip (Responsive grid on mobile, hairline dividers on sm+) */}
          {showMetrics && (
            <div className="grid grid-cols-3 gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-0 border-t border-white/15 pt-4 mt-6 max-w-[540px]">
              <div className="sm:pr-7">
                <p className="text-[18px] sm:text-[24px] font-semibold text-white tracking-[-0.03em] leading-none tabular-nums">
                  300+
                </p>
                <p className="text-[10px] sm:text-[11px] text-white/65 mt-1 font-medium">
                  PAN India Projects
                </p>
              </div>
              <div className="border-l border-white/25 pl-3 sm:px-7">
                <p className="text-[18px] sm:text-[24px] font-semibold text-white tracking-[-0.03em] leading-none tabular-nums">
                  10+ Yrs
                </p>
                <p className="text-[10px] sm:text-[11px] text-white/65 mt-1 font-medium">
                  Years Experience
                </p>
              </div>
              <a
                href={SITE.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/google border-l border-white/25 pl-3 sm:pl-7 inline-flex items-center gap-2 sm:gap-2.5"
                aria-label="Read verified 5.0 star Google Reviews for Fludio Water Solutions"
              >
                <span className="hidden xs:flex sm:flex w-7 h-7 sm:w-8 sm:h-8 rounded-[6px] bg-white items-center justify-center shadow-sm shrink-0">
                  <GoogleLogoMark className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[18px] sm:text-[24px] font-semibold text-white tracking-[-0.03em] leading-none tabular-nums inline-flex items-center gap-1">
                    <span>5.0</span>
                    <Star className="w-3.5 h-3.5 fill-[#f1b928] text-[#f1b928]" aria-hidden="true" />
                  </p>
                  <p className="text-[10px] sm:text-[11px] text-white/70 group-hover/google:text-[#9ee4ee] mt-1 font-medium transition-colors">
                    Google Reviews
                  </p>
                </div>
              </a>
            </div>
          )}
        </div>

        {/* Mobile Bottom Bar -> Desktop Signature Inverted White Corner Notch (Zero Overlap!) */}
        <div className="relative sm:absolute sm:bottom-0 sm:right-0 z-30 w-full sm:w-auto bg-white sm:rounded-tl-[22px] px-5 sm:px-6 py-4 sm:pt-4 sm:pb-4 flex flex-col items-start gap-1.5 border-t border-[#dde3e6] sm:border-t-0">
          <div
            aria-hidden="true"
            className="hidden sm:block absolute -top-[22px] right-0 w-[22px] h-[22px] notch-scoop-top pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="hidden sm:block absolute bottom-0 -left-[22px] w-[22px] h-[22px] notch-scoop-left pointer-events-none"
          />
          <PillActionLink href={ctaHref} label={ctaLabel} variant="dark" className="w-full sm:w-auto" />
          <p className="text-[11px] text-[#5a676c] pl-0.5 sm:pl-1">{ctaCaption}</p>
        </div>
      </div>
    </section>
  );
}
