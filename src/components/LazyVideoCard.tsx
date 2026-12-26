'use client';

import { useState } from 'react';
import { Play } from 'lucide-react';

interface LazyVideoCardProps {
  src: string;
  poster: string;
  title: string;
  badge?: string;
  className?: string;
}

/**
 * Click-to-play video facade: renders a lightweight WebP poster thumbnail with zero
 * video network transfer until the visitor clicks Play.
 */
export function LazyVideoCard({ src, poster, title, badge, className = '' }: LazyVideoCardProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={`relative aspect-video bg-slate-950 overflow-hidden ${className}`}>
      {playing ? (
        <video
          controls
          autoPlay
          playsInline
          preload="auto"
          poster={poster}
          title={title}
          className="w-full h-full object-cover"
        >
          <source src={src} type="video/mp4" />
        </video>
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
          className="relative w-full h-full block group/vid cursor-pointer text-left"
        >
          <img
            src={poster}
            alt={title}
            width={720}
            height={405}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-500 group-hover/vid:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/15 to-transparent transition-colors group-hover/vid:bg-slate-950/35" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="w-14 h-14 rounded-xl bg-white/95 group-hover/vid:bg-secondary text-primary group-hover/vid:text-white shadow-xl flex items-center justify-center transition-all duration-300 group-hover/vid:scale-110">
              <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
            </span>
          </span>
          <span className="absolute bottom-2.5 right-2.5 bg-slate-950/80 backdrop-blur-xs text-white text-[10px] font-mono font-semibold px-2 py-0.5 rounded border border-white/15">
            HD Video
          </span>
        </button>
      )}
      {badge && (
        <span className="absolute top-2.5 left-2.5 bg-primary/90 text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded uppercase tracking-wider pointer-events-none shadow-xs z-10">
          {badge}
        </span>
      )}
    </div>
  );
}
