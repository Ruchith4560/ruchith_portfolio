import React, { useState } from 'react';
import { Project } from '../../types/portfolio';
import { ProjectModal } from '../common/ProjectModal';
import { Search, ExternalLink, Github, FolderGit2, ArrowUpRight } from 'lucide-react';

interface ProjectsProps {
  projects: Project[];
}

export const Projects: React.FC<ProjectsProps> = ({ projects }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories = ['All', 'Full Stack', 'AI/ML', 'Backend'];

  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      selectedCategory === 'All' || project.category === selectedCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.technologies.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#0d0c0c] dark:bg-[#0d0c0c] bg-slate-50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center space-x-2 text-copper-400 font-mono text-xs font-semibold uppercase tracking-widest mb-2">
              <FolderGit2 size={14} />
              <span>03 // Engineered Systems</span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-slate-900 dark:text-white">
              Selected Projects
            </h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 font-mono max-w-xl">
              Real-world systems with production-grade backend APIs, asynchronous throughput, and clean user interfaces.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
            <input
              type="text"
              placeholder="Search by tech or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs font-mono rounded-full bg-[#161414] dark:bg-[#161414] bg-white border border-white/10 dark:border-white/10 border-slate-300 text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-copper-500 transition-colors"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-10 pb-2 border-b border-white/10 dark:border-white/10 border-slate-200">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-copper-600 text-white font-bold shadow-md shadow-copper-900/40'
                  : 'bg-[#161414] dark:bg-[#161414] bg-white text-slate-400 hover:text-white hover:bg-neutral-800 border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => {
            const indexStr = String(index + 1).padStart(2, '0');
            return (
              <div
                key={project.slug}
                className="group relative rounded-3xl bg-[#141212] dark:bg-[#141212] bg-white border border-white/10 dark:border-white/10 border-slate-200 hover:border-copper-500/60 transition-all duration-300 hover:-translate-y-1.5 shadow-xl flex flex-col justify-between overflow-hidden"
              >
                {/* Top bar with index number */}
                <div className="p-6 pb-0 flex items-center justify-between">
                  <span className="font-mono text-xl font-black text-copper-400 group-hover:text-copper-300">
                    {indexStr}
                  </span>
                  <span className="px-3 py-1 rounded-full text-[10px] font-mono font-semibold uppercase tracking-wider bg-copper-950/40 text-copper-400 border border-copper-800/40">
                    {project.category}
                  </span>
                </div>

                {/* Main Content */}
                <div className="p-6 space-y-3.5 flex-1">
                  <div>
                    <h3
                      onClick={() => setActiveModalProject(project)}
                      className="font-display font-bold text-xl text-slate-900 dark:text-white group-hover:text-copper-400 transition-colors cursor-pointer flex items-center justify-between"
                    >
                      <span>{project.title}</span>
                      <ArrowUpRight size={18} className="opacity-0 group-hover:opacity-100 text-copper-400 transition-opacity" />
                    </h3>
                    {project.subtitle && (
                      <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                        {project.subtitle}
                      </p>
                    )}
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                    {project.shortDescription}
                  </p>

                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.technologies.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-white/5 dark:bg-white/5 bg-slate-100 text-slate-400 dark:text-slate-400 text-slate-700 border border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 5 && (
                      <span className="px-2 py-0.5 text-[10px] font-mono text-copper-400">
                        +{project.technologies.length - 5}
                      </span>
                    )}
                  </div>
                </div>

                {/* Footer Action Links */}
                <div className="p-6 pt-4 border-t border-white/10 dark:border-white/10 border-slate-200 flex items-center justify-between">
                  <button
                    onClick={() => setActiveModalProject(project)}
                    className="text-xs font-mono font-bold uppercase tracking-wider text-copper-400 hover:text-copper-300 transition-colors cursor-pointer"
                  >
                    Case Study →
                  </button>

                  <div className="flex items-center space-x-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-full bg-neutral-900 dark:bg-neutral-900 bg-slate-100 text-slate-400 hover:text-white hover:bg-copper-600 transition-all"
                        title="GitHub Repo"
                      >
                        <Github size={15} />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-full bg-neutral-900 dark:bg-neutral-900 bg-slate-100 text-slate-400 hover:text-white hover:bg-copper-600 transition-all"
                        title="Live Deployment"
                      >
                        <ExternalLink size={15} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty Search State */}
        {filteredProjects.length === 0 && (
          <div className="py-16 text-center rounded-3xl bg-[#141212] border border-white/10">
            <p className="font-mono text-sm text-slate-400">
              No projects found matching "{searchQuery}" in {selectedCategory}.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-4 px-5 py-2 rounded-full bg-copper-600 text-white text-xs font-mono uppercase"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Active Modal */}
        <ProjectModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
        />

      </div>
    </section>
  );
};
