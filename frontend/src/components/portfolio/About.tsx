import React from 'react';
import { Profile } from '../../types/portfolio';

interface AboutProps {
  profile: Profile;
}

export const About: React.FC<AboutProps> = ({ profile }) => {
  const attributes = [
    { label: 'Education', value: 'B.Tech CSE, Anurag University (2024–2028)' },
    { label: 'Specialization', value: 'Full-Stack Web, Backend APIs & Applied AI/ML' },
    { label: 'Currently', value: 'Content Lead @ IEEE CS & Coordinator @ Malai Club' },
    { label: 'Goal', value: 'SDE Internships & Full-Time Software Roles' },
    { label: 'Approach', value: 'Clean Architecture, Async Systems & Type Safety' },
  ];

  return (
    <section
      id="about"
      className="py-24 bg-slate-50 dark:bg-[#080808] text-slate-900 dark:text-white border-t border-slate-200 dark:border-[#292929] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column (1.15fr -> 5 cols): Heading, Pulsing Open-to-Work Badge, Bio */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Open to Work</span>
              </div>

              <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-slate-900 dark:text-white">
                About me
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-slate-600 dark:text-[#A0A0A0] leading-relaxed">
              <p>
                I&apos;m <strong className="text-slate-900 dark:text-white">Ruchith Macha</strong>, a 3rd-year Computer Science undergraduate at <strong className="text-slate-900 dark:text-white">Anurag University</strong> in Hyderabad. I design and build full-stack web applications and ML-powered backend systems across <strong className="text-slate-900 dark:text-white">Java Spring Boot</strong>, <strong className="text-slate-900 dark:text-white">FastAPI</strong>, <strong className="text-slate-900 dark:text-white">React</strong>, and the <strong className="text-slate-900 dark:text-white">MERN stack</strong>.
              </p>
              <p>
                Beyond shipping systems—such as real-time healthcare scheduling, financial anomaly detection, and corporate credit risk APIs—I lead technical content for 500+ student members at the IEEE Computer Society AU CEG Student Branch and coordinate operations for Malai Club.
              </p>
            </div>
          </div>

          {/* Center Column (0.95fr -> 3 cols): Rounded Vertical Portrait Card */}
          <div className="lg:col-span-3 flex justify-center">
            <div className="relative w-full max-w-[290px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#292929] bg-[#111111] shadow-2xl group">
              <img
                src={profile.avatarUrl}
                alt={profile.fullName}
                className="w-full aspect-[4/5] object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-3 left-3 right-3 text-center">
                <p className="text-[11px] font-mono uppercase tracking-widest text-[#F59E0B]">
                  Anurag University &bull; Hyderabad
                </p>
              </div>
            </div>
          </div>

          {/* Right Column (1fr -> 4 cols): Amber-Bordered Key-Value Summary List */}
          <div className="lg:col-span-4">
            <div className="border-l-2 border-[#F59E0B] pl-5 sm:pl-6 space-y-5">
              {attributes.map((item) => (
                <div key={item.label} className="space-y-1">
                  <p className="text-[11px] font-mono uppercase tracking-widest text-[#F59E0B] font-semibold">
                    {item.label}
                  </p>
                  <p className="text-sm font-medium text-slate-800 dark:text-white leading-snug">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
