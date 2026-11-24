import React, { useState } from 'react';
import { Skill } from '../../types/portfolio';
import { Code2, Server, Layout, Database, Brain, Wrench, GraduationCap, Check } from 'lucide-react';

interface SkillsProps {
  skills: Skill[];
}

export const Skills: React.FC<SkillsProps> = ({ skills }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Programming Languages',
    'Backend Development',
    'Frontend Development',
    'Databases & Storage',
    'AI & Machine Learning',
    'Tools & DevOps',
    'Core Computer Science',
  ];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Programming Languages':
        return <Code2 size={16} className="text-rose-500" />;
      case 'Backend Development':
        return <Server size={16} className="text-rose-500" />;
      case 'Frontend Development':
        return <Layout size={16} className="text-rose-500" />;
      case 'Databases & Storage':
        return <Database size={16} className="text-rose-500" />;
      case 'AI & Machine Learning':
        return <Brain size={16} className="text-rose-500" />;
      case 'Tools & DevOps':
        return <Wrench size={16} className="text-rose-500" />;
      case 'Core Computer Science':
        return <GraduationCap size={16} className="text-rose-500" />;
      default:
        return <Code2 size={16} className="text-rose-500" />;
    }
  };

  const filteredSkills =
    selectedCategory === 'All'
      ? skills
      : skills.filter((s) => s.categoryName === selectedCategory);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#09090c] dark:bg-[#09090c] bg-white transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center space-x-2 text-rose-500 font-mono text-xs font-semibold uppercase tracking-widest mb-2">
            <Code2 size={14} />
            <span>02 // Technical Competencies</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-slate-900 dark:text-white">
            Skills & Technologies
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 font-mono">
            Practical, verified experience across languages, frameworks, databases, and engineering systems.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-10 pb-2 border-b border-neutral-800 dark:border-neutral-800 border-slate-200">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-rose-600 text-white font-bold shadow-md shadow-rose-900/40'
                  : 'bg-[#121217] dark:bg-[#121217] bg-slate-100 text-slate-400 hover:text-white hover:bg-neutral-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
          {filteredSkills.map((skill, index) => (
            <div
              key={`${skill.name}-${index}`}
              className="p-4 rounded-xl bg-[#121217] dark:bg-[#121217] bg-slate-50 border border-neutral-800/80 dark:border-neutral-800/80 border-slate-200 hover:border-rose-600/60 hover:bg-[#16161c] dark:hover:bg-[#16161c] transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="p-1.5 rounded-md bg-neutral-800/80 group-hover:bg-rose-950/40 transition-colors">
                    {getCategoryIcon(skill.categoryName || '')}
                  </div>
                  {skill.isFeatured && (
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                  )}
                </div>
                <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white group-hover:text-rose-400 transition-colors">
                  {skill.name}
                </h4>
              </div>

              <div className="mt-3 pt-2 border-t border-neutral-800/60 dark:border-neutral-800/60 border-slate-200 flex items-center justify-between">
                <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                  {skill.level || 'Proficient'}
                </span>
                <Check size={12} className="text-rose-500 opacity-60 group-hover:opacity-100" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
