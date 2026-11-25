import React from 'react';
import { Experience as ExperienceType, Education as EducationType } from '../../types/portfolio';
import { Briefcase, GraduationCap, Calendar, MapPin } from 'lucide-react';

interface ExperienceProps {
  experiences: ExperienceType[];
  education: EducationType[];
}

export const Experience: React.FC<ExperienceProps> = ({ experiences, education }) => {
  return (
    <section
      id="experience"
      className="py-24 bg-slate-50 dark:bg-[#080808] text-slate-900 dark:text-white border-t border-slate-200 dark:border-[#292929] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 2-Column Combined Layout (1.28fr Left | 0.92fr Right -> 7 cols | 5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT COLUMN: Leadership & Practical Experience */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center space-x-3 mb-2">
              <Briefcase size={20} className="text-[#F59E0B]" />
              <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-wide text-slate-900 dark:text-white">
                Experience &amp; Leadership
              </h2>
            </div>

            <div className="space-y-5">
              {experiences.map((exp) => (
                <div
                  key={exp.id}
                  className="relative rounded-2xl p-6 sm:p-7 bg-white dark:bg-[#111111] border border-[#F59E0B]/35 shadow-spotlight-card overflow-hidden"
                >
                  {/* 4px Left Amber Gradient Stripe */}
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#F59E0B] via-[#D97706] to-[#78350F]"></div>

                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                    <div className="space-y-1.5">
                      {exp.isCurrent && (
                        <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/40 text-[#F59E0B] text-[10px] font-mono font-bold uppercase tracking-wider">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] animate-pulse"></span>
                          <span>CURRENT ROLE &bull; {exp.type}</span>
                        </div>
                      )}
                      <h3 className="font-display text-2xl uppercase tracking-wide text-slate-900 dark:text-white">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-semibold text-[#F59E0B]">
                        {exp.organization}
                        {exp.location ? ` · ${exp.location}` : ''}
                      </p>
                    </div>

                    <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-[#080808] border border-slate-200 dark:border-[#292929] text-xs font-mono text-slate-600 dark:text-[#A0A0A0] shrink-0">
                      <Calendar size={12} className="text-[#F59E0B]" />
                      <span>
                        {exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate}
                      </span>
                    </div>
                  </div>

                  {/* Bullet Contributions */}
                  <ul className="space-y-2.5 text-sm text-slate-600 dark:text-[#A0A0A0] leading-relaxed mb-5">
                    {exp.description.map((point, idx) => (
                      <li key={idx} className="flex items-start space-x-2.5">
                        <span className="text-[#F59E0B] font-bold mt-0.5">&#10022;</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Core Competencies */}
                  {exp.technologies && exp.technologies.length > 0 && (
                    <div className="pt-4 border-t border-slate-200 dark:border-[#292929]">
                      <span className="block text-[10px] font-mono uppercase tracking-widest text-[#A0A0A0] mb-2">
                        Core Focus Areas
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-100 dark:bg-[#080808] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#292929]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: Education & Academics */}
          <div id="education" className="lg:col-span-5 space-y-6">
            <div className="flex items-center space-x-3 mb-2">
              <GraduationCap size={20} className="text-[#F59E0B]" />
              <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-wide text-slate-900 dark:text-white">
                Education &amp; Academics
              </h2>
            </div>

            <div className="space-y-4">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="rounded-[14px] p-6 bg-white dark:bg-[#111111] border border-[#F59E0B]/40 hover:border-[#F59E0B] hover:translate-x-1 transition-all shadow-lg space-y-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/30 mb-2">
                        {edu.startDate} – {edu.endDate}
                      </span>
                      <h3 className="font-display text-xl uppercase tracking-wide text-slate-900 dark:text-white">
                        {edu.degree}
                      </h3>
                      <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                        {edu.fieldOfStudy}
                      </p>
                      <p className="text-xs font-mono text-[#F59E0B] mt-1 flex items-center space-x-1">
                        <MapPin size={11} />
                        <span>{edu.institution}</span>
                      </p>
                    </div>
                    {edu.grade && (
                      <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-bold bg-[#F59E0B] text-black shrink-0">
                        {edu.grade}
                      </span>
                    )}
                  </div>

                  {edu.coursework && edu.coursework.length > 0 && (
                    <div className="pt-3 border-t border-slate-200 dark:border-[#292929]">
                      <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500 dark:text-[#A0A0A0] mb-2">
                        Relevant Coursework
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {edu.coursework.map((course) => (
                          <span
                            key={course}
                            className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 dark:bg-[#080808] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#292929]"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {edu.activities && edu.activities.length > 0 && (
                    <div className="pt-3 border-t border-slate-200 dark:border-[#292929]">
                      <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500 dark:text-[#A0A0A0] mb-1.5">
                        Campus Societies
                      </p>
                      <ul className="space-y-1 text-xs text-slate-600 dark:text-[#A0A0A0]">
                        {edu.activities.map((act, i) => (
                          <li key={i} className="flex items-center space-x-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]"></span>
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
