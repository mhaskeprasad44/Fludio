'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Film, Image as ImageIcon, Play } from 'lucide-react';
import type { ProductMediaItem } from '@/lib/catalog';

interface ProductMediaGalleryProps {
  media: ProductMediaItem[];
  fallbackImage: string;
  productTitle: string;
}

/**
 * Interactive product gallery: images lazy-load, and videos never load MP4 bytes
 * until selected and explicitly played by the user.
 */
export function ProductMediaGallery({ media, fallbackImage, productTitle }: ProductMediaGalleryProps) {
  const list = media.length > 0 ? media : [{ type: 'image' as const, src: fallbackImage, title: productTitle }];
  const [activeIdx, setActiveIdx] = useState(0);
  const [playActiveVideo, setPlayActiveVideo] = useState(false);

  const current = list[activeIdx] || list[0];
  const photoCount = list.filter((m) => m.type !== 'video').length;
  const videoCount = list.filter((m) => m.type === 'video').length;

  const selectIndex = (n: number) => {
    const next = (n + list.length) % list.length;
    setActiveIdx(next);
    setPlayActiveVideo(false);
  };

  return (
    <div className="space-y-3">
      {/* Main Stage */}
      <div className="relative aspect-[4/3] sm:aspect-video rounded-2xl overflow-hidden bg-slate-950 border border-outline-variant/30 shadow-md">
        {current.type === 'video' ? (
          playActiveVideo ? (
            <video
              key={current.src}
              controls
              autoPlay
              playsInline
              preload="auto"
              poster={current.poster || fallbackImage}
              className="w-full h-full object-contain bg-black"
            >
              <source src={current.src} type="video/mp4" />
            </video>
          ) : (
            <button
              type="button"
              onClick={() => setPlayActiveVideo(true)}
              aria-label={`Play video: ${current.title || productTitle}`}
              className="relative w-full h-full block group cursor-pointer"
            >
              <img
                src={current.poster || fallbackImage}
                alt={current.title || productTitle}
                width={800}
                height={500}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-slate-950/40 flex flex-col items-center justify-center gap-3">
                <span className="w-16 h-16 rounded-2xl bg-white/95 group-hover:bg-secondary text-primary group-hover:text-white shadow-2xl flex items-center justify-center transition-all group-hover:scale-110">
                  <Play className="w-7 h-7 fill-current ml-0.5" />
                </span>
                <span className="text-xs font-semibold text-white bg-slate-950/75 px-3 py-1 rounded-md border border-white/15">
                  Click to Stream HD Video
                </span>
              </div>
            </button>
          )
        ) : (
          <img
            src={current.src}
            alt={current.title || productTitle}
            width={800}
            height={500}
            loading={activeIdx === 0 ? 'eager' : 'lazy'}
            className="w-full h-full object-cover"
          />
        )}

        {/* Top badges */}
        <div className="absolute top-3 left-3 flex items-center gap-2 z-10 pointer-events-none">
          <span className="bg-slate-950/85 backdrop-blur-md text-white text-[11px] font-mono font-bold px-2.5 py-1 rounded-md border border-white/15 inline-flex items-center gap-1.5">
            <ImageIcon className="w-3.5 h-3.5 text-cyan-400" />
            {photoCount} Photos{videoCount > 0 ? ` • ${videoCount} Videos` : ''}
          </span>
        </div>

        <span className="absolute top-3 right-3 bg-slate-950/85 text-white text-[11px] font-mono font-bold px-2.5 py-1 rounded-md border border-white/15 z-10 pointer-events-none">
          {activeIdx + 1} / {list.length}
        </span>

        {list.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => selectIndex(activeIdx - 1)}
              aria-label="Previous media"
              className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-white/95 hover:bg-white text-slate-900 shadow-lg flex items-center justify-center z-20 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => selectIndex(activeIdx + 1)}
              aria-label="Next media"
              className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-white/95 hover:bg-white text-slate-900 shadow-lg flex items-center justify-center z-20 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnail Strip */}
      {list.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {list.map((item, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={`${item.src}-${idx}`}
                type="button"
                onClick={() => selectIndex(idx)}
                className={`relative w-20 h-14 rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                  isSelected ? 'border-secondary ring-2 ring-secondary/30' : 'border-transparent opacity-75 hover:opacity-100'
                }`}
                aria-label={`View media ${idx + 1}`}
              >
                {item.type === 'video' ? (
                  <div className="w-full h-full bg-slate-900 flex flex-col items-center justify-center text-white">
                    <Film className="w-4 h-4 text-cyan-400" />
                    <span className="text-[9px] font-mono mt-0.5">VIDEO</span>
                  </div>
                ) : (
                  <img
                    src={item.src}
                    alt=""
                    width={80}
                    height={56}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
