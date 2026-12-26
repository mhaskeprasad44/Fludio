'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, MessageSquare } from 'lucide-react';
import { PillActionLink, SectionPill } from '@/components/ClearflowPrimitives';
import { whatsappUrl } from '@/data/siteConfig';
import type { NormalizedCategory } from '@/lib/catalog';

export interface HomeProductCardItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  imageUrl: string;
  category: NormalizedCategory;
  categoryLabel: string;
}

const TABS: { key: 'all' | NormalizedCategory; label: string }[] = [
  { key: 'all', label: 'Featured' },
  { key: 'fountain', label: 'Water Fountains' },
  { key: 'nozzles', label: 'Nozzles & Jets' },
  { key: 'lights', label: 'IP68 Lights' },
  { key: 'accessories', label: 'Controls & Pumps' },
];

export function HomeProductsCarousel({ items }: { items: HomeProductCardItem[] }) {
  const [active, setActive] = useState<'all' | NormalizedCategory>('all');

  const visible =
    active === 'all' ? items.slice(0, 8) : items.filter((p) => p.category === active).slice(0, 8);

  return (
    <section
      id="homepage-products-showcase"
      className="w-full max-w-[1440px] mx-auto px-3 sm:px-8 py-14 sm:py-20 lg:py-24"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="space-y-4 max-w-[650px]">
          <SectionPill label={`Factory Hardware • ${items.length} Engineered Systems`} />
          <h2 className="text-[32px] sm:text-[40px] font-semibold text-[#101713] tracking-[-0.035em] leading-[1.12]">
            Stainless steel fountain nozzles, lights &amp; controls.
          </h2>
          <p className="text-[16px] sm:text-[18px] text-[#5a676c] leading-[1.6]">
            Made and water-tested at our Pune factory for long-lasting daily performance.
          </p>
        </div>

        <PillActionLink href="/water-fountain-products" label={`See All ${items.length} Products`} />
      </div>

      {/* Category Filter Strip (Swipeable on mobile, wrapped on tablet/desktop) */}
      <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap gap-2 mb-8 pb-1 sm:pb-0">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActive(tab.key)}
            className={`shrink-0 whitespace-nowrap px-4 py-2.5 min-h-[42px] rounded-[8px] text-[13px] font-semibold transition-colors cursor-pointer ${
              active === tab.key
                ? 'bg-[#101713] text-white'
                : 'bg-[#f3f6f7] border border-[#dde3e6] text-[#5a676c] hover:border-[#101713] hover:text-[#101713]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Clean Editorial Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {visible.map((p) => (
          <div
            key={p.id}
            className="group bg-white border border-[#dde3e6] hover:border-[#006876] rounded-[20px] overflow-hidden transition-colors flex flex-col justify-between"
          >
            <div>
              <Link
                href={`/water-fountain-products/${p.slug}`}
                className="block relative aspect-[4/3] bg-[#082633] overflow-hidden"
              >
                <img
                  src={p.imageUrl}
                  alt={p.title}
                  width={400}
                  height={300}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 bg-white/95 text-[#101713] text-[10px] font-bold px-2.5 py-1 rounded-[6px] uppercase tracking-[0.08em]">
                  {p.categoryLabel}
                </span>
              </Link>
              <div className="p-5">
                <h3 className="text-[16px] font-semibold text-[#101713] group-hover:text-[#006876] transition-colors tracking-[-0.02em] line-clamp-2 mb-1.5">
                  <Link href={`/water-fountain-products/${p.slug}`}>{p.title}</Link>
                </h3>
                <p className="text-[13px] text-[#5a676c] line-clamp-2 leading-[1.55]">
                  {p.description}
                </p>
              </div>
            </div>
            <div className="px-5 pb-5 flex items-center justify-between gap-2 pt-2 border-t border-[#dde3e6]/70">
              <Link
                href={`/water-fountain-products/${p.slug}`}
                className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#101713] hover:text-[#006876]"
              >
                <span>View Details</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <a
                href={whatsappUrl(`Hi Fludio, please share pricing and details for ${p.title}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#006876] hover:text-[#101713]"
                aria-label={`Get WhatsApp quote for ${p.title}`}
              >
                <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Get Price</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
