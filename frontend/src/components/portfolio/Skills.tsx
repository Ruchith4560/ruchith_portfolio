import React from 'react';
import { Skill } from '../../types/portfolio';
import { Code2, Server, Layout, Database, Brain, Wrench, Layers } from 'lucide-react';

interface SkillsProps {
  skills: Skill[];
}

export const Skills: React.FC<SkillsProps> = ({ skills }) => {
  const pillars = [
    {
      title: 'Full-Stack Web (Spring Boot & MERN)',
      desc: 'End-to-end architecture with React, TypeScript, Spring Boot, Node.js, and responsive Tailwind CSS.',
      icon: Layers,
    },
    {
      title: 'High-Concurrency APIs & Storage',
      desc: 'Sub-200ms async REST endpoints with Java 21, FastAPI, PostgreSQL, MongoDB, and JWT security.',
      icon: Server,
    },
    {
      title: 'AI & Machine Learning Systems',
      desc: 'Applied ML pipelines with Scikit-learn, XGBoost, Pandas, NumPy, and OpenAI API integration.',
      icon: Brain,
    },
  ];

  // Map dynamic skills into 6 clean bento categories
  const bentoGroups = [
    {
      title: 'Programming Languages',
      icon: Code2,
      match: ['Programming Languages'],
    },
    {
      title: 'Backend & APIs',
      icon: Server,
      match: ['Backend Development'],
    },
    {
      title: 'Frontend Development',
      icon: Layout,
      match: ['Frontend Development'],
    },
    {
      title: 'Databases & Storage',
      icon: Database,
      match: ['Databases & Storage'],
    },
    {
      title: 'AI & Machine Learning',
      icon: Brain,
      match: ['AI & Machine Learning'],
    },
    {
      title: 'Tools, DevOps & Core CS',
      icon: Wrench,
      match: ['Tools & DevOps', 'Core Computer Science'],
    },
  ];

  return (
    <section
      id="skills"
      className="py-24 bg-white dark:bg-[#080808] text-slate-900 dark:text-white border-t border-slate-200 dark:border-[#292929] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div>
          <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-slate-900 dark:text-white">
            Technical Skills
          </h2>
          <p className="text-sm text-slate-600 dark:text-[#A0A0A0] mt-2">
            Verified experience across systems programming, full-stack frameworks, databases, and machine learning.
          </p>
        </div>

        {/* Top Spotlight Container */}
        <div className="rounded-2xl p-6 sm:p-8 bg-gradient-to-br from-[#F59E0B]/[0.08] via-slate-50 dark:via-[#111111] to-white dark:to-[#0d0d0d] border border-[#F59E0B]/40 shadow-spotlight-card space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-[#292929] pb-4">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#F59E0B] font-semibold">
                Primary Tech Focus &amp; Core Strengths
              </span>
              <h3 className="font-display text-2xl uppercase tracking-wide text-slate-900 dark:text-white mt-1">
                Specialized in Full-Lifecycle Product Engineering
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="p-5 rounded-xl bg-white dark:bg-[#080808] border border-slate-200 dark:border-[#292929] hover:border-[#F59E0B]/60 transition-colors space-y-2.5"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#F59E0B]/15 text-[#F59E0B] flex items-center justify-center">
                    <Icon size={18} />
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                    {pillar.title}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-[#A0A0A0] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 6-Card Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {bentoGroups.map((group) => {
            const Icon = group.icon;
            const groupSkills = skills.filter((s) =>
              group.match.includes(s.categoryName || '')
            );

            return (
              <div
                key={group.title}
                className="rounded-2xl p-6 bg-slate-50 dark:bg-[#111111] border border-slate-200 dark:border-[#292929] hover:border-[#F59E0B]/50 transition-all space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <div className="p-2 rounded-lg bg-[#F59E0B]/10 text-[#F59E0B]">
                      <Icon size={17} />
                    </div>
                    <h3 className="font-display text-lg uppercase tracking-wide text-slate-900 dark:text-white">
                      {group.title}
                    </h3>
                  </div>

                  <span className="w-7 h-7 rounded-full bg-[#F59E0B]/15 text-[#F59E0B] font-mono text-xs font-bold flex items-center justify-center">
                    {groupSkills.length}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {groupSkills.map((skill, idx) => (
                    <span
                      key={`${skill.name}-${idx}`}
                      title={skill.level || 'Proficient'}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-[#080808] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#292929] hover:border-[#F59E0B]/60 hover:text-[#F59E0B] transition-colors"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
