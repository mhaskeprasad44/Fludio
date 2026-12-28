'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CardImageSliderProps {
  images: string[];
  alt: string;
  badge?: string;
  heightClass?: string;
  videoCount?: number;
}

export function CardImageSlider({
  images,
  alt,
  badge,
  heightClass = 'h-48',
  videoCount = 0,
}: CardImageSliderProps) {
  const safeImages = images.filter(Boolean);
  const list = safeImages.length > 0 ? safeImages : ['/images/realtime-products/fludio-ip68-304l-submersible-underwater-led-fountain-light-01.jpeg'];
  const [idx, setIdx] = useState(0);

  const prev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIdx((n) => (n - 1 + list.length) % list.length);
  };

  const next = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIdx((n) => (n + 1) % list.length);
  };

  return (
    <div className={`relative ${heightClass} overflow-hidden bg-slate-900 select-none`}>
      <img
        src={list[idx]}
        alt={alt}
        width={480}
        height={280}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
      />
      {badge && (
        <span className="absolute top-3 left-3 bg-slate-900/85 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider border border-white/10 shadow-xs z-10 pointer-events-none">
          {badge}
        </span>
      )}
      {list.length > 1 && (
        <>
          <span className="absolute top-3 right-3 bg-slate-900/85 backdrop-blur-md text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border border-white/15 z-10 pointer-events-none">
            {idx + 1}/{list.length}
            {videoCount > 0 ? ` • ${videoCount}V` : ''}
          </span>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous photo"
            className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-8 sm:h-8 rounded-md bg-white/95 hover:bg-white text-slate-900 shadow-md flex items-center justify-center z-20 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next photo"
            className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-8 sm:h-8 rounded-md bg-white/95 hover:bg-white text-slate-900 shadow-md flex items-center justify-center z-20 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </>
      )}
    </div>
  );
}
