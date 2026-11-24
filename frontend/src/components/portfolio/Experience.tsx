import React from 'react';
import { Experience as ExperienceType } from '../../types/portfolio';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

interface ExperienceProps {
  experiences: ExperienceType[];
}

export const Experience: React.FC<ExperienceProps> = ({ experiences }) => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-[#09090c] dark:bg-[#09090c] bg-white transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center space-x-2 text-rose-500 font-mono text-xs font-semibold uppercase tracking-widest mb-2">
            <Briefcase size={14} />
            <span>04 // Leadership & Practical Experience</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-slate-900 dark:text-white">
            Experience & Contributions
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 font-mono">
            Practical leadership, technical dissemination, and large-scale event operations.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="space-y-8 relative before:absolute before:inset-0 before:left-5 sm:before:left-8 before:w-0.5 before:bg-gradient-to-b before:from-rose-600 before:via-neutral-800 before:to-transparent">
          {experiences.map((exp) => (
            <div key={exp.id} className="relative pl-12 sm:pl-20 group">
              
              {/* Timeline Dot */}
              <div className="absolute left-3.5 sm:left-6.5 top-2 -translate-x-1/2 w-4 h-4 rounded-full bg-rose-600 border-4 border-[#09090c] dark:border-[#09090c] border-white group-hover:scale-125 group-hover:bg-rose-500 transition-all shadow-md"></div>

              {/* Card Container */}
              <div className="p-6 sm:p-8 rounded-2xl bg-[#121217] dark:bg-[#121217] bg-slate-50 border border-neutral-800/80 dark:border-neutral-800/80 border-slate-200 hover:border-rose-900/50 transition-all shadow-lg">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider bg-rose-950/40 text-rose-400 border border-rose-800/30 mb-2">
                      {exp.type}
                    </span>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-900 dark:text-white">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-semibold text-rose-500 dark:text-rose-400 font-mono">
                      {exp.organization}
                    </p>
                  </div>

                  <div className="flex flex-col sm:items-end text-xs font-mono text-slate-400 space-y-1">
                    <span className="flex items-center space-x-1.5 text-slate-300">
                      <Calendar size={13} className="text-rose-500" />
                      <span>{exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate}</span>
                    </span>
                    {exp.location && (
                      <span className="flex items-center space-x-1 text-slate-500">
                        <MapPin size={12} />
                        <span>{exp.location}</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Bullet Points */}
                <ul className="space-y-2.5 mt-4">
                  {exp.description.map((point, i) => (
                    <li key={i} className="flex items-start space-x-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      <CheckCircle2 size={15} className="text-rose-500 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-neutral-800/60 dark:border-neutral-800/60 border-slate-200">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-neutral-900 dark:bg-neutral-900 bg-slate-200 text-slate-400 dark:text-slate-400 text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
