import React, { useState, useEffect } from 'react';
import { Project } from '../../types/portfolio';
import { ProjectModal } from '../common/ProjectModal';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Github,
  Search,
  Layers,
  Terminal,
  LayoutGrid,
  GalleryHorizontalEnd,
} from 'lucide-react';

interface ProjectsProps {
  projects: Project[];
}

export const Projects: React.FC<ProjectsProps> = ({ projects }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'carousel' | 'grid'>('carousel');
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories = ['All', 'Full Stack', 'AI/ML', 'Backend'];

  const categoryCounts = categories.reduce<Record<string, number>>((acc, cat) => {
    acc[cat] =
      cat === 'All'
        ? projects.length
        : projects.filter((p) => p.category === cat).length;
    return acc;
  }, {});

  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      selectedCategory === 'All' || project.category === selectedCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.technologies.some((t) =>
        t.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return matchesCategory && matchesSearch;
  });

  // Reset active index cleanly when filter changes
  useEffect(() => {
    setActiveIndex(0);
  }, [selectedCategory, searchQuery]);

  // Subtle auto-advance timer in carousel mode when idle
  useEffect(() => {
    if (viewMode !== 'carousel' || isPaused || filteredProjects.length <= 1 || activeModalProject) {
      return;
    }
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % filteredProjects.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [viewMode, isPaused, filteredProjects.length, activeModalProject]);

  const handlePrev = () => {
    if (filteredProjects.length === 0) return;
    setActiveIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  };

  const handleNext = () => {
    if (filteredProjects.length === 0) return;
    setActiveIndex((prev) => (prev + 1) % filteredProjects.length);
  };

  const activeProject = filteredProjects[activeIndex] || filteredProjects[0];

  return (
    <section
      id="projects"
      className="py-24 bg-white dark:bg-[#080808] text-slate-900 dark:text-white border-t border-slate-200 dark:border-[#292929] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Row: Heading Left | Live Counter & Prev/Next Arrows Right */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
          <div>
            <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-slate-900 dark:text-white">
              My projects
            </h2>
            <p className="text-sm text-slate-600 dark:text-[#A0A0A0] mt-2">
              Real-world full-stack applications, AI pipelines, and high-concurrency backend systems.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            {/* View Mode Switcher */}
            <div className="flex items-center rounded-lg bg-slate-100 dark:bg-[#111111] border border-slate-200 dark:border-[#292929] p-0.5">
              <button
                onClick={() => setViewMode('carousel')}
                title="Carousel View"
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  viewMode === 'carousel'
                    ? 'bg-[#F59E0B] text-black'
                    : 'text-slate-500 dark:text-[#A0A0A0] hover:text-white'
                }`}
              >
                <GalleryHorizontalEnd size={16} />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                title="Grid View"
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#F59E0B] text-black'
                    : 'text-slate-500 dark:text-[#A0A0A0] hover:text-white'
                }`}
              >
                <LayoutGrid size={16} />
              </button>
            </div>

            {viewMode === 'carousel' && filteredProjects.length > 0 && (
              <div className="flex items-center space-x-3">
                <span className="font-mono text-xs sm:text-sm font-semibold text-slate-600 dark:text-[#A0A0A0]">
                  <strong className="text-[#F59E0B]">
                    {String(activeIndex + 1).padStart(2, '0')}
                  </strong>{' '}
                  / {String(filteredProjects.length).padStart(2, '0')}
                </span>
                <button
                  onClick={handlePrev}
                  aria-label="Previous project"
                  className="w-9 h-9 rounded-full bg-slate-100 dark:bg-[#111111] border border-slate-200 dark:border-[#292929] hover:border-[#F59E0B] flex items-center justify-center text-slate-700 dark:text-white hover:text-[#F59E0B] transition-colors cursor-pointer"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next project"
                  className="w-9 h-9 rounded-full bg-slate-100 dark:bg-[#111111] border border-slate-200 dark:border-[#292929] hover:border-[#F59E0B] flex items-center justify-center text-slate-700 dark:text-white hover:text-[#F59E0B] transition-colors cursor-pointer"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Category Filter Pills (with counts) & Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#F59E0B] text-black shadow-amber-glow'
                      : 'bg-slate-100 dark:bg-[#111111] border border-slate-200 dark:border-[#292929] text-slate-600 dark:text-[#A0A0A0] hover:border-[#F59E0B]/60 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                      isActive
                        ? 'bg-black/15 text-black'
                        : 'bg-slate-200 dark:bg-[#1c1c1c] text-slate-500 dark:text-[#A0A0A0]'
                    }`}
                  >
                    {categoryCounts[cat] || 0}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-64">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-[#A0A0A0]" />
            <input
              type="text"
              placeholder="Search stack or project..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-full text-xs bg-slate-100 dark:bg-[#111111] border border-slate-200 dark:border-[#292929] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#A0A0A0] focus:outline-none focus:border-[#F59E0B]"
            />
          </div>
        </div>

        {/* CAROUSEL VIEW (Signature 2-Column Showcase Card) */}
        {viewMode === 'carousel' && activeProject && (
          <div
            className="max-w-[1040px] mx-auto"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="rounded-[18px] p-6 sm:p-7 bg-slate-50 dark:bg-[#111111] border border-[#F59E0B]/40 shadow-spotlight-card grid grid-cols-1 lg:grid-cols-12 gap-7 items-center transition-all">
              
              {/* Left 16:10 Interactive Architectural Preview Window */}
              <div
                onClick={() => setActiveModalProject(activeProject)}
                className="lg:col-span-6 aspect-[16/10] rounded-xl bg-[#080808] border border-[#292929] hover:border-[#F59E0B]/70 overflow-hidden relative group cursor-pointer flex flex-col justify-between p-5"
              >
                {/* Top Mock Window Bar */}
                <div className="flex items-center justify-between border-b border-[#292929] pb-3">
                  <div className="flex items-center space-x-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/70"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70"></span>
                  </div>
                  <span className="text-[10px] font-mono text-[#A0A0A0] truncate max-w-[180px]">
                    github.com/Ruchith4560/{activeProject.slug}
                  </span>
                </div>

                {/* Architectural Blueprint Visual */}
                <div className="my-auto space-y-3 py-2">
                  <div className="inline-flex items-center space-x-1.5 text-[11px] font-mono text-[#F59E0B]">
                    <Terminal size={13} />
                    <span>{activeProject.category} Architecture</span>
                  </div>
                  <h4 className="font-display text-2xl sm:text-3xl uppercase tracking-wide text-white leading-tight group-hover:text-[#F59E0B] transition-colors">
                    {activeProject.title}
                  </h4>
                  <p className="text-xs font-mono text-[#A0A0A0] line-clamp-2">
                    {activeProject.caseStudy?.architecture || activeProject.subtitle}
                  </p>
                </div>

                {/* Bottom Interactive Prompt */}
                <div className="flex items-center justify-between pt-3 border-t border-[#292929] text-[11px] font-mono">
                  <span className="text-emerald-400 flex items-center space-x-1.5">
                    <Layers size={12} />
                    <span>{activeProject.technologies.slice(0, 3).join(' • ')}</span>
                  </span>
                  <span className="text-[#F59E0B] font-semibold group-hover:translate-x-1 transition-transform">
                    View Case Study ↗
                  </span>
                </div>
              </div>

              {/* Right Project Details */}
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl text-[#F59E0B] leading-none">
                    {String(activeIndex + 1).padStart(2, '0')}
                  </span>
                  <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-[#F59E0B]/10 text-[#F59E0B] border border-[#F59E0B]/30">
                    {activeProject.category}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-wide text-slate-900 dark:text-white">
                    {activeProject.title}
                  </h3>
                  {activeProject.subtitle && (
                    <p className="text-xs sm:text-sm font-medium text-[#F59E0B] mt-1">
                      {activeProject.subtitle}
                    </p>
                  )}
                </div>

                <p className="text-sm text-slate-600 dark:text-[#A0A0A0] leading-relaxed">
                  {activeProject.shortDescription}
                </p>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activeProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white dark:bg-[#080808] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#292929]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* 3 Actions: View Details, GitHub, Live Demo */}
                <div className="flex flex-wrap items-center gap-3 pt-3">
                  <button
                    onClick={() => setActiveModalProject(activeProject)}
                    className="inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-black text-xs font-bold tracking-wide transition-colors cursor-pointer"
                  >
                    <span>View Details</span>
                    <ArrowUpRight size={14} />
                  </button>

                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-lg bg-white dark:bg-[#080808] border border-slate-300 dark:border-[#292929] hover:border-[#F59E0B] text-slate-900 dark:text-white text-xs font-semibold transition-colors"
                    >
                      <Github size={14} />
                      <span>GitHub ↗</span>
                    </a>
                  )}

                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-lg bg-white dark:bg-[#080808] border border-slate-300 dark:border-[#292929] hover:border-[#F59E0B] text-slate-900 dark:text-white text-xs font-semibold transition-colors"
                    >
                      <ExternalLink size={14} />
                      <span>Live demo ↗</span>
                    </a>
                  )}
                </div>
              </div>

            </div>

            {/* Bottom Pagination Pill-Dots */}
            {filteredProjects.length > 1 && (
              <div className="flex items-center justify-center gap-2 mt-6">
                {filteredProjects.map((proj, idx) => (
                  <button
                    key={proj.slug}
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Go to project ${idx + 1}: ${proj.title}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === activeIndex
                        ? 'w-8 bg-[#F59E0B]'
                        : 'w-2.5 bg-slate-300 dark:bg-[#292929] hover:bg-[#F59E0B]/60'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* GRID VIEW (Optional Toggle for viewing all simultaneously) */}
        {viewMode === 'grid' && filteredProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <div
                key={project.slug}
                className="rounded-2xl p-6 bg-slate-50 dark:bg-[#111111] border border-slate-200 dark:border-[#292929] hover:border-[#F59E0B]/70 transition-all hover:-translate-y-1 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl text-[#F59E0B]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-[#F59E0B]/10 text-[#F59E0B] border border-[#F59E0B]/30">
                      {project.category}
                    </span>
                  </div>

                  <h3
                    onClick={() => setActiveModalProject(project)}
                    className="font-display text-xl uppercase tracking-wide text-slate-900 dark:text-white hover:text-[#F59E0B] cursor-pointer"
                  >
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-[#A0A0A0] line-clamp-3">
                    {project.shortDescription}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-white dark:bg-[#080808] text-slate-600 dark:text-[#A0A0A0] border border-slate-200 dark:border-[#292929]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-[#292929] flex items-center justify-between">
                  <button
                    onClick={() => setActiveModalProject(project)}
                    className="text-xs font-mono font-bold text-[#F59E0B] hover:underline cursor-pointer"
                  >
                    View Details ↗
                  </button>
                  <div className="flex items-center space-x-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded-lg bg-white dark:bg-[#080808] border border-slate-200 dark:border-[#292929] text-slate-600 dark:text-[#A0A0A0] hover:text-[#F59E0B]"
                        title="GitHub"
                      >
                        <Github size={14} />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded-lg bg-white dark:bg-[#080808] border border-slate-200 dark:border-[#292929] text-slate-600 dark:text-[#A0A0A0] hover:text-[#F59E0B]"
                        title="Live Demo"
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="py-16 text-center rounded-2xl bg-slate-50 dark:bg-[#111111] border border-slate-200 dark:border-[#292929]">
            <p className="font-mono text-sm text-slate-500 dark:text-[#A0A0A0]">
              No projects found matching &quot;{searchQuery}&quot; in {selectedCategory}.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-4 px-5 py-2 rounded-lg bg-[#F59E0B] text-black text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Full-Screen Case Study Modal */}
        <ProjectModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
        />

      </div>
    </section>
  );
};
