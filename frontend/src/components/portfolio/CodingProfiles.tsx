import React from 'react';
import { Certification, CodingProfile } from '../../types/portfolio';
import { Award, Code, ExternalLink, Github, Terminal } from 'lucide-react';

interface CodingProfilesProps {
  profiles: CodingProfile[];
  certifications: Certification[];
}

export const CodingProfiles: React.FC<CodingProfilesProps> = ({
  profiles,
  certifications,
}) => {
  return (
    <section
      id="certifications"
      className="py-24 bg-slate-50 dark:bg-[#080808] text-slate-900 dark:text-white border-t border-slate-200 dark:border-[#292929] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div>
          <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-slate-900 dark:text-white">
            Certifications &amp; Coding Profiles
          </h2>
          <p className="text-sm text-slate-600 dark:text-[#A0A0A0] mt-2">
            Verified technical credentials and active problem-solving profiles across competitive platforms.
          </p>
        </div>

        {/* Verified Certifications Cards (4px Left Amber Stripe Spotlight Style) */}
        <div className="space-y-6">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="relative rounded-[20px] p-6 sm:p-8 bg-gradient-to-br from-[#F59E0B]/[0.08] via-white dark:via-[#111111] to-slate-50 dark:to-[#0d0d0d] border border-[#F59E0B]/35 shadow-spotlight-card overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              {/* Left 4px Amber Stripe */}
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#F59E0B] via-[#D97706] to-[#78350F]"></div>

              <div className="space-y-2.5 pl-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/40 text-[#F59E0B] text-xs font-mono font-bold uppercase">
                    <Award size={13} />
                    <span>{cert.issuingOrganization}</span>
                  </span>
                  <span className="text-xs font-mono text-slate-500 dark:text-[#A0A0A0]">
                    Issued {cert.issueDate}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-wide text-slate-900 dark:text-white">
                  {cert.title}
                </h3>

                {cert.credentialId && (
                  <p className="text-xs font-mono text-slate-500 dark:text-[#A0A0A0]">
                    Credential ID: <span className="text-slate-700 dark:text-slate-300">{cert.credentialId}</span>
                  </p>
                )}
              </div>

              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center space-x-2 px-5 py-3 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-black text-xs sm:text-sm font-bold tracking-wide transition-all shrink-0"
                >
                  <span>Verify Certificate</span>
                  <ExternalLink size={15} />
                </a>
              )}
            </div>
          ))}
        </div>

        {/* Coding Profiles Grid */}
        <div id="coding" className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
