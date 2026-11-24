import React from 'react';
import { CodingProfile } from '../../types/portfolio';
import { Code, Terminal, Github, ExternalLink, Trophy } from 'lucide-react';

interface CodingProfilesProps {
  profiles: CodingProfile[];
}

export const CodingProfiles: React.FC<CodingProfilesProps> = ({ profiles }) => {
  return (
    <section id="coding" className="py-24 relative overflow-hidden bg-[#09090c] dark:bg-[#09090c] bg-white transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center space-x-2 text-rose-500 font-mono text-xs font-semibold uppercase tracking-widest mb-2">
            <Trophy size={14} />
            <span>06 // Algorithmic Proficiency</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-slate-900 dark:text-white">
            Problem Solving & Profiles
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 font-mono">
            Active competitive programming and algorithmic practice on recognized platforms.
          </p>
        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {profiles.map((profile) => {
            const isLeetCode = profile.platform === 'LeetCode';
            const isHackerRank = profile.platform === 'HackerRank';
            const isGitHub = profile.platform === 'GitHub';

            return (
              <div
                key={profile.platform}
                className="p-8 rounded-2xl bg-[#121217] dark:bg-[#121217] bg-slate-50 border border-neutral-800/80 dark:border-neutral-800/80 border-slate-200 hover:border-rose-600/60 transition-all hover:-translate-y-1 shadow-xl flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-neutral-900 dark:bg-neutral-900 bg-white border border-neutral-800 flex items-center justify-center text-rose-500 group-hover:scale-110 transition-transform">
                      {isLeetCode && <Code size={24} />}
                      {isHackerRank && <Terminal size={24} />}
                      {isGitHub && <Github size={24} />}
                    </div>
                    {profile.badge && (
                      <span className="px-2.5 py-1 rounded text-[10px] font-mono font-bold uppercase bg-rose-950/40 text-rose-400 border border-rose-800/30">
                        {profile.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display font-bold text-2xl text-slate-900 dark:text-white">
                    {profile.platform}
                  </h3>
                  <p className="font-mono text-xs text-rose-500 dark:text-rose-400 font-semibold mt-1">
                    @{profile.username}
                  </p>

                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-4 leading-relaxed">
                    {profile.headline}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-neutral-800/60 dark:border-neutral-800/60 border-slate-200">
                  <a
                    href={profile.profileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-between w-full text-xs font-mono font-bold uppercase tracking-wider text-rose-500 hover:text-rose-400 transition-colors"
                  >
                    <span>View Public Profile</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
