import React from 'react';
import { Education as EducationType, Certification } from '../../types/portfolio';
import { GraduationCap, Award, ExternalLink, BookOpen, Calendar } from 'lucide-react';

interface EducationProps {
  education: EducationType[];
  certifications: Certification[];
}

export const Education: React.FC<EducationProps> = ({ education, certifications }) => {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-[#0c0c10] dark:bg-[#0c0c10] bg-slate-50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center space-x-2 text-rose-500 font-mono text-xs font-semibold uppercase tracking-widest mb-2">
            <GraduationCap size={14} />
            <span>05 // Academic Foundation</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-slate-900 dark:text-white">
            Education & Certifications
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Education Timeline */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-sm font-mono uppercase tracking-widest text-rose-500 font-bold mb-4 flex items-center space-x-2">
              <BookOpen size={16} />
              <span>Degree & Coursework</span>
            </h3>

            {education.map((edu) => (
              <div
                key={edu.id}
                className="p-8 rounded-2xl bg-[#121217] dark:bg-[#121217] bg-white border border-neutral-800/80 dark:border-neutral-800/80 border-slate-200 shadow-xl space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-800/60 pb-4">
                  <div>
                    <span className="text-xs font-mono text-rose-500 font-semibold tracking-wide">
                      {edu.degree}
                    </span>
                    <h4 className="font-display font-bold text-2xl text-slate-900 dark:text-white mt-1">
                      {edu.institution}
                    </h4>
                    <p className="text-sm text-slate-400 font-medium">
                      {edu.fieldOfStudy}
                    </p>
                  </div>
                  <div className="flex items-center space-x-1.5 text-xs font-mono text-rose-400 bg-rose-950/40 px-3 py-1.5 rounded-lg border border-rose-900/40 shrink-0">
                    <Calendar size={13} />
                    <span>{edu.startDate} – {edu.endDate}</span>
                  </div>
                </div>

                {/* Relevant Coursework */}
                {edu.coursework && (
                  <div>
                    <h5 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5 font-semibold">
                      Core Academic Coursework:
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.map((course) => (
                        <span
                          key={course}
                          className="px-2.5 py-1 rounded-md text-xs font-mono bg-neutral-900 dark:bg-neutral-900 bg-slate-100 text-slate-300 dark:text-slate-300 text-slate-700 border border-neutral-800"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Activities */}
                {edu.activities && (
                  <div className="pt-2">
                    <h5 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 font-semibold">
                      Student Societies & Societies:
                    </h5>
                    <ul className="text-xs font-mono text-slate-400 space-y-1">
                      {edu.activities.map((act, i) => (
                        <li key={i} className="flex items-center space-x-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Certifications & Honors */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-sm font-mono uppercase tracking-widest text-rose-500 font-bold mb-4 flex items-center space-x-2">
              <Award size={16} />
              <span>Verified Certifications</span>
            </h3>

            <div className="space-y-4">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="p-6 rounded-2xl bg-[#121217] dark:bg-[#121217] bg-white border border-neutral-800/80 dark:border-neutral-800/80 border-slate-200 hover:border-rose-900/50 transition-all shadow-lg flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded text-[10px] font-mono uppercase bg-rose-950/40 text-rose-400 border border-rose-800/30">
                        {cert.issuingOrganization}
                      </span>
                      <span className="text-xs font-mono text-slate-500">
                        {cert.issueDate}
                      </span>
                    </div>

                    <h4 className="font-display font-bold text-base text-slate-900 dark:text-white leading-snug">
                      {cert.title}
                    </h4>

                    {cert.credentialId && (
                      <p className="text-[11px] font-mono text-slate-500 break-all">
                        ID: {cert.credentialId}
                      </p>
                    )}
                  </div>

                  {cert.credentialUrl && (
                    <div className="mt-4 pt-3 border-t border-neutral-800/60 dark:border-neutral-800/60 border-slate-200">
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center space-x-1.5 text-xs font-mono text-rose-500 hover:text-rose-400 font-semibold"
                      >
                        <span>Verify Credential</span>
                        <ExternalLink size={12} />
                      </a>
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
