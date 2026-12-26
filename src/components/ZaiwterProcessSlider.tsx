'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PillActionLink } from '@/components/ClearflowPrimitives';

export interface ProcessStageItem {
  num: string;
  tag: string;
  title: string;
  desc: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
}

export function ZaiwterProcessSlider({ stages }: { stages: ProcessStageItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = stages[activeIndex] ?? stages[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? stages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === stages.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="w-full space-y-6">
      {/* Clean Stage Selector Strip (Swipeable rail on mobile/tablet -> 5-col grid on desktop) */}
      <div className="flex overflow-x-auto no-scrollbar snap-x gap-2.5 pb-1 lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0">
        {stages.map((st, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={st.title}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`shrink-0 min-w-[170px] sm:min-w-[190px] lg:min-w-0 snap-start text-left px-4 py-3.5 min-h-[52px] rounded-[10px] border transition-all cursor-pointer ${
                active
                  ? 'bg-white text-[#101713] border-white shadow-sm'
                  : 'bg-white/6 text-white/80 border-white/15 hover:bg-white/12 hover:text-white'
              }`}
            >
              <span className="block text-[13px] sm:text-[14px] font-semibold leading-snug line-clamp-2">
                {st.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Split Slide Card (Clean Visuals, Zero Floating Badges or Number Boxes) */}
      <div className="bg-white text-[#101713] rounded-[24px] p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center shadow-2xl">
        {/* Left Image Frame */}
        <div className="lg:col-span-6">
          <div className="relative rounded-[18px] overflow-hidden bg-[#082633] aspect-[16/11] border border-[#dde3e6]">
            <img
              key={current.image}
              src={current.image}
              alt={current.imageAlt}
              width={680}
              height={468}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right Typography & Controls */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="flex items-center justify-between gap-4">
            <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#006876]">
              {current.tag}
            </span>

            {/* Prev / Next Controls */}
            <div className="inline-flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous engineering stage"
                className="w-11 h-11 rounded-[8px] border border-[#dde3e6] hover:border-[#006876] hover:bg-[#f3f6f7] text-[#101713] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next engineering stage"
                className="w-11 h-11 rounded-[8px] bg-[#082633] hover:bg-[#006876] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-[26px] sm:text-[32px] font-semibold text-[#101713] tracking-[-0.03em] leading-[1.15]">
              {current.title}
            </h3>
            <p className="text-[15px] sm:text-[16px] text-[#5a676c] leading-[1.65]">
              {current.desc}
            </p>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-[#dde3e6]">
            {current.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2 text-[13px] font-medium text-[#101713]">
                <CheckCircle2 className="w-4 h-4 text-[#006876] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2">
            <PillActionLink
              href="/fountain-design-installation-services"
              label="See Full Service Process"
              variant="dark"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
