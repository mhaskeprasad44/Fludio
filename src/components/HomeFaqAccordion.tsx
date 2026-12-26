'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import type { FaqItem } from '@/lib/catalog';

/**
 * Zaiwter-inspired 2-column numbered FAQ accordion grid.
 * Uses crisp architectural rounded-[12px] cards and square bordered + toggles (zero capsules).
 */
export function HomeFaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  const [openId, setOpenId] = useState<string | number | null>(faqs[0]?.id ?? null);

  const midpoint = Math.ceil(faqs.length / 2);
  const leftColumn = faqs.slice(0, midpoint);
  const rightColumn = faqs.slice(midpoint);

  const renderItem = (f: FaqItem) => {
    const isOpen = openId === f.id;
    return (
      <div
        key={f.id}
        className={`rounded-[14px] border transition-colors ${
          isOpen
            ? 'border-[#006876] bg-[#f3f6f7]/70'
            : 'border-[#dde3e6] bg-white hover:border-[#006876]/50'
        }`}
      >
        <button
          type="button"
          onClick={() => setOpenId(isOpen ? null : f.id)}
          aria-expanded={isOpen}
          className="flex items-center justify-between gap-4 w-full px-5 sm:px-6 py-5 text-left cursor-pointer group"
        >
          <span className="text-[16px] sm:text-[17px] font-semibold text-[#101713] group-hover:text-[#006876] tracking-[-0.02em] leading-[1.35] transition-colors">
            {f.question}
          </span>
          <span
            className={`w-9 h-9 rounded-[8px] border flex items-center justify-center shrink-0 transition-all duration-200 ${
              isOpen
                ? 'bg-[#082633] border-[#082633] text-white'
                : 'bg-white border-[#dde3e6] text-[#101713] group-hover:border-[#006876] group-hover:text-[#006876]'
            }`}
          >
            <Plus
              className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`}
              aria-hidden="true"
            />
          </span>
        </button>
        {isOpen && (
          <div className="px-5 sm:px-6 pb-5 pt-0 text-[14px] sm:text-[15px] text-[#5a676c] leading-[1.65] border-t border-[#dde3e6]/70 mt-0 pt-3.5">
            {f.answer}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
      <div className="space-y-4">{leftColumn.map((f) => renderItem(f))}</div>
      <div className="space-y-4">{rightColumn.map((f) => renderItem(f))}</div>
    </div>
  );
}
