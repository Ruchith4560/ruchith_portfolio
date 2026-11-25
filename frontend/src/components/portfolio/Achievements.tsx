import React, { useState, useEffect } from 'react';
import { Achievement } from '../../types/portfolio';
import { ArrowLeft, ArrowRight, ExternalLink, Maximize2, X, Award } from 'lucide-react';

interface AchievementsProps {
  achievements: Achievement[];
}

export const Achievements: React.FC<AchievementsProps> = ({ achievements }) => {
  // Track active slide index per achievement card
  const [slideIndices, setSlideIndices] = useState<Record<number, number>>({});
  // Full-screen lightbox state
  const [lightbox, setLightbox] = useState<{
    images: { url: string; caption: string }[];
    index: number;
    title: string;
  } | null>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!lightbox) return;
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.images.length) % prev.images.length,
              }
            : null
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightbox]);

  const getIndex = (id: number) => slideIndices[id] || 0;

  const setIndex = (id: number, nextIndex: number) => {
    setSlideIndices((prev) => ({ ...prev, [id]: nextIndex }));
  };

  return (
    <section
      id="achievements"
      className="py-24 bg-slate-50 dark:bg-[#080808] text-slate-900 dark:text-white border-t border-slate-200 dark:border-[#292929] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div>
          <div className="inline-flex items-center space-x-2 text-[#F59E0B] font-mono text-xs font-semibold uppercase tracking-widest mb-2">
            <Award size={14} />
            <span>Honors, Speaking &amp; Leadership Milestones</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-slate-900 dark:text-white">
            Achievements &amp; Public Speaking
          </h2>
          <p className="text-sm text-slate-600 dark:text-[#A0A0A0] mt-2">
            University stage speeches, community leadership roles, and verified industry selections.
          </p>
        </div>

        {/* Vertical Stack of Spotlight Achievement Cards */}
        <div className="space-y-9">
          {achievements.map((ach) => {
            const currentIdx = getIndex(ach.id);
            const activeImg = ach.images[currentIdx] || ach.images[0];

            return (
              <div
                key={ach.id}
                className="relative rounded-[20px] p-6 sm:p-8 bg-gradient-to-br from-[#F59E0B]/[0.08] via-white dark:via-[#111111] to-slate-50 dark:to-[#0d0d0d] border border-[#F59E0B]/35 shadow-spotlight-card overflow-hidden"
              >
                {/* 4px Left Amber Stripe */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#F59E0B] via-[#D97706] to-[#78350F]"></div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pl-1">
                  
                  {/* Left Narrative Column */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="px-3 py-1 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/40 text-[#F59E0B] text-xs font-semibold">
                        {ach.badge}
                      </span>
                      <span className="text-xs font-mono text-slate-500 dark:text-[#A0A0A0]">
                        {ach.date}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-wide text-slate-900 dark:text-white leading-tight">
                      {ach.title}
                    </h3>

                    <div className="px-3.5 py-2 rounded-lg bg-slate-100 dark:bg-[#080808] border border-slate-200 dark:border-[#292929] inline-block">
                      <p className="text-xs font-mono text-[#F59E0B] font-semibold">
                        {ach.organization}
                      </p>
                    </div>

                    <p className="text-sm text-slate-600 dark:text-[#A0A0A0] leading-relaxed">
                      {ach.summary}
                    </p>

                    <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                      {ach.highlights.map((bullet, idx) => (
                        <li key={idx} className="flex items-start space-x-2.5">
                          <span className="text-[#F59E0B] font-bold mt-0.5">&#9656;</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {ach.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white dark:bg-[#080808] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-[#292929]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {ach.postUrl && (
                      <div className="pt-2">
                        <a
                          href={ach.postUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-black text-xs font-bold tracking-wide transition-colors"
                        >
                          <span>View LinkedIn Post</span>
                          <ExternalLink size={14} />
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Right Multi-Image Carousel with Lightbox Zoom */}
                  <div className="lg:col-span-5 space-y-3">
                    {activeImg && (
                      <div className="rounded-xl overflow-hidden bg-[#080808] border border-[#292929] relative group">
                        <div
                          onClick={() =>
                            setLightbox({
                              images: ach.images,
                              index: currentIdx,
                              title: ach.title,
                            })
                          }
                          className="relative aspect-[4/3] w-full overflow-hidden cursor-zoom-in"
                        >
                          <img
                            src={activeImg.url}
                            alt={activeImg.caption}
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80"></div>

                          {/* Zoom Trigger Pill */}
                          <button
                            type="button"
                            aria-label="Zoom image"
                            className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[11px] font-mono text-white flex items-center space-x-1.5 opacity-90 group-hover:opacity-100 group-hover:border-[#F59E0B] transition-all"
                          >
                            <Maximize2 size={11} className="text-[#F59E0B]" />
                            <span>Click to zoom</span>
                          </button>

                          {/* Slide Counter */}
                          {ach.images.length > 1 && (
                            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[11px] font-mono text-[#F59E0B] font-bold">
                              {currentIdx + 1} / {ach.images.length}
                            </span>
                          )}

                          {/* Bottom Caption */}
                          <p className="absolute bottom-3 left-3 right-3 text-xs text-slate-200 line-clamp-2">
                            {activeImg.caption}
                          </p>
                        </div>

                        {/* Carousel Controls */}
                        {ach.images.length > 1 && (
                          <div className="p-2.5 bg-[#0d0d0d] border-t border-[#292929] flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                setIndex(
                                  ach.id,
                                  (currentIdx - 1 + ach.images.length) % ach.images.length
                                )
                              }
                              aria-label="Previous photo"
                              className="w-7 h-7 rounded-full bg-[#161616] border border-[#292929] hover:border-[#F59E0B] text-white flex items-center justify-center cursor-pointer transition-colors"
                            >
                              <ArrowLeft size={13} />
                            </button>

                            <div className="flex items-center gap-1.5">
                              {ach.images.map((_, idx) => (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={() => setIndex(ach.id, idx)}
                                  aria-label={`Photo ${idx + 1}`}
                                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                                    idx === currentIdx
                                      ? 'w-5 bg-[#F59E0B]'
                                      : 'w-1.5 bg-[#292929] hover:bg-[#F59E0B]/60'
                                  }`}
                                />
                              ))}
                            </div>

                            <button
                              type="button"
                              onClick={() =>
                                setIndex(ach.id, (currentIdx + 1) % ach.images.length)
                              }
                              aria-label="Next photo"
                              className="w-7 h-7 rounded-full bg-[#161616] border border-[#292929] hover:border-[#F59E0B] text-white flex items-center justify-center cursor-pointer transition-colors"
                            >
                              <ArrowRight size={13} />
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-[#050508]/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 animate-fade-in"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#111111] border border-[#292929] hover:border-[#F59E0B] text-white flex items-center justify-center cursor-pointer z-20"
          >
            <X size={20} />
          </button>

          <div
            className="max-w-4xl w-full flex flex-col items-center space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-display text-lg uppercase tracking-wider text-[#F59E0B] text-center">
              {lightbox.title}
            </p>

            <div className="relative w-full max-h-[75vh] flex items-center justify-center">
              {lightbox.images.length > 1 && (
                <button
                  onClick={() =>
                    setLightbox((prev) =>
                      prev
                        ? {
                            ...prev,
                            index:
                              (prev.index - 1 + prev.images.length) % prev.images.length,
                          }
                        : null
                    )
                  }
                  className="absolute left-2 sm:-left-12 w-10 h-10 rounded-full bg-[#111111] border border-[#292929] hover:border-[#F59E0B] text-white flex items-center justify-center cursor-pointer"
                >
                  <ArrowLeft size={18} />
                </button>
              )}

              <img
                src={lightbox.images[lightbox.index].url}
                alt={lightbox.images[lightbox.index].caption}
                className="max-h-[72vh] w-auto rounded-xl border border-[#292929] shadow-2xl object-contain"
              />

              {lightbox.images.length > 1 && (
                <button
                  onClick={() =>
                    setLightbox((prev) =>
                      prev
                        ? { ...prev, index: (prev.index + 1) % prev.images.length }
                        : null
                    )
                  }
                  className="absolute right-2 sm:-right-12 w-10 h-10 rounded-full bg-[#111111] border border-[#292929] hover:border-[#F59E0B] text-white flex items-center justify-center cursor-pointer"
                >
                  <ArrowRight size={18} />
                </button>
              )}
            </div>

            <div className="text-center space-y-1">
              <p className="text-sm text-slate-200">
                {lightbox.images[lightbox.index].caption}
              </p>
              {lightbox.images.length > 1 && (
                <p className="text-xs font-mono text-[#F59E0B]">
                  Image {lightbox.index + 1} of {lightbox.images.length}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
