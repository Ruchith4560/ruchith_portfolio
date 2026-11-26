import React from 'react';
import { CodingProfile } from '../../types/portfolio';
import { Code, ExternalLink, Github, Terminal, Trophy } from 'lucide-react';

interface CodingProfilesProps {
  profiles: CodingProfile[];
}

export const CodingProfiles: React.FC<CodingProfilesProps> = ({ profiles }) => {
  return (
    <section
      id="coding"
      className="py-24 bg-slate-50 dark:bg-[#080808] text-slate-900 dark:text-white border-t border-slate-200 dark:border-[#292929] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div>
          <div className="inline-flex items-center space-x-2 text-[#F59E0B] font-mono text-xs font-semibold uppercase tracking-widest mb-2">
            <Trophy size={14} />
            <span>Algorithmic Practice</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-slate-900 dark:text-white">
            Coding Profiles
          </h2>
          <p className="text-sm text-slate-600 dark:text-[#A0A0A0] mt-2">
            Active data structures, algorithmic problem solving, and open-source development profiles.
          </p>
        </div>

        {/* Coding Profiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {profiles.map((profile) => {
            const isLeetCode = profile.platform === 'LeetCode';
            const isHackerRank = profile.platform === 'HackerRank';
            const isGitHub = profile.platform === 'GitHub';

            return (
              <div
                key={profile.platform}
                className="rounded-2xl p-6 sm:p-7 bg-white dark:bg-[#111111] border border-slate-200 dark:border-[#292929] hover:border-[#F59E0B]/70 transition-all hover:-translate-y-1 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-[#080808] border border-slate-200 dark:border-[#292929] flex items-center justify-center text-[#F59E0B] group-hover:scale-105 transition-transform">
                      {isLeetCode && <Code size={22} />}
                      {isHackerRank && <Terminal size={22} />}
                      {isGitHub && <Github size={22} />}
                    </div>
                    {profile.badge && (
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/30">
                        {profile.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl uppercase tracking-wide text-slate-900 dark:text-white">
                    {profile.platform}
                  </h3>
                  <p className="font-mono text-xs text-[#F59E0B] font-semibold mt-1">
                    @{profile.username}
                  </p>

                  <p className="text-sm text-slate-600 dark:text-[#A0A0A0] mt-3 leading-relaxed">
                    {profile.headline}
                  </p>

                  {/* Dynamic Platform Stats Badge Chips */}
                  {profile.stats && (
                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-[#1E1E1E] flex flex-wrap gap-2 font-mono text-[11px]">
                      {profile.stats.solved !== undefined && (
                        <span className="px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-500 font-semibold border border-amber-500/20">
                          ⚡ {profile.stats.solved} Solved
                        </span>
                      )}
                      {profile.stats.medium !== undefined && profile.stats.medium > 0 && (
                        <span className="px-2 py-1 rounded-md bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border border-yellow-500/20">
                          Med: {profile.stats.medium}
                        </span>
                      )}
                      {profile.stats.easy !== undefined && profile.stats.easy > 0 && (
                        <span className="px-2 py-1 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                          Easy: {profile.stats.easy}
                        </span>
                      )}
                      {profile.stats.stars !== undefined && profile.stats.stars > 0 && (
                        <span className="px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-500 font-semibold border border-amber-500/20">
                          ⭐ {profile.stats.stars}★ {profile.stats.topBadge || 'Ranked'}
                        </span>
                      )}
                      {profile.stats.points !== undefined && profile.stats.points > 0 && (
                        <span className="px-2 py-1 rounded-md bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
                          {profile.stats.points} Pts
                        </span>
                      )}
                      {profile.stats.repos !== undefined && (
                        <span className="px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-500 font-semibold border border-amber-500/20">
                          📦 {profile.stats.repos} Repos
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200 dark:border-[#292929]">
                  <a
                    href={profile.profileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-between w-full text-xs font-mono font-bold uppercase tracking-wider text-[#F59E0B] hover:underline"
                  >
                    <span>Open {profile.platform} Profile</span>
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
