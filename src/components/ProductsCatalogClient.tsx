'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MessageSquare } from 'lucide-react';
import { CardImageSlider } from '@/components/CardImageSlider';
import { whatsappUrl } from '@/data/siteConfig';
import type { NormalizedCategory } from '@/lib/catalog';

export interface CatalogProductCard {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: NormalizedCategory;
  categoryLabel: string;
  images: string[];
  videoCount: number;
}

export function ProductsCatalogClient({ products }: { products: CatalogProductCard[] }) {
  const [filter, setFilter] = useState<'all' | NormalizedCategory>('all');

  const counts = {
    all: products.length,
    fountain: products.filter((p) => p.category === 'fountain').length,
    nozzles: products.filter((p) => p.category === 'nozzles').length,
    lights: products.filter((p) => p.category === 'lights').length,
    accessories: products.filter((p) => p.category === 'accessories').length,
  };

  const tabs: { key: 'all' | NormalizedCategory; label: string }[] = [
    { key: 'all', label: `All Products (${counts.all})` },
    { key: 'fountain', label: `Water Fountains (${counts.fountain})` },
    { key: 'nozzles', label: `Fountain Nozzles & Jets (${counts.nozzles})` },
    { key: 'lights', label: `Underwater & Landscape Lights (${counts.lights})` },
    { key: 'accessories', label: `Hardware & Control Accessories (${counts.accessories})` },
  ];

  const visible = filter === 'all' ? products : products.filter((p) => p.category === filter);

  return (
    <div>
      <div className="flex overflow-x-auto no-scrollbar md:flex-wrap md:justify-center items-center gap-2.5 mb-8 sm:mb-10 pb-1 md:pb-0">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={`shrink-0 whitespace-nowrap px-4 sm:px-5 py-2.5 min-h-[42px] rounded-lg font-headline text-xs font-bold transition-all cursor-pointer ${
              filter === tab.key
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-700 hover:border-cyan-600 hover:text-cyan-600'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {visible.map((p) => (
          <div
            key={p.id}
            className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <CardImageSlider
                images={p.images}
                alt={p.title}
                badge={p.categoryLabel}
                heightClass="h-48"
                videoCount={p.videoCount}
              />
              <div className="p-6">
                <h2 className="font-headline text-lg font-bold text-slate-900 mb-2 leading-snug">
                  <Link
                    href={`/water-fountain-products/${p.slug}`}
                    className="hover:text-cyan-600 transition-colors"
                  >
                    {p.title}
                  </Link>
                </h2>
                <p className="text-sm text-slate-600 line-clamp-2 mb-2 leading-relaxed">
                  {p.description}
                </p>
              </div>
            </div>
            <div className="px-6 pb-6 pt-0 flex items-center gap-2">
              <Link
                href={`/water-fountain-products/${p.slug}`}
                className="flex-1 bg-slate-50 hover:bg-cyan-600 hover:text-white text-slate-800 text-xs font-bold py-2.5 px-3 rounded-lg border border-slate-200 hover:border-cyan-600 transition-all flex items-center justify-center gap-1.5"
              >
                <span>View Details &amp; Videos</span> &rarr;
              </Link>
              <a
                href={whatsappUrl(`Hi Fludio, please share pricing and details for ${p.title}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white hover:bg-primary border border-secondary text-primary hover:text-white text-xs font-bold py-2.5 px-3 rounded-lg transition-all whitespace-nowrap inline-flex items-center gap-1.5"
                title="Enquire on WhatsApp"
              >
                <MessageSquare className="w-3.5 h-3.5 text-secondary shrink-0" aria-hidden="true" />
                Enquire
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
