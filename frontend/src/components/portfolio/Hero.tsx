import React from 'react';
import { Profile } from '../../types/portfolio';
import { ArrowRight, FileDown, Github, Linkedin, Code, Mail, Sparkles, MapPin } from 'lucide-react';

interface HeroProps {
  profile: Profile;
}

export const Hero: React.FC<HeroProps> = ({ profile }) => {
  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Giant Red Watermark Background Typography from reference design */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-0 opacity-10 dark:opacity-15">
        <span className="text-[18vw] font-black uppercase tracking-tighter text-rose-600 font-display transform -rotate-1 scale-110">
          PORTFOLIO
        </span>
      </div>

      {/* Subtle radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-rose-600/10 rounded-full blur-[140px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Editorial Introduction */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Status Pill */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-rose-950/40 dark:bg-rose-950/40 bg-rose-50 border border-rose-800/40 text-rose-600 dark:text-rose-400 text-xs font-mono font-medium tracking-wide">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
              <span>Available for Software Engineering Roles & Internships</span>
            </div>

            {/* Greeting & Name */}
            <div>
              <p className="font-script text-2xl sm:text-3xl text-rose-500/90 dark:text-rose-400 italic mb-1 tracking-wide">
                Hello, I'm
              </p>
              <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl uppercase tracking-tight text-slate-900 dark:text-white leading-[1.05]">
                {profile.fullName}
              </h1>
              <p className="mt-3 text-base sm:text-xl font-mono uppercase tracking-widest text-rose-600 dark:text-rose-500 font-bold">
                {profile.headline}
              </p>
            </div>

            {/* Bio summary */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed font-normal">
              {profile.bio}
            </p>

            {/* Location & University Tag */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
              <span className="flex items-center space-x-1.5">
                <MapPin size={14} className="text-rose-500" />
                <span>{profile.location}</span>
              </span>
              <span className="h-1 w-1 rounded-full bg-neutral-600"></span>
              <span className="text-slate-700 dark:text-slate-300 font-semibold">
                B.Tech CSE @ Anurag University (2024–2028)
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <a
                href="#projects"
                className="inline-flex items-center space-x-2 px-6 py-3 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-semibold text-sm uppercase tracking-wider shadow-lg shadow-rose-900/30 hover:shadow-rose-600/40 hover:-translate-y-0.5 transition-all"
              >
                <span>View Selected Projects</span>
                <ArrowRight size={16} />
              </a>

              <a
                href={profile.resumeUrl || '/assets/Ruchith_Macha_Resume.pdf'}
                download="Ruchith_Macha_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-5 py-3 rounded-lg bg-neutral-900/80 dark:bg-neutral-900/80 bg-slate-100 hover:bg-neutral-800 dark:hover:bg-neutral-800 text-slate-900 dark:text-white font-semibold text-sm uppercase tracking-wider border border-neutral-700/60 transition-all"
              >
                <FileDown size={16} className="text-rose-500" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center space-x-2 px-5 py-3 rounded-lg bg-transparent hover:bg-rose-500/10 text-rose-600 dark:text-rose-400 font-semibold text-sm uppercase tracking-wider border border-rose-600/40 hover:border-rose-500 transition-all"
              >
                <Mail size={16} />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Icons row */}
            <div className="flex items-center space-x-4 pt-2">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-neutral-900/60 dark:bg-neutral-900/60 bg-slate-100 text-slate-400 hover:text-white hover:bg-rose-600 border border-neutral-800/80 transition-all"
                title="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-neutral-900/60 dark:bg-neutral-900/60 bg-slate-100 text-slate-400 hover:text-white hover:bg-rose-600 border border-neutral-800/80 transition-all"
                title="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              {profile.leetcodeUrl && (
                <a
                  href={profile.leetcodeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-lg bg-neutral-900/60 dark:bg-neutral-900/60 bg-slate-100 text-slate-400 hover:text-white hover:bg-rose-600 border border-neutral-800/80 transition-all"
                  title="LeetCode"
                >
                  <Code size={18} />
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Portrait Card with Glow & Stats */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative group w-full max-w-sm sm:max-w-md">
              
              {/* Crimson ambient glow behind photo */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-rose-600 to-rose-900 rounded-2xl blur-lg opacity-40 group-hover:opacity-75 transition duration-500"></div>

              {/* Photo Container */}
              <div className="relative rounded-2xl overflow-hidden bg-neutral-900 border-2 border-rose-950/60 shadow-2xl">
                <img
                  src={profile.avatarUrl}
                  alt={profile.fullName}
                  className="w-full h-[420px] sm:h-[480px] object-cover object-top filter brightness-[0.97] contrast-[1.04] group-hover:scale-102 transition-transform duration-500"
                />
                
                {/* Subtle gradient vignette at bottom of photo */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

                {/* Floating Bottom Card */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-black/80 backdrop-blur-md border border-rose-950/60 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-display font-bold text-base tracking-wide">
                        Ruchith Macha
                      </p>
                      <p className="text-xs font-mono text-rose-400">
                        Anurag University • Class of '28
                      </p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-rose-600/30 flex items-center justify-center text-rose-400 border border-rose-500/40">
                      <Sparkles size={16} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats Row Cards */}
              <div className="grid grid-cols-3 gap-3 mt-5 w-full">
                <div className="p-3 rounded-xl bg-[#121216] dark:bg-[#121216] bg-slate-100 border border-neutral-800/80 dark:border-neutral-800/80 border-slate-200 text-center">
                  <p className="font-display font-black text-xl text-rose-500">19+</p>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">Repos</p>
                </div>
                <div className="p-3 rounded-xl bg-[#121216] dark:bg-[#121216] bg-slate-100 border border-neutral-800/80 dark:border-neutral-800/80 border-slate-200 text-center">
                  <p className="font-display font-black text-xl text-rose-500">4+</p>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">AI & Stacks</p>
                </div>
                <div className="p-3 rounded-xl bg-[#121216] dark:bg-[#121216] bg-slate-100 border border-neutral-800/80 dark:border-neutral-800/80 border-slate-200 text-center">
                  <p className="font-display font-black text-xl text-rose-500">500+</p>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">Community</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
