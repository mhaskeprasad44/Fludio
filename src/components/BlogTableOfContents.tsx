'use client';

import { useEffect, useState } from 'react';
import { ChevronDown, List, MessageSquare } from 'lucide-react';
import { whatsappUrl } from '@/data/siteConfig';

export interface TocHeading {
  id: string;
  label: string;
}

interface BlogTableOfContentsProps {
  headings: TocHeading[];
  articleTitle: string;
  readTime: string;
}

/**
 * Top full-width reading progress bar fixed beneath the sticky navbar.
 */
export function BlogReadingProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const articleEl = document.getElementById('blog-article-content');
      if (!articleEl) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0);
        return;
      }
      const rect = articleEl.getBoundingClientRect();
      const totalScrollable = Math.max(1, articleEl.offsetHeight - window.innerHeight * 0.65);
      const scrolled = Math.max(0, -rect.top + 120);
      setProgress(Math.min(100, Math.max(0, (scrolled / totalScrollable) * 100)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-[60px] sm:top-[68px] left-0 right-0 z-40 h-[3px] bg-[#dde3e6]/70 pointer-events-none"
    >
      <div
        className="h-full bg-gradient-to-r from-[#006876] via-[#009cb0] to-[#22d3ee] transition-[width] duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

/**
 * Mobile sticky collapsible Table of Contents bar (sticks across entire article).
 */
export function BlogMobileToc({ headings }: { headings: TocHeading[] }) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? '');
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const articleEl = document.getElementById('blog-article-content');
      if (articleEl) {
        const rect = articleEl.getBoundingClientRect();
        const totalScrollable = Math.max(1, articleEl.offsetHeight - window.innerHeight * 0.65);
        const scrolled = Math.max(0, -rect.top + 120);
        setProgress(Math.min(100, Math.max(0, Math.round((scrolled / totalScrollable) * 100))));
      }
      const offset = 150;
      let current = headings[0]?.id ?? '';
      for (const h of headings) {
        const el = document.getElementById(h.id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = h.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [headings]);

  if (headings.length === 0) return null;

  const activeLabel = headings.find((h) => h.id === activeId)?.label ?? headings[0].label;

  const scrollToHeading = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 126;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setActiveId(id);
    }
  };

  return (
    <div className="lg:hidden sticky top-[63px] sm:top-[71px] z-30 w-full mb-6 bg-white/95 backdrop-blur-md border border-[#dde3e6] rounded-[12px] shadow-sm overflow-hidden">
      <button
        type="button"
        onClick={() => setMobileOpen((o) => !o)}
        aria-expanded={mobileOpen}
        className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left cursor-pointer"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <List className="w-4 h-4 text-[#006876] shrink-0" aria-hidden="true" />
          <div className="min-w-0">
            <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[#006876]">
              Table of Contents • {progress}% Read
            </span>
            <span className="block text-[13px] font-semibold text-[#101713] truncate">
              {activeLabel}
            </span>
          </div>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-[#5a676c] shrink-0 transition-transform duration-200 ${
            mobileOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      <div className="w-full h-[3px] bg-[#f3f6f7]">
        <div
          className="h-full bg-[#006876] transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      {mobileOpen && (
        <nav
          aria-label="Table of Contents"
          className="max-h-[55vh] overflow-y-auto px-4 py-2 border-t border-[#dde3e6] bg-white divide-y divide-[#dde3e6]/60"
        >
          {headings.map((item) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToHeading(item.id)}
                className={`w-full text-left py-2.5 text-[13px] leading-snug transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                  isActive
                    ? 'text-[#006876] font-bold'
                    : 'text-[#5a676c] hover:text-[#101713] font-medium'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span className="w-1.5 h-1.5 bg-[#006876] shrink-0" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
}

/**
 * Desktop Fit-to-Screen Sticky Table of Contents with live scroll-spy and progress bar.
 */
export function BlogTableOfContents({
  headings,
  articleTitle,
  readTime,
}: BlogTableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? '');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const articleEl = document.getElementById('blog-article-content');
      if (articleEl) {
        const rect = articleEl.getBoundingClientRect();
        const totalScrollable = Math.max(1, articleEl.offsetHeight - window.innerHeight * 0.65);
        const scrolled = Math.max(0, -rect.top + 120);
        setProgress(Math.min(100, Math.max(0, Math.round((scrolled / totalScrollable) * 100))));
      }

      const offset = 150;
      let current = headings[0]?.id ?? '';
      for (const h of headings) {
        const el = document.getElementById(h.id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= offset) {
            current = h.id;
          }
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [headings]);

  const scrollToHeading = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 110;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setActiveId(id);
    }
  };

  if (headings.length === 0) return null;

  return (
    <aside className="hidden lg:block w-full h-full">
        <div className="sticky top-[92px] max-h-[calc(100vh-112px)] flex flex-col bg-white border border-[#dde3e6] rounded-[16px] shadow-xs overflow-hidden">
          {/* Header + Progress Bar */}
          <div className="px-5 pt-5 pb-4 border-b border-[#dde3e6] bg-[#f3f6f7]/70 shrink-0 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em] text-[#082633]">
                <List className="w-4 h-4 text-[#006876]" aria-hidden="true" />
                <span>Table of Contents</span>
              </div>
              <span className="text-[12px] font-bold text-[#006876] tabular-nums">
                {progress}%
              </span>
            </div>

            {/* Live Progress Bar */}
            <div className="space-y-1.5">
              <div className="w-full h-[6px] rounded-[3px] bg-[#dde3e6] overflow-hidden">
                <div
                  className="h-full rounded-[3px] bg-gradient-to-r from-[#006876] to-[#22d3ee] transition-[width] duration-150 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-[11px] text-[#5a676c] flex items-center justify-between">
                <span>Reading Progress</span>
                <span>{readTime}</span>
              </p>
            </div>
          </div>

          {/* Scrollable Fit-to-Screen Headings List (Clean Editorial Text, Zero Boxes) */}
          <nav
            aria-label="Table of Contents"
            className="flex-1 min-h-0 overflow-y-auto px-5 py-2 divide-y divide-[#dde3e6]/60"
          >
            {headings.map((item) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToHeading(item.id)}
                  className={`w-full text-left py-3 text-[13px] leading-[1.45] transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                    isActive
                      ? 'text-[#006876] font-bold'
                      : 'text-[#5a676c] hover:text-[#101713] font-medium'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 bg-[#006876] mt-1.5 shrink-0" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Compact Fixed Footer Quick Enquiry CTA */}
          <div className="p-4 border-t border-[#dde3e6] bg-[#082633] text-white shrink-0 space-y-2.5">
            <p className="text-[12px] text-white/80 leading-snug">
              Planning a similar fountain? Get a free quote from our Pune team.
            </p>
            <a
              href={whatsappUrl(`Hi Fludio, I am reading "${articleTitle}" and would like a free fountain quote.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-[8px] bg-[#d9f0f4] hover:bg-white text-[#082633] text-[12px] font-bold transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>
        </div>
      </aside>
  );
}
