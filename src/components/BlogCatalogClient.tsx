'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';

export interface BlogListCard {
  id: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  imageUrl: string;
}

export function BlogCatalogClient({ blogs }: { blogs: BlogListCard[] }) {
  const [selectedCat, setSelectedCat] = useState('All');
  const [query, setQuery] = useState('');

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const b of blogs) {
      counts.set(b.category, (counts.get(b.category) || 0) + 1);
    }
    return ['All', ...Array.from(counts.keys()).sort()];
  }, [blogs]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogs.filter((b) => {
      const catOk = selectedCat === 'All' || b.category === selectedCat;
      const qOk =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [blogs, selectedCat, query]);

  return (
    <div className="space-y-8">
      {/* Search & Category Controls */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs space-y-4">
        <div className="relative max-w-xl mx-auto">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${blogs.length} fountain guides & articles...`}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-base sm:text-sm focus:outline-none focus:border-secondary"
          />
        </div>

        <div className="flex overflow-x-auto no-scrollbar md:flex-wrap md:justify-center gap-2 pb-1 md:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`shrink-0 whitespace-nowrap px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-headline font-bold transition-all cursor-pointer ${
                selectedCat === cat
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-50 border border-slate-200 text-slate-700 hover:border-cyan-600 hover:text-cyan-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <div className="text-xs font-semibold text-on-surface-variant">
        Showing {filtered.length} of {blogs.length} fountain guides
      </div>

      {/* Blog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {filtered.map((b) => (
          <Link
            key={b.id}
            href={`/fountain-engineering-blog/${b.id}`}
            className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xs hover:shadow-md hover:border-secondary/40 transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="h-44 bg-slate-900 overflow-hidden">
                <img
                  src={b.imageUrl}
                  alt={b.title}
                  width={480}
                  height={260}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-2 text-[11px] font-bold mb-2">
                  <span className="text-[#006876] uppercase tracking-[0.08em]">
                    {b.category}
                  </span>
                  <span className="text-slate-500 font-medium">{b.readTime}</span>
                </div>
                <h2 className="font-headline text-base font-bold text-slate-900 group-hover:text-secondary transition-colors line-clamp-2 mb-2 leading-snug">
                  {b.title}
                </h2>
                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  {b.description}
                </p>
              </div>
            </div>
            <div className="px-5 pb-5 text-xs font-bold text-secondary inline-flex items-center gap-1">
              Read Guide <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
