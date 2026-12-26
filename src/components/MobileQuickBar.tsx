'use client';

import { Phone } from 'lucide-react';
import { SITE, whatsappUrl } from '@/data/siteConfig';

function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98.99-3.64-.24-.37a9.87 9.87 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.88-9.9 9.88Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

/**
 * Responsive Floating Call & WhatsApp Contact Controls:
 * - Mobile (< md): Ergonomic fixed bottom bar with thumb-reach Call & WhatsApp buttons (safe-area aware)
 * - Tablet & Desktop (md+): Floating rounded-square icon stack pinned bottom-right with smooth hover labels
 */
export function MobileQuickBar() {
  const waHref = whatsappUrl('Hi Fludio, I would like a free quote for a water fountain project.');

  return (
    <>
      {/* Mobile Fixed Bottom Quick-Action Bar (< md) */}
      <div
        role="region"
        aria-label="Quick Contact Actions"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#dde3e6] shadow-[0_-6px_24px_rgba(8,38,51,0.08)] px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]"
      >
        <div className="max-w-lg mx-auto grid grid-cols-2 gap-2.5">
          <a
            href={SITE.phoneHref}
            className="h-11 rounded-[8px] border border-[#082633]/15 bg-[#082633] active:bg-[#006876] text-white text-[13px] font-bold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Phone className="w-4 h-4 text-[#9ee4ee] shrink-0" aria-hidden="true" />
            <span>Call Now</span>
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="h-11 rounded-[8px] bg-[#16a34a] active:bg-[#15803d] text-white text-[13px] font-bold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Tablet & Desktop Floating Rounded-Square Call + WhatsApp Icons (md+) */}
      <div
        role="region"
        aria-label="Floating Call and WhatsApp Buttons"
        className="hidden md:flex fixed bottom-6 right-5 lg:right-7 z-40 flex-col items-end gap-3"
      >
        {/* Floating Call Button */}
        <a
          href={SITE.phoneHref}
          aria-label={`Call Fludio Water Solutions at ${SITE.phoneDisplay}`}
          className="group flex items-center gap-0 hover:gap-2.5 h-12 rounded-[12px] bg-[#082633] hover:bg-[#006876] text-white border border-white/15 shadow-[0_10px_28px_rgba(8,38,51,0.28)] px-3 transition-all duration-200"
        >
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-[175px] transition-all duration-300 text-[13px] font-semibold">
            Call {SITE.phoneDisplay}
          </span>
          <span className="w-6 h-6 flex items-center justify-center shrink-0">
            <Phone className="w-5 h-5 text-[#9ee4ee] group-hover:text-white transition-colors" aria-hidden="true" />
          </span>
        </a>

        {/* Floating WhatsApp Button */}
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Fludio Water Solutions on WhatsApp"
          className="group flex items-center gap-0 hover:gap-2.5 h-12 rounded-[12px] bg-[#16a34a] hover:bg-[#15803d] text-white border border-white/20 shadow-[0_10px_28px_rgba(22,163,74,0.34)] px-3 transition-all duration-200"
        >
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-[155px] transition-all duration-300 text-[13px] font-semibold">
            WhatsApp Quote
          </span>
          <span className="w-6 h-6 flex items-center justify-center shrink-0">
            <WhatsAppIcon className="w-5 h-5 text-white" />
          </span>
        </a>
      </div>
    </>
  );
}
