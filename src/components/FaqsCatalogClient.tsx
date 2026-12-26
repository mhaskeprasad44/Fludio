'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { whatsappUrl } from '@/data/siteConfig';
import type { FaqItem } from '@/lib/catalog';

export function FaqsCatalogClient({ faqs }: { faqs: FaqItem[] }) {
  const categories = Array.from(new Set(faqs.map((f) => f.category)));
  const [activeCat, setActiveCat] = useState('all');

  const visible = activeCat === 'all' ? faqs : faqs.filter((f) => f.category === activeCat);

  return (
    <div className="space-y-8 sm:space-y-10">
      <div className="flex overflow-x-auto no-scrollbar md:flex-wrap md:justify-center items-center gap-2 pb-1 md:pb-0">
        <button
          type="button"
          onClick={() => setActiveCat('all')}
          className={`shrink-0 whitespace-nowrap px-4 py-2.5 min-h-[42px] rounded-lg font-headline text-xs font-bold transition-all cursor-pointer ${
            activeCat === 'all'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'bg-white border border-slate-200 text-slate-700 hover:border-cyan-600 hover:text-cyan-600'
          }`}
        >
          All Questions
        </button>
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setActiveCat(c)}
            className={`shrink-0 whitespace-nowrap px-4 py-2.5 min-h-[42px] rounded-lg font-headline text-xs font-bold transition-all cursor-pointer ${
              activeCat === c
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-700 hover:border-cyan-600 hover:text-cyan-600'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="space-y-4 max-w-4xl mx-auto">
        {visible.map((f, idx) => (
          <details
            key={f.id}
            open={idx === 0}
            className="group bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-2xs open:shadow-md transition-all"
          >
            <summary className="flex items-center justify-between gap-4 cursor-pointer list-none select-none font-bold text-slate-900 text-[15px] sm:text-lg">
              <span>{f.question}</span>
              <ChevronDown
                className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform shrink-0"
                aria-hidden="true"
              />
            </summary>
            <div className="pt-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 mt-4">
              <p>{f.answer}</p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#006876]">
                  {f.category}
                </span>
                <a
                  href={whatsappUrl(`Hi Fludio, I have a question about: ${f.question}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-600 hover:text-cyan-700 font-bold py-1"
                >
                  Ask More on WhatsApp &rarr;
                </a>
              </div>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
