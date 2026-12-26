'use client';

import { useState } from 'react';
import { ArrowRight, MapPin, MessageSquare, Play, X } from 'lucide-react';
import { HOMEPAGE_VIDEOS, type VideoReelCategory } from '@/data/homepageVideos';
import { PillActionLink } from '@/components/ClearflowPrimitives';
import { whatsappUrl } from '@/data/siteConfig';

type FilterKey = 'all' | VideoReelCategory;

/**
 * Direct In-Card Playable Video Gallery ("Our completed fountains in live action.")
 * - Clean architectural card grid where EVERY video plays directly inside its own card
 * - Zero video bytes loaded on initial page load (lightweight WebP poster facade until clicked)
 * - Playing a new card automatically stops the previously playing video (no overlapping audio)
 * - Zero capsule pills, zero number badges, simple everyday English
 */
export function HomeVideoCarousel() {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [playingId, setPlayingId] = useState<string | null>(null);

  const filterTabs: { key: FilterKey; label: string }[] = [
    { key: 'all', label: 'All Site Videos' },
    { key: 'musical', label: 'Musical Fountains' },
    { key: 'architectural', label: 'Waterwalls, Rings & Dry Decks' },
    { key: 'lakes-screens', label: 'Water Screens & Lakes' },
  ];

  const filteredVideos =
    filter === 'all'
      ? HOMEPAGE_VIDEOS
      : HOMEPAGE_VIDEOS.filter((v) => v.category === filter);

  const handleFilterChange = (nextFilter: FilterKey) => {
    setFilter(nextFilter);
    setPlayingId(null);
  };

  return (
    <section
      id="hero-video-showcase-slider"
      className="w-full max-w-[1440px] mx-auto px-3 sm:px-8 py-6 sm:py-10"
    >
      <div className="w-full rounded-[22px] sm:rounded-[34px] bg-[#082633] text-white px-4 sm:px-10 lg:px-14 py-10 sm:py-16 lg:py-20 space-y-8 sm:space-y-10">
        {/* Clean Editorial Split Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-3">
            <h2 className="text-[32px] sm:text-[42px] lg:text-[46px] font-semibold text-white tracking-[-0.035em] leading-[1.08]">
              Our completed fountains in live action.
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <p className="text-[15px] sm:text-[16px] text-white/75 leading-[1.6]">
              Watch real videos from Sawantwadi, Satara, Andhra Pradesh, Gujarat, Nandur Shingote, Pagariya, Sangli, and Pune. Click play on any card to watch right here.
            </p>
            <div>
              <PillActionLink
                href="/water-fountain-projects-portfolio"
                label="See All Projects"
                variant="light"
              />
            </div>
          </div>
        </div>

        {/* Clean Square Category Filter Bar (Swipeable single row on mobile, wrapped on tablet/desktop) */}
        <div className="flex overflow-x-auto no-scrollbar md:flex-wrap items-center gap-2 border-y border-white/15 py-4 sm:py-5">
          {filterTabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => handleFilterChange(tab.key)}
                className={`shrink-0 whitespace-nowrap px-4 py-2.5 min-h-[42px] rounded-[8px] text-[13px] font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-white text-[#082633] border-white shadow-sm'
                    : 'bg-white/[0.06] text-white/80 border-white/15 hover:bg-white/14 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Direct In-Card Playable Video Grid */}
        <div
          id="hero-video-track"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredVideos.map((item) => {
            const isPlaying = playingId === item.id;
            return (
              <article
                key={item.id}
                className={`group rounded-[18px] overflow-hidden border transition-all flex flex-col justify-between bg-[#0c3142] ${
                  isPlaying
                    ? 'border-[#9ee4ee] shadow-2xl ring-1 ring-[#9ee4ee]/40'
                    : 'border-white/12 hover:border-white/30'
                }`}
              >
                {/* Media Area: Plays Directly Inside Card */}
                <div>
                  <div className="relative aspect-[16/10] w-full bg-[#04131a] overflow-hidden">
                    {isPlaying ? (
                      <div className="relative w-full h-full bg-black">
                        <video
                          key={item.vid}
                          src={item.vid}
                          poster={item.poster}
                          controls
                          autoPlay
                          playsInline
                          className="w-full h-full object-contain bg-black"
                        />
                        <button
                          type="button"
                          onClick={() => setPlayingId(null)}
                          aria-label={`Stop video: ${item.title}`}
                          className="absolute top-2.5 right-2.5 z-20 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[6px] bg-[#04131a]/85 hover:bg-[#006876] border border-white/25 text-white text-[11px] font-semibold backdrop-blur-xs transition-colors cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Close</span>
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPlayingId(item.id)}
                        aria-label={`Play video: ${item.title}`}
                        className="relative w-full h-full block text-left cursor-pointer"
                      >
                        <img
                          src={item.poster}
                          alt={item.title}
                          width={560}
                          height={350}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#04131a]/80 via-[#04131a]/20 to-transparent"
                        />

                        {/* Clean Center Play Trigger */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="w-14 h-14 rounded-[10px] bg-[#04131a]/70 group-hover:bg-[#006876] border border-white/35 group-hover:border-[#9ee4ee] backdrop-blur-sm flex items-center justify-center transition-all duration-300 group-hover:scale-105 shadow-xl">
                            <Play
                              className="w-6 h-6 text-white fill-white ml-0.5"
                              aria-hidden="true"
                            />
                          </span>
                        </div>

                        {/* Subtle Bottom-Left Watch Prompt */}
                        <span className="absolute bottom-3 left-3.5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-white/90 group-hover:text-[#9ee4ee] transition-colors">
                          <span>Watch Video</span>
                          <ArrowRight className="w-3 h-3" aria-hidden="true" />
                        </span>
                      </button>
                    )}
                  </div>

                  {/* Card Details */}
                  <div className="p-5 space-y-2">
                    <p className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#9ee4ee]">
                      <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{item.loc}</span>
                    </p>
                    <h3 className="text-[19px] font-semibold text-white tracking-[-0.02em] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[13px] text-white/70 leading-[1.6] line-clamp-2">
                      {item.desc}
                    </p>
                  </div>
                </div>

                {/* Card Footer: Direct Play Toggle + WhatsApp Enquiry */}
                <div className="px-5 pb-5 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setPlayingId(isPlaying ? null : item.id)}
                    className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.08em] text-white hover:text-[#9ee4ee] transition-colors cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    <span>{isPlaying ? 'Stop Video' : 'Play Video'}</span>
                  </button>

                  <a
                    href={whatsappUrl(
                      `Hi Fludio, I watched the video of ${item.title} (${item.loc}) and would like a similar fountain quote.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] bg-white/10 hover:bg-[#d9f0f4] text-[#d9f0f4] hover:text-[#082633] text-[12px] font-semibold transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Enquire</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
