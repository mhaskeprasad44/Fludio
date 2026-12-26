'use client';

import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Expand,
  MapPin,
  MessageSquare,
  Phone,
  Play,
  RotateCcw,
  X,
} from 'lucide-react';
import { CardImageSlider } from '@/components/CardImageSlider';
import { HOMEPAGE_VIDEOS } from '@/data/homepageVideos';
import { SITE, whatsappUrl } from '@/data/siteConfig';
import type { PortfolioProject } from '@/lib/catalog';

/**
 * Projects Portfolio Page with Interactive Project Detail Popup Modal:
 * - Click any project card (photo, title, or View Details button) to open its full gallery & details popup
 * - Supports multi-photo filmstrip browsing, keyboard arrows / Escape, and switching between projects
 * - Zero capsule pills, zero number badges, mobile-optimized layout
 */
export function ProjectsPortfolioClient({ projects }: { projects: PortfolioProject[] }) {
  const [filter, setFilter] = useState('all');
  const [activeReelIdx, setActiveReelIdx] = useState(0);
  const [reelPlaying, setReelPlaying] = useState(false);

  // Project Detail Popup state
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [modalPhotoIdx, setModalPhotoIdx] = useState(0);

  const tabs = [
    { key: 'all', label: 'All Projects' },
    { key: 'musical', label: 'Musical Fountains' },
    { key: 'static', label: 'Garden & Building Fountains' },
    { key: 'commercial', label: 'Malls & Commercial' },
    { key: 'residential', label: 'Hotels & Villas' },
  ];

  const visible =
    filter === 'all'
      ? projects
      : projects.filter((p) =>
          filter === 'static'
            ? p.categories.includes('static') || p.categories.includes('architectural')
            : p.categories.includes(filter)
        );

  const featuredProject = visible[0];
  const gridProjects = visible.slice(1);
  const activeReel = HOMEPAGE_VIDEOS[activeReelIdx] ?? HOMEPAGE_VIDEOS[0];

  const selectedIndex = selectedProjectId
    ? visible.findIndex((p) => p.id === selectedProjectId)
    : -1;
  const selectedProject = selectedIndex >= 0 ? visible[selectedIndex] : null;
  const modalImages = selectedProject
    ? selectedProject.gallery && selectedProject.gallery.length > 0
      ? selectedProject.gallery
      : [selectedProject.imageUrl]
    : [];

  const openProjectModal = (project: PortfolioProject) => {
    setSelectedProjectId(project.id);
    setModalPhotoIdx(0);
  };

  const closeProjectModal = () => {
    setSelectedProjectId(null);
    setModalPhotoIdx(0);
  };

  const switchModalProject = (delta: number) => {
    if (selectedIndex < 0 || visible.length <= 1) return;
    const nextIdx = (selectedIndex + delta + visible.length) % visible.length;
    setSelectedProjectId(visible[nextIdx].id);
    setModalPhotoIdx(0);
  };

  const stepModalPhoto = (delta: number) => {
    if (modalImages.length <= 1) return;
    setModalPhotoIdx((prev) => (prev + delta + modalImages.length) % modalImages.length);
  };

  // Keyboard navigation + body scroll lock while modal is open
  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeProjectModal();
      } else if (e.key === 'ArrowRight') {
        setModalPhotoIdx((prev) =>
          modalImages.length > 1 ? (prev + 1) % modalImages.length : prev
        );
      } else if (e.key === 'ArrowLeft') {
        setModalPhotoIdx((prev) =>
          modalImages.length > 1 ? (prev - 1 + modalImages.length) % modalImages.length : prev
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject, modalImages.length]);

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* Editorial Split Header + Filter Strip */}
      <div className="space-y-8 border-b border-[#dde3e6] pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-3">
            <h2 className="text-[30px] sm:text-[40px] lg:text-[44px] font-semibold text-[#101713] tracking-[-0.035em] leading-[1.08]">
              Completed fountain projects across India.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] text-[#5a676c] leading-[1.65]">
              Click any project below to open its full photo gallery and project details. Filter by fountain type to explore our work across India.
            </p>
          </div>
        </div>

        {/* Sharp Architectural Category Filter Tabs (Swipeable on mobile, wrapped on tablet/desktop) */}
        <div className="flex overflow-x-auto no-scrollbar md:flex-wrap items-center gap-2 pb-1 md:pb-0">
          {tabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setFilter(tab.key);
                  setSelectedProjectId(null);
                }}
                className={`shrink-0 whitespace-nowrap inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-[6px] text-[13px] font-semibold transition-all cursor-pointer border ${
                  active
                    ? 'bg-[#082633] text-white border-[#082633] shadow-sm'
                    : 'bg-white text-[#101713] border-[#dde3e6] hover:border-[#006876] hover:text-[#006876]'
                }`}
              >
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured Spotlight Project */}
      {featuredProject && (
        <article className="bg-white border border-[#dde3e6] hover:border-[#006876]/60 rounded-[12px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-xs transition-colors">
          <div
            role="button"
            tabIndex={0}
            onClick={() => openProjectModal(featuredProject)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openProjectModal(featuredProject);
              }
            }}
            aria-label={`Open project details for ${featuredProject.title}`}
            className="lg:col-span-7 relative min-h-[300px] sm:min-h-[420px] bg-[#082633] cursor-pointer group/feat"
          >
            <CardImageSlider
              images={
                featuredProject.gallery && featuredProject.gallery.length > 0
                  ? featuredProject.gallery
                  : [featuredProject.imageUrl]
              }
              alt={`${featuredProject.title} - ${featuredProject.location}`}
              heightClass="h-[320px] sm:h-[440px] lg:h-full lg:min-h-[460px]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#04131a]/65 via-transparent to-transparent pointer-events-none"
            />
            {/* Top-Left Category */}
            <div className="absolute top-4 left-4 z-10 flex items-center gap-2 pointer-events-none">
              <span className="px-2.5 py-1 rounded-[4px] bg-white/95 text-[#101713] text-[10px] font-bold uppercase tracking-[0.12em]">
                Featured Project
              </span>
            </div>

            {/* Bottom-Right Expand Hint */}
            <div className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] bg-[#04131a]/80 group-hover/feat:bg-[#006876] text-white text-[11px] font-semibold border border-white/20 backdrop-blur-xs transition-colors pointer-events-none">
              <Expand className="w-3.5 h-3.5 text-[#9ee4ee]" aria-hidden="true" />
              <span>View Gallery</span>
            </div>

            {/* Floating Bottom-Left White Impact Card */}
            <div className="hidden sm:flex flex-col gap-1 absolute bottom-5 left-5 z-10 bg-white border border-[#dde3e6] rounded-[6px] p-4 max-w-[290px] shadow-xl pointer-events-none">
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#006876]">
                {featuredProject.impact_title}
              </span>
              <p className="text-[15px] font-semibold text-[#101713] leading-snug">
                {featuredProject.impact_value}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-9 lg:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#006876]">
                {featuredProject.categories.join(' • ')}
              </p>

              <button
                type="button"
                onClick={() => openProjectModal(featuredProject)}
                className="text-left block group/title cursor-pointer"
              >
                <h3 className="text-[24px] sm:text-[32px] font-semibold text-[#101713] group-hover/title:text-[#006876] tracking-[-0.03em] leading-[1.12] transition-colors">
                  {featuredProject.title}
                </h3>
              </button>

              <p className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#006876]">
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{featuredProject.location}</span>
              </p>

              <p className="text-[15px] text-[#5a676c] leading-[1.65]">
                {featuredProject.description}
              </p>
            </div>

            <div className="space-y-3 pt-6 border-t border-[#dde3e6]">
              <div className="flex sm:hidden items-center justify-between p-3 rounded-[6px] bg-[#f3f6f7] border border-[#dde3e6] text-[12px]">
                <span className="font-semibold text-[#5a676c]">{featuredProject.impact_title}</span>
                <span className="font-bold text-[#006876]">{featuredProject.impact_value}</span>
              </div>

              <button
                type="button"
                onClick={() => openProjectModal(featuredProject)}
                className="w-full inline-flex items-center justify-between gap-3 px-5 py-3.5 rounded-[8px] bg-[#082633] hover:bg-[#006876] text-white text-[13px] font-semibold transition-colors cursor-pointer"
              >
                <span>
                  View Project Details
                  {featuredProject.gallery && featuredProject.gallery.length > 1
                    ? ` (${featuredProject.gallery.length} Photos)`
                    : ''}
                </span>
                <Expand className="w-4 h-4 text-[#9ee4ee]" aria-hidden="true" />
              </button>

              <a
                href={whatsappUrl(
                  `Hi Fludio, I am interested in a fountain project similar to ${featuredProject.title}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-between gap-3 px-5 py-3 rounded-[8px] bg-[#f3f6f7] hover:bg-[#d9f0f4] border border-[#dde3e6] text-[#101713] text-[13px] font-semibold transition-colors"
              >
                <span>Enquire for Similar Fountain</span>
                <ArrowUpRight className="w-4 h-4 text-[#006876]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      )}

      {/* 2-Column Editorial Works Grid */}
      {gridProjects.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {gridProjects.map((p) => (
            <article key={p.id} className="group flex flex-col justify-between gap-5">
              <div className="space-y-4">
                {/* Clickable Architectural Visual Frame */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => openProjectModal(p)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openProjectModal(p);
                    }
                  }}
                  aria-label={`Open project popup for ${p.title}`}
                  className="relative h-[260px] sm:h-[320px] rounded-[10px] overflow-hidden bg-[#082633] border border-[#dde3e6] cursor-pointer"
                >
                  <CardImageSlider
                    images={p.gallery && p.gallery.length > 0 ? p.gallery : [p.imageUrl]}
                    alt={`${p.title} - ${p.location}`}
                    heightClass="h-[260px] sm:h-[320px]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#04131a]/80 via-transparent to-transparent pointer-events-none"
                  />
                  <div className="absolute top-3.5 left-3.5 flex items-center pointer-events-none z-10">
                    <span className="px-2.5 py-1 rounded-[4px] bg-white/95 text-[#101713] text-[10px] font-bold uppercase tracking-[0.12em]">
                      {p.categories[0]}
                    </span>
                  </div>
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 text-white text-[12px] pointer-events-none z-10">
                    <span className="inline-flex items-center gap-1.5 font-medium truncate">
                      <MapPin className="w-3.5 h-3.5 text-[#9ee4ee] shrink-0" aria-hidden="true" />
                      <span className="truncate">{p.location}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[5px] bg-[#04131a]/80 group-hover:bg-[#006876] border border-white/20 text-[11px] font-semibold shrink-0 transition-colors">
                      <Expand className="w-3 h-3 text-[#9ee4ee]" aria-hidden="true" />
                      <span>View</span>
                    </span>
                  </div>
                </div>

                {/* Editorial Hairline Caption Block */}
                <div className="space-y-2.5 pt-1">
                  <div className="flex items-start justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => openProjectModal(p)}
                      className="text-left cursor-pointer"
                    >
                      <h3 className="text-[20px] sm:text-[23px] font-semibold text-[#101713] group-hover:text-[#006876] tracking-[-0.025em] leading-[1.2] transition-colors">
                        {p.title}
                      </h3>
                    </button>
                    <button
                      type="button"
                      onClick={() => openProjectModal(p)}
                      aria-label={`View full details for ${p.title}`}
                      className="w-9 h-9 rounded-[6px] border border-[#dde3e6] bg-white group-hover:bg-[#082633] group-hover:border-[#082633] text-[#101713] group-hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                    >
                      <Expand className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <p className="text-[14px] text-[#5a676c] leading-[1.6]">{p.description}</p>
                </div>
              </div>

              {/* Bottom Impact Strip + Popup & Enquiry Actions */}
              <div className="pt-4 border-t border-[#dde3e6] flex flex-wrap items-center justify-between gap-3">
                <div className="text-[12px]">
                  <span className="text-[#5a676c] font-medium">{p.impact_title}: </span>
                  <span className="font-bold text-[#101713]">{p.impact_value}</span>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <button
                    type="button"
                    onClick={() => openProjectModal(p)}
                    className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.08em] text-[#082633] hover:text-[#006876] transition-colors cursor-pointer"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <a
                    href={whatsappUrl(`Hi Fludio, I am interested in a project similar to ${p.title}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[12px] font-bold uppercase tracking-[0.08em] text-[#006876] hover:text-[#101713] transition-colors"
                  >
                    <span>Enquire</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Dark Motion Reels Theater Band */}
      <section
        className="rounded-[12px] p-5 sm:p-10 lg:p-12 text-white space-y-8 overflow-hidden relative"
        style={{
          background: 'linear-gradient(180deg, #082633 0%, #04131a 100%)',
        }}
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <h2 className="text-[28px] sm:text-[36px] font-semibold tracking-[-0.03em] leading-[1.1]">
              Watch our fountains in live action.
            </h2>
            <p className="text-[14px] sm:text-[15px] text-white/70 leading-[1.6]">
              Real site videos of Fludio fountains across India. Click the big player or any video below to watch in HD.
            </p>
          </div>
          <a
            href={whatsappUrl('Hi Fludio, I would like to see more project videos.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-[6px] bg-[#006876] hover:bg-white hover:text-[#082633] text-white text-[13px] font-semibold transition-colors shrink-0 self-start lg:self-auto"
          >
            <span>Ask for More Site Videos</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Featured Theater Player */}
        <div className="relative aspect-[16/9] max-h-[480px] rounded-[6px] overflow-hidden bg-black border border-white/15">
          {reelPlaying ? (
            <div className="relative w-full h-full">
              <video
                key={activeReel.vid}
                src={activeReel.vid}
                poster={activeReel.poster}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain bg-black"
              />
              <button
                type="button"
                onClick={() => setReelPlaying(false)}
                className="absolute top-3.5 right-3.5 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-[#04131a]/85 hover:bg-[#006876] border border-white/20 text-white text-[11px] font-bold uppercase tracking-[0.1em] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Poster</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setReelPlaying(true)}
              aria-label={`Play site video: ${activeReel.title}`}
              className="group relative w-full h-full block text-left cursor-pointer"
            >
              <img
                src={activeReel.poster}
                alt={activeReel.title}
                width={1120}
                height={630}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04131a]/85 via-[#04131a]/25 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-[8px] bg-[#04131a]/70 group-hover:bg-[#006876] border border-white/35 backdrop-blur-md flex items-center justify-center transition-all group-hover:scale-105">
                  <Play className="w-7 h-7 text-white fill-white ml-0.5" aria-hidden="true" />
                </span>
              </div>
              <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 flex items-end justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9ee4ee]">
                    {activeReel.badge} • {activeReel.loc}
                  </span>
                  <h3 className="text-[20px] sm:text-[26px] font-semibold text-white tracking-[-0.02em]">
                    {activeReel.title}
                  </h3>
                </div>
              </div>
            </button>
          )}
        </div>

        {/* 3-Column Reel Thumbnails */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {HOMEPAGE_VIDEOS.map((v, idx) => {
            const active = idx === activeReelIdx;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => {
                  setActiveReelIdx(idx);
                  setReelPlaying(true);
                }}
                className={`group text-left rounded-[6px] border overflow-hidden transition-all cursor-pointer flex items-center gap-3.5 p-2.5 ${
                  active
                    ? 'bg-white/14 border-[#9ee4ee]'
                    : 'bg-white/[0.04] border-white/12 hover:bg-white/[0.08] hover:border-white/30'
                }`}
              >
                <div className="relative w-24 h-16 rounded-[4px] overflow-hidden bg-[#04131a] shrink-0">
                  <img
                    src={v.poster}
                    alt={v.title}
                    width={160}
                    height={100}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute inset-0 bg-[#04131a]/35 flex items-center justify-center">
                    <Play className="w-4 h-4 text-white fill-white" aria-hidden="true" />
                  </span>
                </div>
                <div className="min-w-0 space-y-0.5">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.08em] text-[#9ee4ee]">
                    {v.badge}
                  </span>
                  <h3 className="text-[13px] font-semibold text-white group-hover:text-[#9ee4ee] line-clamp-1 transition-colors">
                    {v.title}
                  </h3>
                  <p className="text-[11px] text-white/60 line-clamp-1">{v.loc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          INTERACTIVE PROJECT DETAIL POPUP MODAL
          ===================================================================== */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={closeProjectModal}
          className="fixed inset-0 z-50 bg-[#04131a]/80 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[1060px] max-h-[92vh] bg-white rounded-[18px] sm:rounded-[22px] border border-[#dde3e6] shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Sticky Modal Header */}
            <div className="px-5 sm:px-7 py-4 border-b border-[#dde3e6] bg-[#f3f6f7] flex items-center justify-between gap-4 shrink-0">
              <div className="min-w-0">
                <p className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#006876]">
                  <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{selectedProject.location}</span>
                </p>
                <h3
                  id="project-modal-title"
                  className="text-[18px] sm:text-[22px] font-semibold text-[#101713] tracking-[-0.025em] truncate"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeProjectModal}
                aria-label="Close project popup"
                className="w-10 h-10 rounded-[8px] border border-[#dde3e6] bg-white hover:bg-[#082633] hover:border-[#082633] text-[#101713] hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Modal Content */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-7">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                {/* Left: Full Photo Lightbox + Filmstrip */}
                <div className="lg:col-span-7 space-y-3">
                  <div className="relative aspect-[16/10] w-full rounded-[12px] overflow-hidden bg-[#04131a] border border-[#dde3e6]">
                    <img
                      key={modalImages[modalPhotoIdx]}
                      src={modalImages[modalPhotoIdx]}
                      alt={`${selectedProject.title} — Photo ${modalPhotoIdx + 1}`}
                      width={960}
                      height={600}
                      decoding="async"
                      className="w-full h-full object-contain bg-[#04131a]"
                    />

                    {modalImages.length > 1 && (
                      <>
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-[6px] bg-[#04131a]/85 text-white text-[11px] font-semibold border border-white/15">
                          Photo {modalPhotoIdx + 1} of {modalImages.length}
                        </span>
                        <button
                          type="button"
                          onClick={() => stepModalPhoto(-1)}
                          aria-label="Previous project photo"
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-[8px] bg-white/95 hover:bg-white text-[#101713] shadow-lg flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => stepModalPhoto(1)}
                          aria-label="Next project photo"
                          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-[8px] bg-white/95 hover:bg-white text-[#101713] shadow-lg flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <ChevronRight className="w-5 h-5" aria-hidden="true" />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Clickable Thumbnail Strip */}
                  {modalImages.length > 1 && (
                    <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                      {modalImages.map((imgSrc, idx) => {
                        const isSelected = idx === modalPhotoIdx;
                        return (
                          <button
                            key={`${imgSrc}-${idx}`}
                            type="button"
                            onClick={() => setModalPhotoIdx(idx)}
                            aria-label={`View photo ${idx + 1}`}
                            className={`relative w-20 h-14 rounded-[6px] overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                              isSelected
                                ? 'border-[#006876] ring-2 ring-[#006876]/30 opacity-100'
                                : 'border-transparent opacity-65 hover:opacity-100'
                            }`}
                          >
                            <img
                              src={imgSrc}
                              alt=""
                              width={80}
                              height={56}
                              loading="lazy"
                              className="w-full h-full object-cover"
                            />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Right: Project Overview, Key Highlight & Actions */}
                <div className="lg:col-span-5 space-y-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#006876]">
                    {selectedProject.categories.join(' • ')}
                  </p>

                  <p className="text-[15px] text-[#455156] leading-[1.7]">
                    {selectedProject.description}
                  </p>

                  {/* Highlight Box */}
                  <div className="p-4 rounded-[12px] bg-[#f3f6f7] border border-[#dde3e6] space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#006876] block">
                      {selectedProject.impact_title}
                    </span>
                    <p className="text-[16px] font-semibold text-[#101713]">
                      {selectedProject.impact_value}
                    </p>
                  </div>

                  {/* Built by Fludio Quality Highlights */}
                  <div className="space-y-2.5 pt-1">
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5a676c]">
                      Built at Fludio Pune Factory
                    </p>
                    <ul className="space-y-2">
                      {[
                        'Rust-proof SS304L stainless steel pipes & nozzles',
                        '100% waterproof IP68 underwater LED lighting',
                        'Complete design, supply & All-India installation',
                        'Ready spare parts & regular maintenance support',
                      ].map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-[13px] text-[#101713]"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#006876] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Direct Enquiry Actions */}
                  <div className="space-y-2.5 pt-2">
                    <a
                      href={whatsappUrl(
                        `Hi Fludio, I saw "${selectedProject.title}" (${selectedProject.location}) on your portfolio and would like a quote for a similar fountain.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full h-12 px-5 rounded-[8px] bg-[#082633] hover:bg-[#006876] text-white text-[13px] font-bold inline-flex items-center justify-center gap-2 transition-colors"
                    >
                      <MessageSquare className="w-4 h-4 text-[#9ee4ee]" aria-hidden="true" />
                      <span>Enquire for Similar Fountain on WhatsApp</span>
                    </a>
                    <a
                      href={SITE.phoneHref}
                      className="w-full h-11 px-5 rounded-[8px] border border-[#dde3e6] bg-[#f3f6f7] hover:border-[#006876] text-[#101713] text-[13px] font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#006876]" aria-hidden="true" />
                      <span>Call {SITE.phoneDisplay}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Modal Footer: Browse Previous / Next Project */}
            {visible.length > 1 && (
              <div className="px-5 sm:px-7 py-3.5 border-t border-[#dde3e6] bg-[#f3f6f7] flex items-center justify-between gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => switchModalProject(-1)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[6px] bg-white border border-[#dde3e6] hover:border-[#006876] text-[#101713] text-[12px] sm:text-[13px] font-semibold transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 text-[#006876]" aria-hidden="true" />
                  <span>Previous Project</span>
                </button>
                <span className="hidden sm:inline text-[12px] font-medium text-[#5a676c]">
                  Project {selectedIndex + 1} of {visible.length}
                </span>
                <button
                  type="button"
                  onClick={() => switchModalProject(1)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[6px] bg-white border border-[#dde3e6] hover:border-[#006876] text-[#101713] text-[12px] sm:text-[13px] font-semibold transition-colors cursor-pointer"
                >
                  <span>Next Project</span>
                  <ArrowRight className="w-4 h-4 text-[#006876]" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
