import React from 'react';
import { Profile } from '../../types/portfolio';
import {
  Layers,
  Server,
  Terminal,
  Layout,
  Database,
  Brain,
  Box,
  ArrowRight,
} from 'lucide-react';

interface HeroProps {
  profile: Profile;
}

export const Hero: React.FC<HeroProps> = ({ profile }) => {
  const skillCapsules = [
    { label: 'Full-Stack Architecture', icon: Layers },
    { label: 'Java Spring Boot', icon: Server },
    { label: 'FastAPI & Python', icon: Terminal },
    { label: 'React.js & Vite', icon: Layout },
    { label: 'PostgreSQL & DB', icon: Database },
    { label: 'AI & ML Systems', icon: Brain },
    { label: 'Docker & DevOps', icon: Box },
  ];

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-24 pb-8 overflow-hidden bg-[#0d0c0c] dark:bg-[#0d0c0c] text-white select-none"
    >
      {/* 1. Warm Copper / Terracotta / Crimson Ambient Spotlight (from reference image) */}
      <div className="absolute top-[18%] left-1/2 -translate-x-1/2 w-[650px] sm:w-[850px] h-[550px] sm:h-[650px] rounded-full bg-gradient-to-b from-copper-600/40 via-amber-600/25 to-transparent blur-[120px] pointer-events-none -z-0"></div>

      {/* 2. Giant Backdrop Silhouette Typography: "RUCHITH MACHA" (from reference image) */}
      <div className="absolute top-[10%] left-0 right-0 flex items-center justify-center pointer-events-none z-0">
        <h1 className="font-display font-black text-[13vw] sm:text-[14vw] tracking-tighter uppercase text-white/[0.08] dark:text-white/[0.07] leading-none whitespace-nowrap">
          RUCHITH MACHA
        </h1>
      </div>

      {/* 3. Main Center Stage: Subject Portrait with Left Copy & Right Glowing CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center w-full min-h-[520px]">
          
          {/* Left Column: Bold Engineering Statement (matching reference layout) */}
          <div className="lg:col-span-4 space-y-4 text-left z-20 order-2 lg:order-1 pt-6 lg:pt-0">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-copper-400 text-xs font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-copper-500 animate-pulse"></span>
              <span>Software Engineer</span>
            </div>

            <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed max-w-sm">
              I engineer high-concurrency backend architectures and clean, responsive web applications that turn real-world problems into scalable, reliable digital systems.
            </p>

            <div className="pt-2 text-xs font-mono text-slate-400 flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>B.Tech CSE • Anurag University ('28)</span>
            </div>
          </div>

          {/* Center Column: Portrait Subject overlapping the giant typography */}
          <div className="lg:col-span-4 flex justify-center items-end relative z-10 order-1 lg:order-2">
            <div className="relative w-72 sm:w-80 md:w-96 max-h-[580px] flex items-end justify-center">
              
              {/* Backlight halo effect */}
              <div className="absolute -inset-3 bg-gradient-to-t from-copper-600/30 via-amber-600/20 to-transparent rounded-full blur-2xl -z-10"></div>

              {/* Portrait Image */}
              <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-neutral-900/60">
                <img
                  src={profile.avatarUrl}
                  alt={profile.fullName}
                  className="w-full h-[400px] sm:h-[480px] object-cover object-top filter contrast-[1.05] brightness-[0.98] transition-transform duration-700 hover:scale-102"
                />

                {/* Bottom subtle fade into the dark ground */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c0c] via-[#0d0c0c]/20 to-transparent"></div>

                {/* Floating identity pill at bottom of photo */}
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-2xl bg-black/75 backdrop-blur-md border border-white/10 text-center">
                  <p className="font-display font-extrabold text-sm tracking-wider uppercase text-white">
                    {profile.fullName}
                  </p>
                  <p className="text-[11px] font-mono text-copper-400">
                    Full-Stack & AI Systems Builder
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Floating Glowing Call-To-Action (exact match from reference) */}
          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center z-20 order-3">
            <div className="relative group cursor-pointer" onClick={() => handleScrollTo('contact')}>
              {/* Vibrant neon halo glow behind button */}
              <div className="absolute -inset-2 bg-gradient-to-r from-copper-500 via-amber-500 to-rose-600 rounded-full blur-xl opacity-75 group-hover:opacity-100 transition-all duration-500 animate-pulse"></div>

              {/* High-Impact Pill Button */}
              <button
                className="relative px-7 sm:px-9 py-3.5 sm:py-4 rounded-full bg-white hover:bg-slate-50 text-slate-950 font-sans font-semibold text-xs sm:text-sm tracking-wide shadow-2xl transition-all duration-300 group-hover:scale-105 flex items-center space-x-2"
              >
                <span>Get in touch</span>
                <ArrowRight size={16} className="text-slate-950 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <p className="mt-4 text-xs font-mono text-slate-400 lg:text-right max-w-xs">
              Available for full-time SDE roles, software engineering internships, and technical collaborations.
            </p>
          </div>

        </div>
      </div>

      {/* 4. Bottom Floating Dock of Glass Capsules (exact match from reference) */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 pt-6">
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto no-scrollbar gap-2.5 py-2 px-1">
          {skillCapsules.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={index}
                className="flex items-center space-x-2 px-4 py-2 rounded-2xl bg-[#161414]/80 dark:bg-[#161414]/80 backdrop-blur-xl border border-white/10 hover:border-copper-500/60 shadow-glow-dock transition-all duration-300 hover:-translate-y-1 group shrink-0 cursor-default"
              >
                <div className="p-1 rounded-md text-copper-400 group-hover:text-copper-300 transition-colors">
                  <Icon size={14} />
                </div>
                <span className="text-xs font-sans font-medium text-slate-300 group-hover:text-white tracking-wide whitespace-nowrap">
                  {skill.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
