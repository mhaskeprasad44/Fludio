'use client';

import { MessageSquare, Phone } from 'lucide-react';
import { SITE, whatsappUrl } from '@/data/siteConfig';

/**
 * Slim architectural mobile sticky bottom bar (< lg) giving thumb-reach Call & WhatsApp Enquiry.
 * Zero capsule pills; respects iOS/Android safe-area-inset-bottom.
 */
export function MobileQuickBar() {
  return (
    <div
      role="region"
      aria-label="Quick Contact Actions"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#dde3e6] shadow-[0_-6px_24px_rgba(8,38,51,0.08)] px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]"
    >
      <div className="max-w-lg mx-auto grid grid-cols-2 gap-2.5">
        <a
          href={SITE.phoneHref}
          className="h-11 rounded-[8px] border border-[#dde3e6] bg-[#f3f6f7] active:bg-[#e6ecef] text-[#101713] text-[13px] font-bold inline-flex items-center justify-center gap-2 transition-colors"
        >
          <Phone className="w-4 h-4 text-[#006876] shrink-0" aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <a
          href={whatsappUrl('Hi Fludio, I would like a free quote for a water fountain project.')}
          target="_blank"
          rel="noopener noreferrer"
          className="h-11 rounded-[8px] bg-[#082633] active:bg-[#006876] text-white text-[13px] font-bold inline-flex items-center justify-center gap-2 transition-colors"
        >
          <MessageSquare className="w-4 h-4 text-[#9ee4ee] shrink-0" aria-hidden="true" />
          <span>WhatsApp Quote</span>
        </a>
      </div>
    </div>
  );
}
