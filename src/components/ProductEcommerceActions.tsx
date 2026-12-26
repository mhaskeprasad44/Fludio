'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  FileText,
  MessageSquare,
  Phone,
  ShieldCheck,
  Truck,
  Wrench,
} from 'lucide-react';
import { SITE, whatsappUrl } from '@/data/siteConfig';

export interface ProductVariantOption {
  name: string;
  spec?: string;
  description?: string;
}

interface ProductEcommerceActionsProps {
  productTitle: string;
  variants: ProductVariantOption[];
  features: string[];
  datasheetUrl?: string;
}

export function ProductEcommerceActions({
  productTitle,
  variants,
  features,
  datasheetUrl,
}: ProductEcommerceActionsProps) {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const activeVariant = variants[selectedVariantIdx] ?? null;

  const enquiryMessage = activeVariant
    ? `Hi Fludio, I would like details and a factory quote for ${productTitle} (Model: ${activeVariant.name}).`
    : `Hi Fludio, I would like details and a factory quote for ${productTitle}.`;

  return (
    <div className="space-y-6">
      {/* Interactive Variant / Model Selector (E-Commerce Style) */}
      {variants.length > 0 && (
        <div className="space-y-3 pt-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#5a676c]">
              Select Variant / Model
            </span>
            <span className="text-[12px] font-semibold text-[#006876]">
              {variants.length} Options Available
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {variants.map((v, idx) => {
              const active = idx === selectedVariantIdx;
              return (
                <button
                  key={`${v.name}-${idx}`}
                  type="button"
                  onClick={() => setSelectedVariantIdx(idx)}
                  className={`px-3.5 py-2 min-h-[40px] rounded-[8px] text-[12px] sm:text-[13px] font-semibold border transition-all cursor-pointer text-left ${
                    active
                      ? 'bg-[#082633] text-white border-[#082633] shadow-xs'
                      : 'bg-white text-[#101713] border-[#dde3e6] hover:border-[#006876] hover:text-[#006876]'
                  }`}
                >
                  {v.name}
                </button>
              );
            })}
          </div>

          {activeVariant && (activeVariant.spec || activeVariant.description) && (
            <div className="p-3.5 rounded-[10px] bg-[#f3f6f7] border border-[#dde3e6] space-y-1">
              {activeVariant.spec && (
                <p className="text-[12px] font-bold text-[#006876]">{activeVariant.spec}</p>
              )}
              {activeVariant.description && (
                <p className="text-[13px] text-[#5a676c] leading-[1.55]">
                  {activeVariant.description}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* Key Highlights Checklist */}
      {features.length > 0 && (
        <div className="space-y-2.5 pt-2 border-t border-[#dde3e6]">
          <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#5a676c]">
            Key Highlights
          </p>
          <ul className="space-y-2">
            {features.slice(0, 5).map((feat) => (
              <li key={feat} className="flex items-start gap-2.5 text-[14px] text-[#101713] leading-[1.5]">
                <CheckCircle2 className="w-4 h-4 text-[#006876] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* E-Commerce Primary Enquiry Actions (Zero displayed prices) */}
      <div className="space-y-3 pt-3 border-t border-[#dde3e6]">
        <a
          href={whatsappUrl(enquiryMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full h-12 px-6 rounded-[10px] bg-[#082633] hover:bg-[#006876] text-white font-bold text-[14px] inline-flex items-center justify-center gap-2.5 transition-colors shadow-sm"
        >
          <MessageSquare className="w-4 h-4 text-[#9ee4ee] shrink-0" aria-hidden="true" />
          <span>Enquire on WhatsApp</span>
        </a>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <a
            href={SITE.phoneHref}
            className="h-11 px-4 rounded-[10px] bg-white hover:bg-[#f3f6f7] border border-[#dde3e6] hover:border-[#006876] text-[#101713] font-semibold text-[13px] inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Phone className="w-4 h-4 text-[#006876] shrink-0" aria-hidden="true" />
            <span>Call {SITE.phoneDisplay}</span>
          </a>

          {datasheetUrl ? (
            <a
              href={datasheetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="h-11 px-4 rounded-[10px] bg-[#d9f0f4]/70 hover:bg-[#d9f0f4] border border-[#006876]/20 text-[#082633] font-semibold text-[13px] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <FileText className="w-4 h-4 text-[#006876] shrink-0" aria-hidden="true" />
              <span>Download PDF Sheet</span>
            </a>
          ) : (
            <Link
              href="/contact-water-fountain-experts"
              className="h-11 px-4 rounded-[10px] bg-[#f3f6f7] hover:bg-[#d9f0f4] border border-[#dde3e6] text-[#101713] font-semibold text-[13px] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Request Custom Quote &rarr;</span>
            </Link>
          )}
        </div>
      </div>

      {/* 3-Column E-Commerce Delivery & Warranty Strip */}
      <div className="grid grid-cols-3 gap-2.5 pt-2">
        <div className="p-3 rounded-[10px] bg-[#f3f6f7] border border-[#dde3e6] text-center space-y-1">
          <ShieldCheck className="w-4 h-4 text-[#006876] mx-auto" aria-hidden="true" />
          <p className="text-[11px] font-bold text-[#101713] leading-tight">Pune Factory Made</p>
        </div>
        <div className="p-3 rounded-[10px] bg-[#f3f6f7] border border-[#dde3e6] text-center space-y-1">
          <Truck className="w-4 h-4 text-[#006876] mx-auto" aria-hidden="true" />
          <p className="text-[11px] font-bold text-[#101713] leading-tight">All-India Delivery</p>
        </div>
        <div className="p-3 rounded-[10px] bg-[#f3f6f7] border border-[#dde3e6] text-center space-y-1">
          <Wrench className="w-4 h-4 text-[#006876] mx-auto" aria-hidden="true" />
          <p className="text-[11px] font-bold text-[#101713] leading-tight">Setup &amp; AMC Care</p>
        </div>
      </div>
    </div>
  );
}
