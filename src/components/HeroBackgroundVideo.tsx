'use client';

import { useEffect, useState } from 'react';

interface HeroBackgroundVideoProps {
  posterSrc: string;
  videoSrc: string;
}

/**
 * Renders an immediate high-priority WebP poster image for fast LCP,
 * then lazily loads and fades in the compressed background video on capable connections.
 */
export function HeroBackgroundVideo({ posterSrc, videoSrc }: HeroBackgroundVideoProps) {
  const [loadVideo, setLoadVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } };
    const slowOrSaveData =
      nav.connection?.saveData === true ||
      nav.connection?.effectiveType === '2g' ||
      nav.connection?.effectiveType === 'slow-2g';

    if (prefersReducedMotion || slowOrSaveData) return;

    const timer = window.setTimeout(() => setLoadVideo(true), 600);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <img
        src={posterSrc}
        alt="Fludio Architectural Musical Fountain Showcase"
        width={1440}
        height={810}
        fetchPriority="high"
        loading="eager"
        decoding="async"
        className="w-full h-full object-cover scale-105"
      />
      {loadVideo && (
        <video
          src={videoSrc}
          poster={posterSrc}
          preload="none"
          autoPlay
          muted
          loop
          playsInline
          onCanPlay={() => setVideoReady(true)}
          className={`absolute inset-0 w-full h-full object-cover scale-105 transition-opacity duration-700 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/50 via-slate-950/20 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-slate-950/20 z-10 pointer-events-none" />
    </div>
  );
}
